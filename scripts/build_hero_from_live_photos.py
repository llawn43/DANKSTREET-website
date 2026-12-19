"""Rebuild Dank Street site photos from the shared LIVE PHOTOS folder.

The artist drops stills. This script exports only the files named in
docs/PHOTO-MANIFEST.json. It does not publish every new file.

Export rules:
  - long edge 2048px, JPEG q78, no upscale
  - headshot long edge 1200px
  - HEIC via ffmpeg when Pillow cannot open the file
  - reject video extensions and tiny files
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
MANIFEST_PATH = ROOT / "docs" / "PHOTO-MANIFEST.json"
CONTENT_PATH = ROOT / "content.js"
OUT = ROOT / "assets" / "img" / "photos"
LONG_EDGE = 2048
JPEG_QUALITY = 78
HEADSHOT_LONG_EDGE = 1200


def find_ffmpeg() -> Path | None:
    which = shutil.which("ffmpeg")
    if which:
        return Path(which)
    winget = Path(r"C:\Users\lukel\AppData\Local\Microsoft\WinGet\Packages")
    matches = list(winget.glob("Gyan.FFmpeg*/ffmpeg-*/bin/ffmpeg.exe"))
    return matches[0] if matches else None


FFMPEG = find_ffmpeg()


def load_manifest(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def suffix(name: str) -> str:
    return Path(name).suffix.lower()


def is_rejected(name: str, manifest: dict) -> str | None:
    ext = suffix(name)
    rejected = {e.lower() for e in manifest.get("rejectedExtensions", [])}
    allowed = {e.lower() for e in manifest.get("allowedExtensions", [])}
    if ext in rejected:
        return f"video file rejected: {name}"
    if allowed and ext not in allowed:
        return f"unsupported type rejected: {name}"
    return None


def open_image(path: Path) -> Image.Image:
    try:
        im = Image.open(path)
        im.load()
        return ImageOps.exif_transpose(im)
    except Exception:
        if not FFMPEG:
            raise
        tmp = Path(tempfile.gettempdir()) / f"dank-heic-{path.stem}.jpg"
        subprocess.run(
            [str(FFMPEG), "-y", "-i", str(path), "-frames:v", "1", "-q:v", "2", str(tmp)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        im = Image.open(tmp)
        im.load()
        return ImageOps.exif_transpose(im)


def export_one(src: Path, dest_name: str, manifest: dict) -> None:
    reason = is_rejected(src.name, manifest)
    if reason:
        raise ValueError(reason)
    min_bytes = int(manifest.get("minBytes") or 0)
    if src.stat().st_size < min_bytes:
        raise ValueError(f"tiny file rejected: {src.name} ({src.stat().st_size} bytes)")
    im = open_image(src).convert("RGB")
    w, h = im.size
    long_edge = max(w, h)
    target = HEADSHOT_LONG_EDGE if "headshot" in dest_name else LONG_EDGE
    if long_edge > target:
        scale = target / long_edge
        im = im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)
    dest = OUT / dest_name
    im.save(dest, "JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    print(f"{src.name:40} -> {dest_name:36} {im.size[0]}x{im.size[1]}  {dest.stat().st_size // 1024}KB")


def named_exports(manifest: dict) -> list[tuple[str, str]]:
    rows: list[tuple[str, str]] = []
    seen: set[str] = set()
    for item in manifest.get("hero") or []:
        dest = item["dest"]
        if dest in seen:
            continue
        rows.append((item["source"], dest))
        seen.add(dest)
    head = manifest.get("headshot") or {}
    if head.get("dest") and head["dest"] not in seen:
        rows.append((head["source"], head["dest"]))
    return rows


def list_source(source: Path, manifest: dict) -> None:
    print(f"Source: {source}")
    if not source.exists():
        raise FileNotFoundError(source)
    named = {src for src, _dest in named_exports(manifest)}
    for path in sorted(source.iterdir(), key=lambda p: p.name.lower()):
        if not path.is_file():
            continue
        reason = is_rejected(path.name, manifest)
        flag = "REJECT" if reason else ("LIVE" if path.name in named else "drop")
        print(f"{flag:6} {path.name}")


def apply_content(manifest: dict) -> None:
    text = CONTENT_PATH.read_text(encoding="utf-8")
    head = manifest.get("headshot") or {}
    if head.get("dest"):
        text = re.sub(
            r'headshot:\s*"[^"]+"',
            f'headshot: "assets/img/photos/{head["dest"]}"',
            text,
            count=1,
        )
    hero_lines = ",\n".join(
        f'    "assets/img/photos/{item["dest"]}"' for item in manifest.get("hero") or []
    )
    text = re.sub(
        r"heroPhotos:\s*\[[^\]]*\]",
        "heroPhotos: [\n" + hero_lines + ",\n  ]",
        text,
        count=1,
        flags=re.S,
    )
    gallery_lines = ",\n".join(
        '      {{ src: "assets/img/photos/{dest}", alt: "{alt}" }}'.format(
            dest=item["dest"],
            alt=str(item.get("alt") or "DANK STREET").replace('"', ""),
        )
        for item in manifest.get("gallery") or []
    )
    text = re.sub(
        r"photos:\s*\[[^\]]*\]",
        "photos: [\n" + gallery_lines + ",\n    ]",
        text,
        count=1,
        flags=re.S,
    )
    CONTENT_PATH.write_text(text, encoding="utf-8")
    print(f"Updated {CONTENT_PATH}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", help="Override the LIVE PHOTOS folder")
    parser.add_argument("--manifest", default=str(MANIFEST_PATH))
    parser.add_argument("--list", action="store_true", help="List source files and reject flags")
    parser.add_argument(
        "--apply-content",
        action="store_true",
        help="Write heroPhotos, media.photos, and headshot from the manifest",
    )
    parser.add_argument("--dry-run", action="store_true")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    manifest = load_manifest(Path(args.manifest))
    source = Path(args.source or manifest["sourceDefault"])
    if args.list:
        list_source(source, manifest)
        return
    OUT.mkdir(parents=True, exist_ok=True)
    for src_name, dest_name in named_exports(manifest):
        src = source / src_name
        if not src.exists():
            raise FileNotFoundError(src)
        reason = is_rejected(src_name, manifest)
        if reason:
            raise ValueError(reason)
        if args.dry_run:
            print(f"would export {src_name} -> {dest_name}")
            continue
        export_one(src, dest_name, manifest)
    if args.apply_content and not args.dry_run:
        apply_content(manifest)
    print("done")


if __name__ == "__main__":
    main()
