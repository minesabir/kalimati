from __future__ import annotations

import json
import re
import sys
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
errors: list[str] = []


def require(relative_path: str) -> Path:
    path = ROOT / relative_path.removeprefix("./")
    if not path.is_file():
        errors.append(f"Missing file: {relative_path}")
    return path


def main() -> None:
    for relative_path in (
        "index.html",
        "styles.css",
        "app.js",
        "sw.js",
        "manifest.webmanifest",
        "assets/images/nuqta-hero.webp",
        "assets/icons/icon-180.png",
        "assets/icons/icon-192.png",
        "assets/icons/icon-512.png",
        "assets/icons/icon-maskable-512.png",
    ):
        require(relative_path)

    index = (ROOT / "index.html").read_text(encoding="utf-8")
    if 'lang="ar"' not in index or 'dir="rtl"' not in index:
        errors.append("index.html must declare Arabic RTL direction")

    for reference in re.findall(r'(?:src|href)="(\./[^"?#]+)', index):
        require(reference)

    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    if manifest.get("display") != "standalone":
        errors.append("Manifest display mode must be standalone")
    if manifest.get("dir") != "rtl" or manifest.get("lang") != "ar":
        errors.append("Manifest must declare Arabic RTL direction")

    for icon in manifest.get("icons", []):
        icon_path = require(icon["src"])
        if icon_path.is_file():
            expected = tuple(map(int, icon["sizes"].split("x")))
            with Image.open(icon_path) as image:
                if image.size != expected:
                    errors.append(f"Wrong size for {icon['src']}: {image.size}, expected {expected}")

    worker = (ROOT / "sw.js").read_text(encoding="utf-8")
    for reference in re.findall(r'"(\./[^"?#]+)"', worker):
        if reference != "./":
            require(reference)

    if errors:
        print("\n".join(f"ERROR: {error}" for error in errors))
        sys.exit(1)

    print("Kalimati static-site checks passed.")


if __name__ == "__main__":
    main()
