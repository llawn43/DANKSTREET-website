# DANK STREET — assets

Populated from:
- **Google Sheet** — **canonical live tour list**. Setup and columns: [`../docs/TOUR-SHEET.md`](../docs/TOUR-SHEET.md). `content.js` `tourFeedUrl` points at the CSV export.
- [`../content.js`](../content.js) `tour[]` / `tourPast[]` — **fallback** if the Sheet is empty or unreachable
- `0_Input/ArtistMarketing/DANK STREET/DANK STREET_Tour_Info.xlsx` — media-kit export only; keep in sync, do not treat as what the site serves
- https://linktr.ee/dankstreetmusic (socials + ticket links)
- Spotify / iTunes (release covers + Sound toggle 30s previews)
- **`DANK MEDIA KIT 2026/LIVE PHOTOS`** — sole source for hero + contact photos going forward
- `DANK MEDIA KIT 2026/` — logos, EPK, VIDEO (optional YouTube uploads / transcoded `assets/video/` copies — see below). Do not put video frames in the Media gallery.

Photo rebuild script: `../scripts/build_hero_from_live_photos.py`  
Pipeline notes: `../docs/PHOTO-PIPELINE.md`

## Images (`img/`)

| File | Used for |
|------|----------|
| `logo-hero.png` | Hero white wordmark (`Name Logo_White.png`, web-sized) |
| `icon-logo.png` | 3D hero emblem source (`ICON LOGO.png`, web-sized) |
| `icon-logo-rim.png` | Solid silhouette for extrusion edges |
| `favicon.png` | Tab icon — white DS monogram on brand-blue (`#3d6bff`) rounded tile, 48×48 |
| `apple-touch-icon.png` | iOS home-screen icon, 180×180, same treatment |
| `ds-mark.png` | Optional DS symbol mark (source for the favicon monogram) |
| `og-cover.jpg` | Social share preview (1200×630 from press shot) |
| `epk.jpg` | Contact “Download EPK” (`Dank Street EPK (2).png`, compressed) |
| `covers/*.jpg` | Music section release art (800×800), including `murda.jpg` (Sep 2026) |
| `photos/live-*.jpg` | Hero wash + contact headshot from LIVE PHOTOS (long edge ~2048 / headshot ~1200, q78) |
| `social/*.svg` | Socials section brand marks (Simple Icons, 24×24 single-path; includes Beatport) |

## Video (`video/`)

| File | Used for |
|------|----------|
| *(none yet)* | Media players. Prefer **YouTube** URLs in `content.js` `media.videos[]`. Site files only if transcoded to ~5–20 MB H.264 720p. |

Setup: [`video/README.md`](video/README.md). Cap 1–3 clips. Never commit kit masters (`AVI_2687.MP4`, long `.mov`s).

## Audio (`audio/`)

| File | Used for |
|------|----------|
| `previews/pill-popper.mp3` | Sound toggle: 30s PILL POPPER preview |
| `previews/murda.mp3` | Sound toggle: 30s MURDA preview |
| `previews/en-la-calle.mp3` | Sound toggle: 30s EN LA CALLE preview |
| `previews/ride-out.mp3` | Sound toggle: 30s RIDE OUT preview |
| `previews/get-down.mp3` | Sound toggle: 30s GET DOWN preview |
| `previews/no-disrespect.mp3` | Sound toggle: 30s NO DISRESPECT preview |
| `previews/attack.mp3` | Sound toggle: 30s ATTACK preview |

Previews sourced from Apple Music / iTunes Search API (same Dank Street catalog as the Music page). Playlist order is set in `../content.js` → `audio.playlist`. Pray For 'Em had no public preview and is omitted.

Do not commit raw multi‑hundred‑MB / GB media-kit MP4s into the site folder.
Originals stay in `0_Input/ArtistMarketing/DANK STREET/`.

## Refreshing content

1. Edit tour dates in the Google Sheet ([`../docs/TOUR-SHEET.md`](../docs/TOUR-SHEET.md)). Preferred import is [`../tour-workbook.xlsx`](../tour-workbook.xlsx) (`python scripts/build_tour_workbook.py`). [`../tour-template.csv`](../tour-template.csv) is the no-validation backup. Keep `../content.js` `tour[]` / `tourPast[]` as fallback.
2. New releases: add a Spotify album ID + cover under `covers/`, then add a `tracks[]` entry; refresh `audio/previews/` + `audio.playlist` if a 30s preview exists.
3. New live photos: drop JPG, PNG, or HEIC stills into the shared `LIVE PHOTOS` folder. Do not drop video files. Name the files that should go live in `docs/PHOTO-MANIFEST.json`, then run `python scripts/build_hero_from_live_photos.py --apply-content`.
4. New videos: YouTube URL in `media.videos[]`, or a transcoded file under `video/` ([`video/README.md`](video/README.md)). Do not add extracted video frames to `media.photos[]`.
5. New social platform: drop a single-path SVG in `img/social/` and add an `icon`
   path to that `socials[]` entry. The mark is painted via CSS `mask`, so its own
   fill colour is ignored — it always inherits the pill's text colour.
