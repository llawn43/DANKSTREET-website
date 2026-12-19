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
| [DS-011](#ds-011--tour-sheet-has-no-dates-after-2026-11-07) | Blocked | P1 | Cursor | Tour sheet has no dates after 2026-11-07 | Artist + Site Dev | 2026-12-18 | Next artist post | Add a row only from a Dank Street post, Linktree, flyer, or file they handed over. See below. |
| [DS-012](#ds-012--photo-pipeline-is-luke-local) | In progress | P1 | Cursor | Photo pipeline reads Luke's local LIVE PHOTOS path; artist cannot drop files | Luke (share) + Site Dev | 2026-12-18 | 2026-12-25 | Share LIVE PHOTOS with the artist. Rebuild from that folder. See below. |
| [DS-013](#ds-013--github-main-is-unprotected) | Open | P1 | Cursor | `main` is unprotected; direct pushes to the live branch are allowed | Luke | 2026-12-18 | 2026-12-19 | Protect `main`: require a pull request, block force pushes, block deletion. See below. |
| [DS-014](#ds-014--media-photo-renderer-has-no-image-type-guard) | In progress | P1 | Cursor | `media.photos[]` and hero paths are not checked for video extensions | Site Dev | 2026-12-18 | 2026-12-19 | Skip `.mp4`, `.mov`, `.webm`, `.m4v` in photo slots. Videos stay in `media.videos[]`. See below. |
| [DS-015](#ds-015--past-shows-still-show-tickets) | In progress | P1 | Cursor | Past shows still show Tickets when a URL exists | Site Dev | 2026-12-18 | 2026-12-19 | Past rows show N/A or hide Tickets. Upcoming rows keep Tickets. See below. |
| [DS-016](#ds-016--video-stills-in-the-media-gallery) | In progress | P1 | Cursor | Media gallery included JPEG frames extracted from kit video | Site Dev | 2026-12-18 | 2026-12-19 | Remove `poster-01.jpg` through `poster-04.jpg` from `media.photos[]` and delete the files. See below. |
| [DS-017](#ds-017--workbook-builder-writes-a-debug-log) | In progress | P2 | Cursor | `build_tour_workbook.py` writes `debug-5301e9.log` into the media-kit folder | Site Dev | 2026-12-18 | Next review | Remove the debug logger. See below. |
| [DS-018](#ds-018--duplicate-tour-workbook) | In progress | P2 | Cursor | `DANKSTREET-tour-workbook.xlsx` duplicates `tour-workbook.xlsx` | Site Dev | 2026-12-18 | Next review | Keep `tour-workbook.xlsx`. Delete the undocumented copy. See below. |
| [DS-019](#ds-019--unused-launch-leftovers) | In progress | P2 | Cursor | `assets/promo-frames/` and historical launch-plan files are unused by the live site | Site Dev | 2026-12-18 | Next review | Remove promo frames. Move launch-plan files out of the public repo. See below. |
| [DS-020](#ds-020--unused-live-photos-in-repo) | Open | P2 | Cursor | `live-04-epk-shot.jpg` and `live-07-pro-pic.jpg` are unused by `content.js` | Site Dev | 2026-12-18 | Next review | Leave in place unless Luke wants them deleted. They are valid stills. See below. |
| [DS-021](#ds-021--unused-starttime-endtime-fields) | In progress | P2 | Cursor | `startTime` / `endTime` remain after calendar download was removed | Site Dev | 2026-12-18 | Next review | Stop parsing unused time fields. Keep Sheet columns if the live Sheet already has them. See below. |
| [DS-022](#ds-022--readme-points-at-missing-promote-script) | In progress | P2 | Cursor | README points at missing `scripts/promote_output.py` | Site Dev | 2026-12-18 | Next review | Drop that section. See below. |
| [DS-023](#ds-023--untracked-godaddy-dns-guide) | Open | P2 | Cursor | Untracked `docs/godaddy-dns-guide/` is not on GitHub | Site Dev | 2026-12-18 | Next review | Leave untracked unless Luke wants the DNS notes in the repo. See below. |
| [DS-024](#ds-024--linktree-sippin-vs-site-pill-popper) | Open | P2 | Cursor | Linktree leads with SIPPIN EP; the site title is PILL POPPER EP | Artist | 2026-12-18 | Next review | Confirm the public title. Spotify's release title is PILL POPPER / SIPPIN. See below. |
| [DS-025](#ds-025--bandcamp-not-on-socials) | Blocked | P2 | Cursor | Bandcamp exists and is not on Socials | Artist | 2026-12-18 | Next review | Add a `socials[]` row only if the artist confirms. See below. |
| [DS-026](#ds-026--dependabot-config-is-invalid) | In progress | P2 | Cursor | Dependabot starter file has an empty package ecosystem | Site Dev | 2026-12-18 | Next review | Delete the file. This static site has no package manifest. See below. |
| [DS-027](#ds-027--readme-sheet-and-scroll-wording-is-stale) | In progress | P2 | Cursor | README still says the Sheet URL is unset and describes hash routing | Site Dev | 2026-12-18 | Next review | Point at the live Sheet and continuous scroll. See below. |
| [DS-028](#ds-028--assets-readme-audio-table-is-incomplete) | In progress | P2 | Cursor | `assets/README.md` lists five audio previews; the repo has seven | Site Dev | 2026-12-18 | Next review | Add `pill-popper.mp3` and `murda.mp3`. See below. |
| [DS-029](#ds-029--ds-010-done-text-says-contentjs-is-canonical) | In progress | P2 | Cursor | DS-010 Done text still says `content.js` is canonical | Site Dev | 2026-12-18 | Next review | Correct the Done note so it matches Sheet-canonical docs. See below. |
| [DS-030](#ds-030--workbook-prompts-still-mention-calendar-download) | In progress | P2 | Cursor | Workbook builder prompts still mention calendar download and a 21:00 default | Site Dev | 2026-12-18 | Next review | Update the prompts. The site ignores those times. See below. |
| [DS-031](#ds-031--unused-mediaheading-and-resumebgifenabled) | In progress | P2 | Cursor | `media.heading` is never read; `resumeBgIfEnabled` has no callers | Site Dev | 2026-12-18 | Next review | Remove the unused field and helper. See below. |
| [DS-032](#ds-032--pray-for-em-has-no-sound-preview) | Open | P2 | Cursor | Pray For 'Em is on the Music page and omitted from the Sound playlist | Artist | 2026-12-18 | Next review | Add a preview only if a public 30s clip exists. See below. |
| [DS-033](#ds-033--linktree-has-no-tour-dates) | Open | P2 | Cursor | Linktree lists releases and booking, with no tour rows | Artist | 2026-12-18 | Next review | Update the bio link the artist already uses after a new date is confirmed. See below. |
| [DS-034](#ds-034--recheck-390px-after-photo-changes) | In progress | P2 | Cursor | Photo gallery height changed after the video stills were removed | Site Dev | 2026-12-18 | Next review | Re-check nav, booking control, and Media at 390px. See below. |
| [DS-035](#ds-035--github-pages-cache-keeps-old-media-scripts) | In progress | P0 | Cursor | Live Media can keep showing removed photos for 10 minutes after a deploy | Site Dev | 2026-12-19 | 2026-12-19 | Bump `?v=` on local CSS and JS in `index.html` whenever `content.js` or those scripts change. Skip `poster-01.jpg` through `poster-04.jpg` in photo slots. See below. |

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

Launch plan HTML/PDF were marked historical on 2026-08-13, then moved out of the public repo on 2026-12-18. [`REVIEW.md`](REVIEW.md) Tour/Media rows match current Tour and Media (kit videos still noted as DS-005).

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

### DS-011 — Tour sheet has no dates after 2026-11-07

**Origin:** Cursor. **Blocked** until Dank Street posts a new date.

Scan Instagram, Linktree, and Sound Selectas. Propose a row only with a named source URL. Luke confirms before the public Tour tab changes. Do not use Concert Archives, Shotgun, or other third-party calendars. First scan on 2026-12-18 found no Dank Street date after 2026-11-07. Instagram FLYERS highlight stayed behind login. Tour stays No upcoming dates.

### DS-012 — Photo pipeline is Luke-local

**Origin:** Cursor.

Share `DANK MEDIA KIT 2026/LIVE PHOTOS` with the artist as editor. Rebuild from that folder. Reject video files. Luke names which stills go live.

### DS-013 — GitHub main is unprotected

**Origin:** Cursor.

In GitHub Settings for `llawn43/DANKSTREET-website`, protect `main`: require a pull request, block force pushes, block deletion. Confirm Pages still deploys from `main` `/`.

### DS-014 — Media photo renderer has no image-type guard

**Origin:** Cursor.

In `js/router.js` and `js/hero.js`, skip photo paths ending in `.mp4`, `.mov`, `.webm`, or `.m4v`. Videos stay in `media.videos[]`.

### DS-015 — Past shows still show Tickets

**Origin:** Cursor.

In `tourRows()`, past dates should not offer a Tickets button. Show `ticketsLabel` or **N/A**. Upcoming rows keep Tickets.

### DS-016 — Video stills in the Media gallery

**Origin:** Cursor.

Remove `poster-01.jpg` through `poster-04.jpg` from `media.photos[]` and delete those four files. Keep live photos. Ship this change on its own after local test and Luke review.

### DS-017 — Workbook builder writes a debug log

**Origin:** Cursor.

Remove `_dbg` and the media-kit log path from `scripts/build_tour_workbook.py`.

### DS-018 — Duplicate tour workbook

**Origin:** Cursor.

Docs and the builder use `tour-workbook.xlsx`. Delete `DANKSTREET-tour-workbook.xlsx`.

### DS-019 — Unused launch leftovers

**Origin:** Cursor.

Delete unused `assets/promo-frames/`. Move historical launch-plan HTML/PDF out of the public repo.

### DS-020 — Unused live photos in repo

**Origin:** Cursor.

`live-04-epk-shot.jpg` and `live-07-pro-pic.jpg` are valid stills and unused by `content.js`. Leave them unless Luke wants them deleted.

### DS-021 — Unused startTime / endTime fields

**Origin:** Cursor.

Stop parsing `startTime` / `endTime` in `js/tour-feed.js`. Keep the Sheet columns if the live Sheet already has them. Document that the site ignores them.

### DS-022 — README points at missing promote script

**Origin:** Cursor.

Remove the `scripts/promote_output.py` section from `README.md`.

### DS-023 — Untracked GoDaddy DNS guide

**Origin:** Cursor.

`docs/godaddy-dns-guide/` is local and untracked. Leave it unless Luke wants those DNS notes in the repo.

### DS-024 — Linktree SIPPIN vs site PILL POPPER

**Origin:** Cursor.

Linktree leads with SIPPIN EP. The site title is PILL POPPER EP. Spotify's release title is PILL POPPER / SIPPIN. Artist confirms the public title.

### DS-025 — Bandcamp not on Socials

**Origin:** Cursor. **Blocked** on artist confirmation.

`https://dankstreet.bandcamp.com/` exists. Add a `socials[]` row only if the artist confirms.

### DS-026 — Dependabot config is invalid

**Origin:** Cursor.

Delete `.github/dependabot.yml`. This static site has no package manifest.

### DS-027 — README Sheet and scroll wording is stale

**Origin:** Cursor.

README should say the live Tour feed is the Google Sheet, and that the page uses continuous scroll.

### DS-028 — assets README audio table is incomplete

**Origin:** Cursor.

Add `previews/pill-popper.mp3` and `previews/murda.mp3` to the audio table.

### DS-029 — DS-010 Done text says content.js is canonical

**Origin:** Cursor.

Correct the Done row so it matches the Sheet-canonical docs.

### DS-030 — Workbook prompts still mention calendar download

**Origin:** Cursor.

Update `startTime` / `endTime` prompts in `scripts/build_tour_workbook.py`. The site ignores those times.

### DS-031 — Unused media.heading and resumeBgIfEnabled

**Origin:** Cursor.

Remove `media.heading` from `content.js` and `resumeBgIfEnabled` from `js/audio.js` if nothing else depends on them.

### DS-032 — Pray For 'Em has no Sound preview

**Origin:** Cursor.

The track is on the Music page. Add it to `audio.playlist` only if a public 30s preview exists.

### DS-033 — Linktree has no tour dates

**Origin:** Cursor.

After a new date is confirmed, update the bio link the artist already uses. Dank Street merch and mail stay on https://ffm.bio/dankstreetmusic.

### DS-034 — Recheck 390px after photo changes

**Origin:** Cursor.

After Media photo changes, re-check nav, the booking control, and gallery height at 390px. Local 390px check on 2026-12-18: Media shows four live stills, nav pills wrap, Contact headshot and booking form remain reachable. Recheck the live site after deploy.

### DS-035 — GitHub Pages cache keeps old Media scripts

**Origin:** Cursor.

GitHub Pages sends `Cache-Control: max-age=600`. `index.html` loaded `content.js` and the local scripts with no version query, so a browser could keep the old eight-photo gallery after the four video stills were removed. Bump `?v=` on those tags whenever `content.js` or a local script changes. Photo slots also skip `poster-01.jpg` through `poster-04.jpg`.

---

## Done / won't do

| ID | Status | Priority | Origin | Summary | Owner | Identified | Resolved | How to address |
|----|--------|----------|--------|---------|-------|------------|----------|----------------|
| [DS-010](#ds-010--tour-has-two-sources-of-truth) | Done | P2 | Cursor | `content.js` tour arrays and the kit Excel can drift | Site Dev | 2026-08-13 | 2026-08-13 | Documented the Google Sheet as canonical; `content.js` is fallback. |
| [DS-007](#ds-007--ics-times-are-hardcoded-2100–2359) | Done | P2 | Cursor | Calendar downloads always use 9:00–11:59 PM | Site Dev | 2026-08-13 | 2026-08-23 | Times were optional on `.ics` files; calendar download removed 2026-08-23. |
| [DS-006](#ds-006--stale-launch--review-docs) | Done | P2 | Cursor | Launch plan and REVIEW.md still describe pre-launch / promo-video work | Site Dev | 2026-08-13 | 2026-08-13 | Launch plan marked historical; REVIEW.md Tour/Media rows updated. |
| [DS-002](#ds-002--replace-ics-label-with-a-calendar-icon) | Done | P1 | Site Dev | Tour calendar download shows the text `.ics` | Site Dev | 2026-08-13 | 2026-08-23 | Icon replaced the `.ics` label (2026-08-13); calendar download removed 2026-08-23. |
| [DS-001](#ds-001--favicon--tab-logo) | Done | P1 | Site Dev | Tab favicon reads as empty on dark Chrome tabs | Site Dev | 2026-08-13 | 2026-08-13 | White DS on `#3d6bff` tile; `favicon.png` + `apple-touch-icon.png`. |
| [DS-004](#ds-004--elements-festival-ticket-label) | Done | P1 | Site Dev | Elements Festival / Solar Sounds — Vibe Village Stage shows “Soon” | Site Dev | 2026-08-13 | 2026-08-13 | Past empty tickets render N/A; upcoming still Soon. |
| [DS-003](#ds-003--remove-media-description) | Done | P1 | Site Dev | Media section shows “Live stills and set frames from the 2026 media kit.” | Site Dev | 2026-08-13 | 2026-08-13 | Cleared `media.blurb` in `content.js`. |

---

## ID counter

**Next ID to assign:** `DS-036`
