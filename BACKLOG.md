# DANK STREET site backlog

Source of truth for open work on [dankstreetmusic.com](https://dankstreetmusic.com/).
Lives in this repo so every clone and PR sees the same list.

Repo: https://github.com/llawn43/DANKSTREET-website

## How we use this file

```
New finding → add Open row (with Origin) → owner implements or decides
    → PR updates Status → move row to Done (keep the recipe)
Site review pass → walk every section → add anything new before closing
```

**Intake (anyone).** Add a row the same day the issue is seen. Required: Origin, Summary, Owner, Date identified, How to address. If the fix is unknown, write “needs repro / Artist pick” — do not leave How to address blank.

**Origin**

| Value | Use when |
|-------|----------|
| Artist | Dank Street asked for it or supplied the asset |
| Site Dev | Found during build, QA, or a review session |
| Visitors | Inbound from fans, bookers, or live-site feedback |
| Cursor | Suggested by an agent review of the repo or live site |

**Status:** `Open` · `In progress` · `Blocked` · `Done` · `Won't do`

**Priority**

- **P0** — live page is wrong or broken
- **P1** — visitor-facing copy, media, or UX
- **P2** — docs, SEO extras, or nice-to-have

**Owner and dates**

- Default owner: **Site Dev** for code/copy in this repo; **Artist** when a clip, date, or brand choice is required. Put a name next to the role when known.
- Default resolve-by: P0 next working day; P1 within 7 days; P2 next review pass.
- If blocked on Artist input, set Status to `Blocked` and keep the target date. Do not delete the row.

**Closing work**

- One PR can close several items. In that PR: set Status to `Done`, fill the actual resolve date, leave How to address as the recipe that was used.
- Do not delete rows. Move them to [Done / won't do](#done--wont-do) so origin and dates stay auditable.
- If a PR changes behavior that `REVIEW.md` still describes, update that doc in the same PR.

**Cadence.** After each local or live review, walk Home → Music → Tour → Media → Socials → Merch → Contact and add anything new before closing the session. Recheck Open + Blocked items at the start of the next Cursor or site session.

**Tour source of truth.** The Google Sheet (see [docs/TOUR-SHEET.md](docs/TOUR-SHEET.md)) is canonical for the live Tour section. `content.js` `tour[]` / `tourPast[]` is fallback if the Sheet is unreachable. `DANK STREET_Tour_Info.xlsx` in the media kit is an export — keep it in sync, but do not treat the spreadsheet as what the site serves.

---

## Open items

| ID | Status | Priority | Origin | Summary | Owner | Identified | Resolve by | How to address |
|----|--------|----------|--------|---------|-------|------------|------------|----------------|
| [DS-005](#ds-005--remove-site-demo-video-add-kit-videos) | Blocked | P1 | Artist | Add 1–3 Media videos (YouTube preferred; site promo already removed) | Artist (pick) + Site Dev (URLs/files) | 2026-08-13 | 2026-08-27 | Players ship empty. Artist names YouTube URLs or 1–3 kit clips to transcode. See below. |
| [DS-008](#ds-008--older-soundcloud-links-go-to-the-profile) | Open | P2 | Cursor | RIDE OUT through PRAY FOR 'EM SoundCloud links are the profile, not the release | Artist | 2026-08-13 | Next review | Swap in per-release SoundCloud URLs in `content.js` when they exist. See below. |
| [DS-009](#ds-009--confirm-missing-socials) | Open | P2 | Cursor | TikTok / YouTube were listed in the launch plan but are not on the site | Artist | 2026-08-13 | Next review | Add `socials[]` rows only if live URLs exist. See below. |

---

## How to address

### DS-001 — Favicon / tab logo

**Origin:** Site Dev (review screenshot of the live tab bar). **Done 2026-08-13.**

Rebuilt `assets/img/favicon.png` (48×48) and added `assets/img/apple-touch-icon.png` (180×180): white DS monogram from `ds-mark.png` on a brand-blue (`#3d6bff`) rounded tile. [`index.html`](index.html) now has `<link rel="icon">` and `<link rel="apple-touch-icon">`.

### DS-002 — Replace `.ics` label with a calendar icon

**Origin:** Site Dev. **Done 2026-08-13.**

[`js/router.js`](js/router.js) used to download `.ics` via `icsFor()` with an inline calendar SVG. **Removed 2026-08-23:** no calendar icon or `.ics` download. `assets/img/calendar.svg` deleted.

### DS-003 — Remove media description

**Origin:** Site Dev. **Done 2026-08-13.**

[`content.js`](content.js) `media.blurb` is `""`. `renderMedia()` skips the lead paragraph when empty.

### DS-004 — Elements Festival ticket label

**Origin:** Site Dev. **Done 2026-08-13.**

[`js/router.js`](js/router.js) `tourRows(dates, withIcs, isPast)` shows **N/A** for past dates with no ticket URL and **Soon** for upcoming. Optional `ticketsLabel` on a tour row overrides either.

### DS-005 — Remove site demo video; add kit videos

**Origin:** Artist (content direction) — Site Dev fills `media.videos[]` after the Artist picks clips or YouTube URLs.

Promo already removed (2026-08-13). Players are implemented (2026-08-23): lazy YouTube/Vimeo click-to-play and short `assets/video/` files, 16:9 or 9:16, one player at a time. `media.videos` stays `[]` until the Artist names what goes live.

1. **Prefer YouTube** (public or unlisted). Adaptive bitrate is the right fit for average connections. Add up to three rows:

   `{ title, blurb, kind: "youtube", src: "https://www.youtube.com/watch?v=…", poster, aspect: "16:9" }`

2. Otherwise choose 1–3 clips from `0_Input/ArtistMarketing/DANK STREET/DANK MEDIA KIT 2026/VIDEO/`:
   - `BARBARY.mp4`, `BARBARY 2 .mp4`, `BARBARY 3.mp4`, `BARBARY VERTI 070326_00523360 (1).mov`
   - `ELEMENTS 2024.mp4`
   - `SOUND SELECTAS @ BARBARY 070326_01340367.mov`
   - `IMG_0254.MOV`, `3.mp4` — skip `AVI_2687.MP4` (~1 GB) and `3 copy.mp4` unless a short cut is made
3. Transcode copies to web H.264 720p (~5–20 MB). Do **not** commit raw 80 MB–1 GB masters. Save under [`assets/video/`](assets/video/README.md) with `kind: "file"`.
4. Status stays `Blocked` until the Artist names the clips or YouTube URLs.

### DS-006 — Stale launch / review docs

**Origin:** Cursor. **Done 2026-08-13.**

[`DANK_STREET_Website_Launch_Plan.html`](DANK_STREET_Website_Launch_Plan.html) banner and status now say historical; new work goes in this file. [`REVIEW.md`](REVIEW.md) Tour/Media rows match current Tour and Media (kit videos still noted as DS-005).

### DS-007 — ICS times are hardcoded 21:00–23:59

**Origin:** Cursor. **Done 2026-08-13.**

ICS calendar downloads were later **removed 2026-08-23**. `startTime` / `endTime` sheet columns are ignored by the site.

### DS-008 — Older SoundCloud links go to the profile

**Origin:** Cursor.

In [`content.js`](content.js) `tracks[]`, EN LA CALLE has a set URL. RIDE OUT, GET DOWN EP, NO DISRESPECT, ATTACK, and PRAY FOR 'EM use `https://soundcloud.com/dankstreet`. Artist supplies per-release URLs; Site Dev drops them into each track’s `links[]`.

### DS-009 — Confirm missing socials

**Origin:** Cursor.

The launch plan listed TikTok / YouTube. [`content.js`](content.js) `socials[]` currently has Instagram, Linktree, Spotify, SoundCloud, Apple Music, Beatport only. Artist confirms live URLs (or “none”). If adding a platform: drop a single-path SVG in `assets/img/social/` and add a `socials[]` row (see [`assets/README.md`](assets/README.md)).

### DS-010 — Tour has two sources of truth

**Origin:** Cursor. **Done 2026-08-13.**

[`assets/README.md`](assets/README.md) and [docs/TOUR-SHEET.md](docs/TOUR-SHEET.md): the Google Sheet is canonical for live Tour; `content.js` is fallback; the Excel file is the media-kit export.

---

## Done / won't do

| ID | Status | Priority | Origin | Summary | Owner | Identified | Resolved | How to address |
|----|--------|----------|--------|---------|-------|------------|----------|----------------|
| [DS-010](#ds-010--tour-has-two-sources-of-truth) | Done | P2 | Cursor | `content.js` tour arrays and the kit Excel can drift | Site Dev | 2026-08-13 | 2026-08-13 | Documented `content.js` as canonical in `assets/README.md`. |
| [DS-007](#ds-007--ics-times-are-hardcoded-2100–2359) | Done | P2 | Cursor | Calendar downloads always use 9:00–11:59 PM | Site Dev | 2026-08-13 | 2026-08-23 | Times were optional on `.ics` files; calendar download removed 2026-08-23. |
| [DS-006](#ds-006--stale-launch--review-docs) | Done | P2 | Cursor | Launch plan and REVIEW.md still describe pre-launch / promo-video work | Site Dev | 2026-08-13 | 2026-08-13 | Launch plan marked historical; REVIEW.md Tour/Media rows updated. |
| [DS-002](#ds-002--replace-ics-label-with-a-calendar-icon) | Done | P1 | Site Dev | Tour calendar download shows the text `.ics` | Site Dev | 2026-08-13 | 2026-08-23 | Icon replaced the `.ics` label (2026-08-13); calendar download removed 2026-08-23. |
| [DS-001](#ds-001--favicon--tab-logo) | Done | P1 | Site Dev | Tab favicon reads as empty on dark Chrome tabs | Site Dev | 2026-08-13 | 2026-08-13 | White DS on `#3d6bff` tile; `favicon.png` + `apple-touch-icon.png`. |
| [DS-004](#ds-004--elements-festival-ticket-label) | Done | P1 | Site Dev | Elements Festival / Solar Sounds — Vibe Village Stage shows “Soon” | Site Dev | 2026-08-13 | 2026-08-13 | Past empty tickets render N/A; upcoming still Soon. |
| [DS-003](#ds-003--remove-media-description) | Done | P1 | Site Dev | Media section shows “Live stills and set frames from the 2026 media kit.” | Site Dev | 2026-08-13 | 2026-08-13 | Cleared `media.blurb` in `content.js`. |

---

## ID counter

**Next ID to assign:** `DS-011`
