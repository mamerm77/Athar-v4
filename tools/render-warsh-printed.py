import os, io, json, hashlib, time
from concurrent.futures import ProcessPoolExecutor
import pypdfium2 as pdfium
from PIL import Image

PDF_PATH = r"C:\projects\Quran Majeed\Authnticated  Mushaf\مصحف-ورش-عن-نافع.pdf"
OUT_DIR = r"C:\projects\Athar-v4-canonical\web\packs\warsh-printed"
HI_DIR = os.path.join(OUT_DIR, "hi")
OFFSET = 3  # Muse verified: PDF p004 = mushaf 1, PDF p045 = mushaf 42, PDF p607 = mushaf 604
TOTAL_PAGES = 604

def render_one(args):
    p, def_w, hi_w, qual = args
    doc = pdfium.PdfDocument(PDF_PATH)
    page = doc[p + OFFSET - 1]  # 0-based: p=1 -> idx=3 (PDF p004)
    pw, _ = page.get_size()

    def_path = os.path.join(OUT_DIR, f"{p:03d}.webp")
    hi_path = os.path.join(HI_DIR, f"{p:03d}.webp")

    bmp_d = page.render(scale=def_w / pw)
    img_d = bmp_d.to_pil().convert("RGB")
    buf_d = io.BytesIO()
    img_d.save(buf_d, format="WEBP", quality=qual, method=6)
    raw_d = buf_d.getvalue()
    with open(def_path, "wb") as f:
        f.write(raw_d)
    sha_d = hashlib.sha256(raw_d).hexdigest()
    w_d, h_d = img_d.size

    bmp_h = page.render(scale=hi_w / pw)
    img_h = bmp_h.to_pil().convert("RGB")
    buf_h = io.BytesIO()
    img_h.save(buf_h, format="WEBP", quality=qual, method=6)
    raw_h = buf_h.getvalue()
    with open(hi_path, "wb") as f:
        f.write(raw_h)
    sha_h = hashlib.sha256(raw_h).hexdigest()
    w_h, h_h = img_h.size

    return p, (len(raw_d), sha_d, w_d, h_d), (len(raw_h), sha_h, w_h, h_h)

def main():
    t0 = time.time()
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(HI_DIR, exist_ok=True)
    workers = min(8, os.cpu_count() or 4)
    print(f"Rendering Warsh {TOTAL_PAGES} pages x 2 tiers (1190w/1785w q52 method6, offset+{OFFSET}) with {workers} workers...", flush=True)

    tasks = [(p, 1190, 1785, 52) for p in range(1, TOTAL_PAGES + 1)]
    def_files = {}
    hi_files = {}
    def_total = 0
    hi_total = 0
    samples = {}

    done = 0
    with ProcessPoolExecutor(max_workers=workers) as ex:
        for p, d_info, h_info in ex.map(render_one, tasks, chunksize=4):
            def_files[f"{p:03d}.webp"] = {"bytes": d_info[0], "sha256": d_info[1]}
            hi_files[f"{p:03d}.webp"] = {"bytes": h_info[0], "sha256": h_info[1]}
            def_total += d_info[0]
            hi_total += h_info[0]
            if p in (1, 2, 42, 603, 604):
                samples[p] = {"default": d_info, "hi": h_info}
            done += 1
            if done % 100 == 0 or done == TOTAL_PAGES:
                print(f"Progress: {done}/{TOTAL_PAGES} ({time.time()-t0:.1f}s)", flush=True)

    manifest = {
        "version": 2,
        "id": "warsh-printed",
        "source": "مصحف-ورش-عن-نافع.pdf",
        "pages": TOTAL_PAGES,
        "offset": OFFSET,
        "tiers": {
            "default": {
                "width": 1190,
                "quality": 52,
                "method": 6,
                "totalBytes": def_total,
                "files": def_files
            },
            "hi": {
                "path": "hi/",
                "width": 1785,
                "quality": 52,
                "method": 6,
                "totalBytes": hi_total,
                "files": hi_files
            }
        },
        "totalBytes": def_total
    }
    mpath = os.path.join(OUT_DIR, "manifest.json")
    with open(mpath, "w", encoding="utf-8") as f:
        json.dump(manifest, f, separators=(",", ":"))

    print(f"\nDONE in {time.time()-t0:.1f}s")
    print(f"Default total: {def_total:,} bytes ({def_total/1024/1024:.2f} MB), avg {def_total/TOTAL_PAGES/1024:.1f} KB/page")
    print(f"Hi total:      {hi_total:,} bytes ({hi_total/1024/1024:.2f} MB), avg {hi_total/TOTAL_PAGES/1024:.1f} KB/page")
    for p in (1, 2, 42, 603, 604):
        d = samples[p]["default"]
        h = samples[p]["hi"]
        print(f"Sample p{p:03d} (PDF p{p+OFFSET:03d}): def={d[2]}x{d[3]} {d[0]:,}B | hi={h[2]}x{h[3]} {h[0]:,}B")

if __name__ == "__main__":
    main()
