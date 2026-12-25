#!/usr/bin/env python3
"""Rebuild web/packs/hafs-printed/ at a higher resolution from the same source PDF.

Why: the current pages were rendered at scale 1.0 (595 x 841 px). A 390 px wide phone at 3x
needs about 1,170 px across, so letters look soft (user test finding H4, 24 Dec 2026).
Verse positions in geom.json are fractions of the page (0..1), so they stay correct at any size.

Run on a computer that can download the PDF (this needs PyMuPDF and Pillow):
    pip install pymupdf pillow
    python tools/render-hafs-printed.py --pdf hafs-standalone.pdf --scale 2.0 --quality 58

Source PDF (the one named in packs/hafs-printed/manifest.json and golden-data.js):
    https://media.way2quran.com/mushaf/pdf/hafs-standalone.pdf

What it does:
  * renders PDF pages pdfOffset+1 .. pdfOffset+604 to NNN.webp (same names as today)
  * rewrites manifest.json (scale, quality, bytes, sha256 per file and in total)
  * bumps HAFS_PACK_CACHE in web/app.js (…-v1 -> …-v2) so phones that downloaded the old
    pack fetch the sharp pages instead of keeping the soft ones
  * leaves geom.json untouched
Check the size it prints before committing: scale 2.0 at quality 58 is expected to be roughly
2.5-3x today's 50 MB.
"""
import argparse, hashlib, io, json, os, re, sys

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--pdf', required=True)
    ap.add_argument('--scale', type=float, default=2.0)
    ap.add_argument('--quality', type=int, default=58)
    ap.add_argument('--repo', default=os.path.join(os.path.dirname(__file__), '..'))
    ap.add_argument('--dry-run', action='store_true', help='render 3 pages only and report sizes')
    a = ap.parse_args()
    try:
        import pymupdf as fitz  # PyMuPDF
    except ImportError:
        import fitz
    from PIL import Image

    pack = os.path.join(a.repo, 'web', 'packs', 'hafs-printed')
    man_path = os.path.join(pack, 'manifest.json')
    man = json.load(open(man_path, encoding='utf8'))
    off, pages = int(man.get('pdfOffset', 2)), int(man.get('pages', 604))
    doc = fitz.open(a.pdf)
    if doc.page_count < off + pages:
        sys.exit(f'PDF has {doc.page_count} pages, expected at least {off + pages}')
    files, total, sha_all = [], 0, hashlib.sha256()
    todo = [1, 2, 300] if a.dry_run else range(1, pages + 1)
    for p in todo:
        pix = doc[off + p - 1].get_pixmap(matrix=fitz.Matrix(a.scale, a.scale), alpha=False)
        im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
        buf = io.BytesIO(); im.save(buf, 'WEBP', quality=a.quality, method=6); b = buf.getvalue()
        name = f'{p:03d}.webp'
        if not a.dry_run:
            open(os.path.join(pack, name), 'wb').write(b)
        h = hashlib.sha256(b).hexdigest(); sha_all.update(b); total += len(b)
        files.append({'page': p, 'file': name, 'bytes': len(b), 'sha256': h})
        if p % 50 == 0 or a.dry_run:
            print(f'page {p}: {im.size[0]}x{im.size[1]} {len(b)//1024} KB')
    if a.dry_run:
        print('dry run: about', round(total / len(files) * pages / 1e6), 'MB for all pages'); return
    man.update({'scale': a.scale, 'quality': a.quality, 'totalBytes': total,
                'sha256': sha_all.hexdigest(), 'files': files})
    json.dump(man, open(man_path, 'w', encoding='utf8'), ensure_ascii=True, separators=(',', ':'))
    app = os.path.join(a.repo, 'web', 'app.js'); src = open(app, encoding='utf8').read()
    m = re.search(r"HAFS_PACK_CACHE='athar-mushaf-hafs-printed-v(\d+)'", src)
    if m:
        src = src.replace(m.group(0), f"HAFS_PACK_CACHE='athar-mushaf-hafs-printed-v{int(m.group(1)) + 1}'")
        open(app, 'w', encoding='utf8').write(src)
    print(f'done: {len(files)} pages, {total / 1e6:.1f} MB; cache name bumped: {bool(m)}')

if __name__ == '__main__':
    main()
