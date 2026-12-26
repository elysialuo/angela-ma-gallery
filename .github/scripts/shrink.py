"""Shrink the big photos in images/paintings/ so that the site stays quick. Small ones are left as they are."""
from pathlib import Path
from PIL import Image, ImageOps

SIDE = 2400  # longest side in pixels
HEAVY = 1_500_000  # bytes
Image.MAX_IMAGE_PIXELS = 300_000_000

for path in sorted(Path("images/paintings").rglob("*")):
    if path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    try:
        with Image.open(path) as im:
            before = path.stat().st_size
            if max(im.size) <= SIDE and before <= HEAVY:
                continue
            kind, profile = im.format, im.info.get("icc_profile")
            im = ImageOps.exif_transpose(im)  # phones store the rotation separately
            im.thumbnail((SIDE, SIDE), Image.LANCZOS)
            if kind == "JPEG" and im.mode not in ("RGB", "L", "CMYK"):
                im = im.convert("RGB")
            new = path.with_name(path.name + ".new")
            im.save(new, kind, icc_profile=profile, **({} if kind == "PNG" else {"quality": 86}))
            # a file that hardly gets smaller stays, or it would be rewritten on every run
            if new.stat().st_size < before * 0.8:
                new.replace(path)
                print(f"{path}: {before // 1024} KB to {path.stat().st_size // 1024} KB, {im.size}")
            else:
                new.unlink()
    except Exception as error:  # one unreadable file must not stop the others
        print(f"::warning::{path} was skipped: {error}")
