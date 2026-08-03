from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "assets" / "images"
ICONS = ROOT / "assets" / "icons"


def main() -> None:
    hero = Image.open(IMAGES / "nuqta-hero.png").convert("RGB")
    hero.thumbnail((1440, 1440), Image.Resampling.LANCZOS)
    hero.save(IMAGES / "nuqta-hero.webp", "WEBP", quality=86, method=6)

    icon = Image.open(IMAGES / "nuqta-icon-master.png").convert("RGB")
    for size in (180, 192, 512):
        resized = icon.resize((size, size), Image.Resampling.LANCZOS)
        resized.save(ICONS / f"icon-{size}.png", "PNG", optimize=True)

    # The maskable master keeps the mascot inside Android's central safe zone.
    maskable_master = Image.open(IMAGES / "nuqta-icon-maskable-master.png").convert("RGB")
    maskable = maskable_master.resize((512, 512), Image.Resampling.LANCZOS)
    maskable.save(ICONS / "icon-maskable-512.png", "PNG", optimize=True)


if __name__ == "__main__":
    main()
