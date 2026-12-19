# DANK STREET — local preview

Self-contained static site for **dankstreetmusic.com**. Works on Mac and Windows.

Known issues and the update process live in **[BACKLOG.md](BACKLOG.md)**. Walk the sections below, then add anything new to the backlog before closing the session.

## Quick start

### Windows
Double-click `start-review.bat`, or:

```powershell
cd path\to\dank-street-site
python -m http.server 8080
# open http://127.0.0.1:8080
```

### Mac
Double-click `start-review.command`, or `python3 -m http.server 8080`.

## What to check

| Section | Look for |
|---------|----------|
| **Home** | Wordmark, 3D emblem, photo wash, Music / Tour / Book CTAs, Sound toggle |
| **Music** | Releases, embeds, Spotify / Apple / SoundCloud / Beatport links |
| **Tour** | Upcoming dates + ticket links; past shows under Recent (N/A, no Tickets button). Live dates come from the Google Sheet ([docs/TOUR-SHEET.md](docs/TOUR-SHEET.md)); `content.js` is fallback if the Sheet is unreachable. |
| **Media** | Live photo gallery only. Video file paths in `media.photos[]` are skipped. Kit videos pending Artist pick (DS-005). |
| **Socials** | Instagram, Linktree, Spotify, SoundCloud, Apple Music, Beatport |
| **Merch** | Feature.fm waitlist CTA |
| **Contact** | About/bio, headshot, mailto, EPK download, booking form |

Live: https://dankstreetmusic.com/
