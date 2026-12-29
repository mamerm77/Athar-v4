#!/usr/bin/env python3
"""Builds mobile/www/ for the iOS & Android Capacitor apps directly from ../web/."""
import hashlib
import json
import os
import re
import shutil
import subprocess

M = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(M)
W = os.path.join(R, 'web')
DST = os.path.join(M, 'www')

BACKUP_RE = re.compile(r'\.brief\d+[a-z]*-backup$', re.IGNORECASE)
# Too large for a store install: fetched from ATHAR's own site the first time they are opened, then kept offline by ATHAR itself.
# Android checks every one of these files against remote-packs.json (SHA-256), so the text is exactly the reviewed text.
REMOTE = ['mushaf', 'mushaf-warsh', 'mushaf-x', 'lib', 'packs/warsh-printed', 'packs/hafs-printed']
SITE = 'https://athar-v4-main.vercel.app/'
EXCLUDE = {os.path.normpath(os.path.join(W, d)) for d in REMOTE}


def ignore_fn(dirpath, names):
    return [
        n for n in names
        if BACKUP_RE.search(n)
        or n == '__pycache__'
        or n.endswith('.pyc')
        or n == '.DS_Store'
        or n in ('node_modules', 'api', 'package.json', 'package-lock.json', 'vercel.json')
        or os.path.normpath(os.path.join(dirpath, n)) in EXCLUDE
    ]


shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(W, DST, ignore=ignore_fn)

idx_path = os.path.join(DST, 'index.html')
h = open(idx_path, encoding='utf-8').read()

ver = re.search(r"ATHAR_VER='([\d.]+)'", open(os.path.join(W, 'app.js'), encoding='utf-8').read()).group(1)
native = open(os.path.join(M, 'native', 'athar-native.js'), encoding='utf-8').read().replace('__ATHAR_BUILD__', ver)
open(os.path.join(DST, 'athar-native.js'), 'w', encoding='utf-8').write(native)
assert '<script src="boot.js"></script>' in h
h = h.replace('<script src="boot.js"></script>', '<script src="athar-native.js"></script>\n<script src="boot.js"></script>', 1)

# Egyptian adhans: in the Android test app only, kept off the website until the rights to the recordings are confirmed
shutil.copy2(os.path.join(M, 'native', 'adhan-egypt.js'), os.path.join(DST, 'adhan-egypt.js'))
h = h.replace('</head>', '<script defer src="adhan-egypt.js"></script>\n</head>', 1)

files = {}
for d in REMOTE:
    for p, _, ns in os.walk(os.path.join(W, d)):
        for n in ns:
            if BACKUP_RE.search(n) or '/hi/' in p.replace(os.sep, '/') + '/':
                continue
            f = os.path.join(p, n)
            files[os.path.relpath(f, W).replace(os.sep, '/')] = hashlib.sha256(open(f, 'rb').read()).hexdigest()
bases = [SITE]
try:
    sha = os.environ.get('GITHUB_SHA') or subprocess.check_output(['git', '-C', R, 'rev-parse', 'HEAD'], text=True).strip()
    bases.append('https://raw.githubusercontent.com/mamerm77/Athar-v4/%s/web/' % sha)
except Exception:
    pass
json.dump({'bases': bases, 'files': files}, open(os.path.join(DST, 'remote-packs.json'), 'w'), separators=(',', ':'))

# iOS keeps its own layer (voices, dictation, on-demand packs). It returns at once on Android, where athar-native.js does this work.
shim = open(os.path.join(M, 'mobile-shim.js'), encoding='utf-8').read()
shim, k = re.subn(r"const EXCLUDED_PREFIXES = \[[^\]]*\];", lambda _: 'const EXCLUDED_PREFIXES = ' + json.dumps([d + '/' for d in REMOTE]) + ';', shim)
assert k == 1
open(os.path.join(DST, 'mobile-shim.js'), 'w', encoding='utf-8').write(shim)
h = h.replace('<script src="boot.js"></script>', '<script src="boot.js"></script>\n<script src="mobile-shim.js"></script>', 1)
# pictures and sound of on-demand packs may come from ATHAR's own site; script-src is never touched
for directive in ('img-src', 'media-src'):
    m = re.search(rf'({directive}\s+[^;"\n]+)', h)
    if m and SITE.rstrip('/') not in m.group(1):
        h = h[:m.end(1)] + ' ' + SITE.rstrip('/') + h[m.end(1):]

# one version number everywhere: the live web version
major, minor, patch = (int(x) for x in ver.split('.'))
code = major * 10000 + minor * 100 + patch
g = os.path.join(M, 'android', 'app', 'build.gradle')
s = open(g, encoding='utf-8').read()
s = re.sub(r'versionCode \d+', 'versionCode %d' % code, s)
s = re.sub(r'versionName "[^"]+"', 'versionName "%s"' % ver, s)
open(g, 'w', encoding='utf-8').write(s)
open(idx_path, 'w', encoding='utf-8').write(h)
size = sum(os.path.getsize(os.path.join(p, n)) for p, _, ns in os.walk(DST) for n in ns)
print('mobile/www ready: ATHAR', ver, '-', size // 1048576, 'MB inside the app,', len(files), 'files on demand')
