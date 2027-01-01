from pathlib import Path
from PIL import Image
from rembg import remove, new_session
import json

ROOT = Path("damp-cramped-studios-site/public/assets/damp-cramped-studios-assets")
OUT = Path("damp-cramped-studios-site/public/assets/cave/processed")
session = new_session("u2netp")
report = []

for src in sorted(ROOT.glob("*/*.png")):
    rel = src.relative_to(ROOT)
    dest = OUT / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        rgba = im.convert("RGBA")
        alpha = rgba.getchannel("A")
        hist = alpha.histogram()
        transparent_pixels = sum(hist[:255])
        total_pixels = rgba.width * rgba.height
        transparency_ratio = transparent_pixels / total_pixels

        if transparency_ratio >= 0.005:
            result = rgba
            method = "preserved-existing-alpha"
        else:
            result = remove(rgba, session=session).convert("RGBA")
            method = "u2netp-background-removal"

        result.save(dest, "PNG", optimize=True)
        out_alpha = result.getchannel("A")
        out_hist = out_alpha.histogram()
        out_transparent = sum(out_hist[:255]) / total_pixels
        report.append({
            "source": str(src),
            "output": str(dest),
            "size": [rgba.width, rgba.height],
            "source_transparency_percent": round(transparency_ratio * 100, 3),
            "output_transparency_percent": round(out_transparent * 100, 3),
            "method": method
        })

Path("asset-processing-report.json").write_text(json.dumps(report, indent=2))
print(json.dumps(report, indent=2))
