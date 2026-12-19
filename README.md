# DANK STREET official site

A self-contained, dependency-free static website for the artist **DANK STREET**
(Philly / NYC, bass, house, garage). Styled after the immersive moodygood.com
aesthetic with a **blues / black / purples / whites** palette.

**Live content sources:** Google Sheet tour feed ([docs/TOUR-SHEET.md](docs/TOUR-SHEET.md)) + Linktree + Spotify + 2026 media kit under `0_Input/ArtistMarketing/DANK STREET/`. The live Tour section reads the Sheet. `content.js` holds fallback tour dates if the Sheet is unreachable.

No build step, no frameworks. Just HTML/CSS/vanilla JS.

Open work lives in **[BACKLOG.md](BACKLOG.md)** (status, priority, origin, owner, dates, how to fix).

## Structure

```
dank-street-site/
├── BACKLOG.md        # site review tracker. Start here for open work
├── index.html        # shell: glass nav, hero canvas, audio elements
├── styles.css        # theme tokens + layout + glassmorphism + responsive
├── content.js        # << EDIT THIS: all site content + asset paths + tourFeedUrl
├── tour-workbook.xlsx # preferred Google Sheet import (validation + Lists)
├── tour-template.csv # plain-text backup import (no validation)
├── robots.txt
├── sitemap.xml
├── 404.html          # path to hash fallback for GitHub Pages
├── docs/
│   ├── TOUR-SHEET.md     # how DANK STREET edits live tour dates
│   ├── PHOTO-PIPELINE.md # shared LIVE PHOTOS rebuild
│   ├── PHOTO-MANIFEST.json
│   └── SHOW-INBOX.md     # confirm-first show scan
├── scripts/
│   ├── build_tour_workbook.py          # regenerate tour-workbook.xlsx
│   ├── build_hero_from_live_photos.py  # rebuild site JPEGs from LIVE PHOTOS
│   └── scan_shows.py                   # write proposed dates to the private inbox
├── js/
│   ├── router.js     # continuous scroll + renders sections
│   ├── tour-feed.js  # Google Sheet CSV to tour rows
│   ├── slab.js       # interactive drag-to-spin hero centerpiece
│   ├── scramble.js   # text scramble/glitch effect
│   ├── hero.js       # photo wash (lazy-loads slides after first)
│   └── audio.js      # release preview playlist + sound toggle
└── assets/
    ├── img/          # logo, covers, og image, favicon, photos, social icons
    ├── audio/        # 30s release previews
    ├── video/        # optional short web MP4s (YouTube preferred; see video/README.md)
    └── README.md     # asset filename reference
```

## Editing content

Music, copy, and media come from **`content.js`** (`window.DANK_STREET`). Tour dates on the live page come from the Google Sheet. After editing `content.js` or a local script, bump the `?v=` query in `index.html` so browsers skip the 10-minute GitHub Pages cache.

- **Identity**: `name`, `tagline`, `bio`, `billing`
- **Music**: `tracks[]` (title, year, `cover`, `links[]`, optional `embed` iframe)
- **Tour**: live Google Sheet via `tourFeedUrl` ([docs/TOUR-SHEET.md](docs/TOUR-SHEET.md)); `tour[]` / `tourPast[]` are fallback (`date`, `isoDate`, city, venue, `tickets` URL)
- **Media**: `media.photos[]` stills; `media.videos[]` (max 3) YouTube/Vimeo embeds or short `assets/video/` files (`kind`, `src`, optional `poster` / `aspect`)
- **Socials**: `socials[]` (label + url + `icon` path to a mark in `assets/img/social/`)
- **Merch**: `merch.status` / `blurb` / `cta`, plus `merch.subscribeUrl` (Feature.fm / audience link)
- **Contact**: `contact.email`, `contact.formEndpoint`, `contact.lines[]`
- **Audio**: `audio.playlist`, optional `audio.hover` / `audio.click`
- **Analytics**: `analytics.plausibleDomain`

Placeholder links use `"#"` and are hidden/greyed automatically until you add
a real URL. Add images/audio to `assets/` (see `assets/README.md`).

Photo refresh reads the shared `LIVE PHOTOS` folder. The artist drops stills.
Luke names which files go live. See [docs/PHOTO-PIPELINE.md](docs/PHOTO-PIPELINE.md).

Show refresh is confirm-first. Cursor proposes dates from Instagram, Linktree,
or Sound Selectas. Luke confirms before the public Tour tab changes. See
[docs/SHOW-INBOX.md](docs/SHOW-INBOX.md).

## Features

- Immersive full-viewport hero with a **drag-to-spin** 3D slab (momentum + friction, mouse & touch).
- Hero CTAs for Music / Tour / Book; scramble text on section headings.
- **Glass pill navigation** with active-route highlight (blue -> purple gradient).
- **Ambient audio** toggle (autoplay-safe; remembers preference) + optional UI hover/click SFX.
- Hash deep-links + continuous scroll: **Home / Music / Tour / Media / Socials / Merch / Contact** (legacy `#signup` → `#merch`).
- Native trackpad / mouse / touch scrolling through all sections; nav pills smooth-scroll and stay in sync via IntersectionObserver.
- Tour auto-archives past `isoDate` rows; live Google Sheet feed with `content.js` fallback; JSON-LD events. Past rows do not show Tickets.
- **Media** stills plus optional YouTube/file players (lazy iframe, one at a time). Photo slots skip video file paths.
- Coming-soon **Merch** page with a CTA to the Feature.fm subscribe page (`merch.subscribeUrl`).
- Contact booking form (FormSubmit) + About/bio from `content.js`.
- Responsive + `prefers-reduced-motion` friendly.

## Run locally

```powershell
cd "C:/Users/lukel/OneDrive/Documents/Automation/1_Output/ArtistOS/draft/dank-street-site"
python -m http.server 8080
# then open http://127.0.0.1:8080
```

## Deploy

It's a static folder. GitHub Pages publishes `main` `/` to https://dankstreetmusic.com/.
No server or build required. Open a pull request. Do not push straight to `main`.
