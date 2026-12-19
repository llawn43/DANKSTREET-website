"""Scan artist-published sources and write proposed show rows to the private inbox.

Does not write the public Tour Sheet. Does not guess dates from third-party calendars.
"""
from __future__ import annotations

import csv
import html
import re
import urllib.error
import urllib.request
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INBOX = Path(
    r"C:\Users\lukel\OneDrive\Documents\Automation\0_Input\ArtistMarketing"
    r"\DANK STREET\SHOW-INBOX.csv"
)
TOUR_CSV = (
    "https://docs.google.com/spreadsheets/d/"
    "1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/gviz/tq?tqx=out:csv&sheet=Tour"
)
SOURCES = [
    ("instagram", "https://www.instagram.com/dankstreetmusic/"),
    ("linktree", "https://linktr.ee/dankstreetmusic"),
    ("sound-selectas", "https://www.instagram.com/soundselectas/"),
]
INBOX_FIELDS = [
    "sourceUrl",
    "isoDate",
    "city",
    "venue",
    "tickets",
    "ticketsLabel",
    "status",
    "notes",
]
DATE_RE = re.compile(
    r"\b(?:(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})|"
    r"(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})|"
    r"(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|"
    r"Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|"
    r"Dec(?:ember)?)\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(20\d{2}))?)\b",
    re.I,
)
MONTHS = {
    "jan": 1,
    "january": 1,
    "feb": 2,
    "february": 2,
    "mar": 3,
    "march": 3,
    "apr": 4,
    "april": 4,
    "may": 5,
    "jun": 6,
    "june": 6,
    "jul": 7,
    "july": 7,
    "aug": 8,
    "august": 8,
    "sep": 9,
    "sept": 9,
    "september": 9,
    "oct": 10,
    "october": 10,
    "nov": 11,
    "november": 11,
    "dec": 12,
    "december": 12,
}


class TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self._skip = False

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in {"script", "style", "noscript"}:
            self._skip = True

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style", "noscript"}:
            self._skip = False

    def handle_data(self, data: str) -> None:
        if not self._skip:
            text = data.strip()
            if text:
                self.parts.append(text)


def fetch(url: str) -> tuple[int, str]:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 DankStreetShowScan/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as res:
            raw = res.read()
            charset = res.headers.get_content_charset() or "utf-8"
            return res.status, raw.decode(charset, errors="replace")
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", errors="replace") if err.fp else ""
        return err.code, body
    except Exception as err:
        return 0, str(err)


def visible_text(html: str) -> str:
    parser = TextExtractor()
    try:
        parser.feed(html)
    except Exception:
        return html
    return " ".join(parser.parts)


def parse_iso(match: re.Match[str], today: date) -> str:
    if match.group(1):
        y, m, d = int(match.group(1)), int(match.group(2)), int(match.group(3))
    elif match.group(4):
        m, d, y = int(match.group(4)), int(match.group(5)), int(match.group(6))
    else:
        m = MONTHS[match.group(7).lower()]
        d = int(match.group(8))
        y = int(match.group(9) or today.year)
        if not match.group(9) and date(y, m, d) < today:
            y += 1
    try:
        return date(y, m, d).isoformat()
    except ValueError:
        return ""


def existing_tour_dates(csv_text: str) -> set[str]:
    dates: set[str] = set()
    reader = csv.DictReader(csv_text.splitlines())
    for row in reader:
        iso = (row.get("isoDate") or row.get("date") or "").strip()
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", iso):
            dates.add(iso)
    return dates


def load_inbox() -> list[dict]:
    if not INBOX.exists():
        return []
    with INBOX.open(encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def save_inbox(rows: list[dict]) -> None:
    INBOX.parent.mkdir(parents=True, exist_ok=True)
    with INBOX.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=INBOX_FIELDS)
        writer.writeheader()
        for row in rows:
            writer.writerow({k: row.get(k, "") for k in INBOX_FIELDS})


def looks_login_walled(status: int, html: str) -> bool:
    if status in {401, 403, 429}:
        return True
    low = html.lower()
    return "login" in low and "instagram" in low and "flyers" not in low


def main() -> None:
    today = date.today()
    print(f"Scan date: {today.isoformat()}")
    status, tour_csv = fetch(TOUR_CSV)
    known = existing_tour_dates(tour_csv) if status == 200 else set()
    print(f"Public Tour CSV: HTTP {status}; {len(known)} dated rows")
    if known:
        print("Latest public date:", max(known))

    inbox = load_inbox()
    seen = {(r.get("sourceUrl"), r.get("isoDate")) for r in inbox}
    proposed = 0

    for name, url in SOURCES:
        status, body = fetch(url)
        print(f"{name}: HTTP {status} {url}")
        if status != 200 or looks_login_walled(status, body):
            bio = ""
            m = re.search(
                r'<meta[^>]+(?:name="description"[^>]+content="([^"]+)"|content="([^"]+)"[^>]+name="description")',
                body,
                re.I,
            )
            if m:
                bio = re.sub(r"\s+", " ", html.unescape(m.group(1) or m.group(2) or ""))[:240]
            extra = f" Public bio: {bio}" if bio else ""
            note = {
                "sourceUrl": url,
                "isoDate": "",
                "city": "",
                "venue": "",
                "tickets": "",
                "ticketsLabel": "",
                "status": "proposed",
                "notes": (
                    f"{name} scan could not read posts or the FLYERS highlight "
                    f"(HTTP {status}). Luke opens the page or pastes the flyer. "
                    f"No guessed dates.{extra}"
                ),
            }
            key = (note["sourceUrl"], note["isoDate"])
            if key not in seen:
                inbox.append(note)
                seen.add(key)
            continue
        text = visible_text(body)
        found_any = False
        for match in DATE_RE.finditer(text):
            iso = parse_iso(match, today)
            if not iso or iso <= today.isoformat() or iso in known:
                continue
            found_any = True
            snippet = text[max(0, match.start() - 80) : match.end() + 80]
            row = {
                "sourceUrl": url,
                "isoDate": iso,
                "city": "",
                "venue": "",
                "tickets": "",
                "ticketsLabel": "",
                "status": "proposed",
                "notes": "Incomplete flyer text. Confirm city, venue, and tickets before the public Sheet. Snippet: "
                + re.sub(r"\s+", " ", snippet).strip(),
            }
            key = (row["sourceUrl"], row["isoDate"])
            if key not in seen:
                inbox.append(row)
                seen.add(key)
                proposed += 1
                print(f"  proposed {iso} from {url}")
        if not found_any:
            print(f"  no new dated show after {today.isoformat()}")

    save_inbox(inbox)
    print(f"Wrote {INBOX}")
    print(f"New proposed dated rows: {proposed}")
    print("Public Tour tab was not changed.")


if __name__ == "__main__":
    main()
