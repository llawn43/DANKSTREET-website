# Confirm-first show inbox

The public Tour tab stays the live feed. Proposed dates go to a private inbox first. Luke confirms before anything is copied onto the public Sheet.

## Private inbox

Keep the inbox off the public Tour spreadsheet. That file is anyone-with-the-link Viewer.

Local inbox file, not in this repo:

`C:\Users\lukel\OneDrive\Documents\Automation\0_Input\ArtistMarketing\DANK STREET\SHOW-INBOX.csv`

If Luke later creates a private Google Sheet he controls, add an **Inbox** tab with the same columns and point the scan at that file. Do not add an Inbox tab to the public Tour Sheet.

## Columns

| Column | What to enter |
|--------|----------------|
| `sourceUrl` | Artist post, Linktree, flyer, or Sound Selectas post that names the date |
| `isoDate` | `YYYY-MM-DD` |
| `city` | City or festival |
| `venue` | Room / stage / billing |
| `tickets` | Ticket URL only when the artist post includes it |
| `ticketsLabel` | Optional Soon / N/A override |
| `status` | `proposed`, `confirmed`, or `rejected` |
| `notes` | Incomplete flyer text, login walls, or why a row stayed proposed |

## Sources, in this order

1. Instagram `@dankstreetmusic` posts, captions, and the FLYERS highlight.
2. Sound Selectas Instagram when Dank Street is billed.
3. Linktree `https://linktr.ee/dankstreetmusic`.
4. Ticket URLs only when the artist post includes them.

Do not take dates from Concert Archives, Shotgun, or other third-party calendars.

Instagram often hides highlights behind login. If a scan cannot read FLYERS, report that. Luke opens the highlight or pastes the flyer. No guessed dates.

## Scan

```powershell
python scripts/scan_shows.py
```

The scan writes only `proposed` rows and names the source URL for each date. Incomplete flyer text stays `proposed`.

## Confirm, then publish

1. Luke sets each inbox row to `confirmed` or `rejected`.
2. Cursor previews confirmed rows against a local copy of the Tour CSV and `#tour`.
3. Luke reviews that preview.
4. Only after Luke approves, copy confirmed rows onto the public Tour tab, update `content.js` `tour[]` / `tourPast[]` fallback, and refresh `DANK STREET_Tour_Info.xlsx` as the press export.

A Sheet edit is live on the next page load. No site deploy is required for dates. Do not write the public Tour tab until Luke has reviewed the preview.

Past dates stay on the Sheet. The site already moves them under Recent.
