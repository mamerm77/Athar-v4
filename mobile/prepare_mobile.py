#!/usr/bin/env python3
"""Builds mobile/www/ for the iOS & Android Capacitor apps directly from ../web/."""
import os
import re
import shutil

M = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(M)
W = os.path.join(R, 'web')
DST = os.path.join(M, 'www')

BACKUP_RE = re.compile(r'\.brief\d+[a-z]*-backup$', re.IGNORECASE)
# Large mushaf/pack/tafsir dirs are excluded from the mobile bundle to stay well under
# the 200 MB Play base limit. mobile-shim.js loads them on demand from the live origin.
EXCLUDE_TOP_DIRS = {'mushaf', 'mushaf-warsh', 'mushaf-x', 'packs'}
EXCLUDE_SUB_PATHS = {os.path.join('lib', 'tf')}
REMOTE_ORIGIN = 'https://athar-v4-main.vercel.app'


def ignore_fn(dirpath, names):
    rel_dir = os.path.relpath(dirpath, W)
    if rel_dir == '.':
        rel_dir = ''
    is_root = rel_dir == ''
    ignored = []
    for n in names:
        if (
            BACKUP_RE.search(n)
            or n == '__pycache__'
            or n.endswith('.pyc')
            or n == '.DS_Store'
        ):
            ignored.append(n)
            continue
        if is_root and n in EXCLUDE_TOP_DIRS:
            ignored.append(n)
            continue
        sub_rel = os.path.join(rel_dir, n) if rel_dir else n
        if sub_rel in EXCLUDE_SUB_PATHS:
            ignored.append(n)
    return ignored


shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(W, DST, ignore=ignore_fn)

# Copy external mobile shim into built www/ (no inline script; CSP script-src 'self' stays strict)
shim_src = os.path.join(M, 'mobile-shim.js')
shim_dst = os.path.join(DST, 'mobile-shim.js')
shutil.copy2(shim_src, shim_dst)

idx_path = os.path.join(DST, 'index.html')
h = open(idx_path, encoding='utf-8').read()

# Allow REMOTE_ORIGIN in img-src and media-src (connect-src already includes it)
# without ever weakening script-src.
for directive in ('img-src', 'media-src'):
    pat = re.compile(rf'({directive}\s+[^;"\n]+)')
    m = pat.search(h)
    if m and REMOTE_ORIGIN not in m.group(1):
        h = h[:m.end(1)] + ' ' + REMOTE_ORIGIN + h[m.end(1):]

shim_tag = '<script src="mobile-shim.js"></script>'
if shim_tag not in h:
    if '<script src="boot.js"></script>' in h:
        h = h.replace('<script src="boot.js"></script>', '<script src="boot.js"></script>\n' + shim_tag, 1)
    else:
        h = h.replace('</head>', shim_tag + '\n</head>', 1)

open(idx_path, 'w', encoding='utf-8').write(h)
print('mobile/www ready:', len(h), 'bytes in index.html')
