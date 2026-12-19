# Hero photo pipeline (LIVE PHOTOS)

## Source of truth

All future Dank Street site photos come from the shared folder:

`C:\Users\lukel\OneDrive\Documents\Automation\0_Input\ArtistMarketing\DANK STREET\DANK MEDIA KIT 2026\LIVE PHOTOS`

Luke shares that folder with Dank Street as editor. After the share exists, paste the OneDrive share link here:

`SHARE_LINK_PENDING`

The artist drops files. Luke or Cursor picks which ones go live. The pipeline does not auto-publish every new file.

Do not pull hero frames from PRESS SHOTS or video stills unless they are copied into LIVE PHOTOS first.

## Allowed and rejected files

Allowed: `.jpg`, `.jpeg`, `.png`, `.heic`, `.heif`.

Rejected: `.mp4`, `.mov`, `.webm`, `.m4v`, `.avi`, and any file under 20 KB.

Do not put video files in LIVE PHOTOS. Flyer screenshots stay out unless Luke wants them treated as photos.

Landscape frames for hero. Portrait frames for gallery or headshot.

## Why wide shots looked soft / empty before

1. **Pixelation**: site exports were capped at ~1600px wide. On a 1920–2560px desktop the hero used `background-size: cover`, so the browser upscaled and softened the image.
2. **Black / dead areas**: those appear when an image is shown with `contain` (letterboxing) or when a flat backdrop shows through. The hero already uses `cover` (fill + crop). Empty-looking edges were usually the dark overlay, not letterboxing.
3. **`DANK STREET.jpg` is a portrait**: the file is HEIC (mislabeled `.jpg`), **4000×6000**. On a wide desktop, `cover` crops the left/right into a vertical strip. It never stretches wide. For full-bleed width you need landscape masters (3:2 / 4:3). The LIVE PHOTOS folder has several **6000×4000** frames for that.

## Approach (implemented)

| Rule | Choice |
|------|--------|
| Fill viewport | `background-size: cover` + center (no letterboxing) |
| Sharpness | Export long edge **2048px**, JPEG q78 progressive (no upscale past source). Headshot ~1200px. |
| Hero order | Landscapes first, then optional portraits |
| Manifest | [`PHOTO-MANIFEST.json`](PHOTO-MANIFEST.json) names source file, export name, hero, gallery, and headshot |
| Rebuild | `scripts/build_hero_from_live_photos.py` |
| HEIC | Decode with ffmpeg when Pillow cannot open |
| Source folder | Defaults to the shared LIVE PHOTOS path. Override with `--source`. |

## Refreshing photos

1. Artist drops JPG, PNG, or HEIC stills into LIVE PHOTOS.
2. Luke names the files that should go live by editing [`PHOTO-MANIFEST.json`](PHOTO-MANIFEST.json).
3. List the folder: `python scripts/build_hero_from_live_photos.py --list`
4. Rebuild exports and `content.js`: `python scripts/build_hero_from_live_photos.py --apply-content`
5. Preview hero wash, Media gallery, and Contact headshot locally.
6. Stop for Luke's review. Open a pull request only after that review.

`--source` can point at another folder for a one-off rebuild. Keep the default on the shared LIVE PHOTOS path.

Prefer **landscape** (aspect ≥ ~1.3) for any frame that must read as a full-width wash on desktop.

No silent publish. Cursor checks the shared folder when Luke asks, or on a scheduled Cursor prompt Luke starts.
