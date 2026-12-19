# DANK STREET — live tour spreadsheet

The Tour section on [dankstreetmusic.com](https://dankstreetmusic.com/#tour) reads a **Google Sheet** on every visit. Edit the Sheet to change dates. You do not need to deploy the site.

**Live sheet:** [DANK STREET Tour](https://docs.google.com/spreadsheets/d/1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/edit?usp=drive_link)

The site reads the **Tour** tab (`sheet=Tour`). `content.js` `tourFeedUrl` is:

`https://docs.google.com/spreadsheets/d/1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/gviz/tq?tqx=out:csv&sheet=Tour`

That file must be a **native Google Sheet** with **Share → Anyone with the link → Viewer**. A Drive “Excel” preview (`sd=true`) will not feed the website. If it still opens as Excel, use **File → Save as Google Sheets**, then set sharing as above.

`content.js` `tour[]` / `tourPast[]` is only a **fallback** if the Sheet is unreachable. The media-kit Excel (`DANK STREET_Tour_Info.xlsx`) is an export for press kits, not what the site serves.

Do **not** put emails, passwords, or private notes in this Sheet. It is public (anyone with the link can view it). Ticket URLs are fine.

Proposed dates stay on the private inbox in [SHOW-INBOX.md](SHOW-INBOX.md). Copy a row onto this Tour tab only after Luke confirms it.

## Preferred file: validated workbook

Use [`../tour-workbook.xlsx`](../tour-workbook.xlsx) (regenerate with `python scripts/build_tour_workbook.py`). It is macro-free so Google Sheets import keeps the rules.

| Tab | Who uses it | Site reads it? |
|-----|-------------|----------------|
| **Tour** | Add/edit shows | Yes — columns `isoDate` … `ticketsLabel` |
| **Lists** | Tweak dropdowns and date window | No |
| **Instructions** | How-to | No |
| `rowCheck` column | Status (`OK` or an error) | No (unknown columns are ignored) |

**Tour** fills `date` from `isoDate`. Validation blocks bad dates and non-http(s) ticket URLs. Times warn instead of blocking. Frozen blue header row; no AutoFilter.

### Tweak rules on Lists (no site deploy)

- `yearMin` / `yearMax` — allowed `isoDate` years (default 2024–2035)
- `ticketLabels` (D2:D20) — `ticketsLabel` dropdown (blank, Free, Sold out, N/A, Invite)
- `urlPrefixes` (F2:F11) — ticket URLs must start with one of these; blank tickets are still allowed

Then regenerate the xlsx if you want those list changes baked into a fresh file, or edit Lists live in Google after import.

### Upload into Google Sheets

1. File → Import → Upload `tour-workbook.xlsx`.
2. **Insert new sheets** is safest (keeps the live Tour tab until you copy data over).
3. If you **Replace spreadsheet**, confirm `tourFeedUrl` still uses this file’s ID and `sheet=Tour`.
4. After import: Data → **Filter views** (do not use Data → Create a filter). Confirm Share is **Anyone with the link → Viewer**.

Emergency plain file (no validation): [`../tour-template.csv`](../tour-template.csv).

## Contract (do not break these)

- **Row 1 is headers forever.** Never insert a title row, blank row, or merged cells above the header.
- Keep the canonical names (`isoDate`, `date`, `city`, `venue`, `tickets`, …). Friendly aliases such as `showDate` or `ticketLink` also work. Extra columns (notes, `rowCheck`) are ignored and are safe to add.
- **Filter views only.** Do not use Data → Create a filter on the live tab (hidden rows can change some CSV exports).
- Sharing stays **Anyone with the link → Viewer**.
- Upcoming vs Recent is automatic from `isoDate`; sheet row order does not matter (the site sorts by date).

Visitors fetch:

`https://docs.google.com/spreadsheets/d/1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/gviz/tq?tqx=out:csv&sheet=Tour`

## Sheet UX (editors)

These do not change the CSV the site reads. The workbook already freezes row 1 and colors headers.

1. **Data → Filter views → Create new filter view** named **Upcoming**. Do not turn on a sheet-level filter.
2. Optional: protect row 1 in Google after import so headers cannot be overwritten.
3. Tab name should stay **Tour**; that is what `tourFeedUrl` requests.

## Required sharing

1. Open the Sheet.
2. Keep **Share → Anyone with the link → Viewer**.
3. If the grid is empty, import [`../tour-workbook.xlsx`](../tour-workbook.xlsx) (or the CSV backup).

## One-time setup (new sheet)

Only if you replace the live sheet above:

1. In Google Drive, **New → Google Sheets**. Name it **DANK STREET Tour**.
2. **File → Import → Upload** [`../tour-workbook.xlsx`](../tour-workbook.xlsx).
3. **Share → Anyone with the link → Viewer**.
4. Put the new spreadsheet ID in `content.js` `tourFeedUrl` with `sheet=Tour` and push once.

## Columns

Keep the header row. Do not rename columns unless you use a known alias (`showDate`, `ticketLink`).

| Column | Required | What to enter |
|--------|----------|----------------|
| `isoDate` | Yes | `YYYY-MM-DD` (example `2026-09-19`). Sheets date cells like `9/19/2026` also work. |
| `date` | Auto | Display label from `isoDate`. Leave the formula. |
| `city` | Yes | City or festival name (`Philadelphia, PA`). |
| `venue` | No | Room / stage / billing line. |
| `tickets` | No | Full `https://` ticket URL. Blank → **Soon** (upcoming) or **N/A** (past). Past rows do not show a Tickets button even when a URL is present. |
| `startTime` | No | Optional. The site does not use this (calendar download was removed). |
| `endTime` | No | Optional. The site does not use this. |
| `ticketsLabel` | No | Overrides Soon / N/A (example `Free`). Dropdown from Lists. |
| `rowCheck` | Auto | `OK` or an error. Not sent to the site. |

One tour tab for the live feed. Past vs upcoming is automatic: any `isoDate` before today moves under **Recent**.

## Editing dates

- Add a show: next empty row, fill `isoDate`, `city`, `venue`, `tickets`. `rowCheck` should read **OK**.
- Cancel a show: delete the row (or clear `isoDate`).
- Change tickets: paste a new `https://` URL. Non-http values are blocked in the workbook and ignored by the site.

Changes usually show on the next page load within a minute or two (Google caches the CSV). Hard-refresh if you still see old dates.

## Offline (Excel-like)

Open `tour-workbook.xlsx` in Excel, or the Google Sheet in the Sheets app with offline enabled. Edits in Google sync when you are back online.

A download of the live Sheet as `.xlsx` is a snapshot — only the Google Sheet (Tour tab) updates the site.

## If Tour looks stale or empty

1. Confirm Share is **Anyone with the link → Viewer** (a Restricted sheet looks like a Google sign-in page to the site).
2. Confirm the file is a **Google Sheet**, not an Excel preview in Drive.
3. Confirm `tourFeedUrl` uses spreadsheet `1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH` and `sheet=Tour`.
4. Confirm row 1 is still the header row (`isoDate`, …).
5. Re-import [`../tour-workbook.xlsx`](../tour-workbook.xlsx) if the sheet has no date rows.
6. If the Sheet is down, the site keeps showing the last hardcoded `tour[]` / `tourPast[]` in `content.js`.
