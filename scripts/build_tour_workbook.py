"""Build a macro-free tour workbook for Excel / Google Sheets import.

Output: ../tour-workbook.xlsx

The Tour tab is what dankstreetmusic.com reads (columns A–H).
Lists is editor-tweakable validation. Instructions is human-only.
No VBA. Row 1 must stay headers. Do not enable AutoFilter.
"""
from __future__ import annotations

import json
import time
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Font, PatternFill, Protection
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "tour-workbook.xlsx"
DEBUG_LOG = Path(
    r"C:\Users\lukel\OneDrive\Documents\Automation\0_Input\ArtistMarketing"
    r"\DANK STREET\debug-5301e9.log"
)
MAX_ROW = 50
BLUE = "3D6BFF"
HEADER_FILL = PatternFill("solid", fgColor=BLUE)
HEADER_FONT = Font(name="Calibri", bold=True, color="FFFFFF", size=11)
BODY_FONT = Font(name="Calibri", size=11)
HINT_FONT = Font(name="Calibri", size=10, italic=True, color="555555")
BAD_FILL = PatternFill("solid", fgColor="F8D7DA")
PAST_FONT = Font(name="Calibri", size=11, color="888888")
WRAP = Alignment(wrap_text=True, vertical="center")
UNLOCKED = Protection(locked=False)
LOCKED = Protection(locked=True)


def _dbg(hypothesis_id: str, location: str, message: str, data: dict, run_id: str = "pre-fix") -> None:
    # #region agent log
    payload = {
        "sessionId": "5301e9",
        "runId": run_id,
        "hypothesisId": hypothesis_id,
        "location": location,
        "message": message,
        "data": data,
        "timestamp": int(time.time() * 1000),
    }
    with DEBUG_LOG.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(payload) + "\n")
    # #endregion

SEED = [
    (date(2026, 8, 7), "Elements Festival", "Solar Sounds — Vibe Village Stage", ""),
    (
        date(2026, 8, 15),
        "Philadelphia, PA",
        "The Barbary — Ragie Ban / Sound Selectas 2-year anniversary",
        "https://www.tixr.com/amp/1dojqp/198416",
    ),
    (
        date(2026, 8, 29),
        "Philadelphia, PA",
        "The Ave Live — Shipwrek",
        "https://link.dice.fm/c1bz5d1wv4b?sharer_id=611426e0b7dc4d0001474bb1",
    ),
    (
        date(2026, 8, 30),
        "Philadelphia, PA",
        "Liberty Point — Day Fest / Sound Selectas Takeover",
        "https://partiful.com/e/rRWjcKVqLBUeMm4AYtti?c=9qPMOeBk",
    ),
    (
        date(2026, 9, 5),
        "Orlando, FL",
        "Urban Air — Wonky Willa / Smith",
        "https://theticketing.co/e/vertigo?utm_source=dankstreet&utm_medium=site&utm_campaign=tour",
    ),
    (
        date(2026, 9, 11),
        "Philadelphia, PA",
        "Breakaway Philly — Silent Disco",
        "https://www.universe.com/events/breakaway-philadelphia-2026-tickets-WT3N6X?ref=dank",
    ),
    (
        date(2026, 9, 19),
        "New York, NY",
        "Haus on Hudson — Sunset Boat Party",
        "https://linkstub.com/UwncJlcoIU?ref=SCHFH",
    ),
    (
        date(2026, 11, 6),
        "Philadelphia, PA",
        "NOTO — Valentino Khan / Sound Selectas direct support",
        "https://flite.city/e/valentino-khan-noto-philadelphia?p=JOWZ",
    ),
    (
        date(2026, 11, 7),
        "Philadelphia, PA",
        "Otherworld — Gentlemens Club / direct support",
        "https://otherworldphila.com/gentlemensclub",
    ),
]

TOUR_HEADERS = [
    ("isoDate", "Show date. Required. YYYY-MM-DD. Window is Lists yearMin–yearMax."),
    ("date", "Auto from isoDate. Do not type here."),
    ("city", "City or festival. Required when isoDate is set."),
    ("venue", "Room / stage / billing line."),
    ("tickets", "Full http(s) URL, or blank (Soon upcoming / N/A past)."),
    ("startTime", "Optional set start HH:MM. Default on site is 21:00."),
    ("endTime", "Optional set end HH:MM. Default on site is 23:59."),
    ("ticketsLabel", "Optional override of Soon / N/A. Pick from the list or leave blank."),
    ("rowCheck", "Auto status. Site ignores this column."),
]


def style_header(ws, cols: int) -> None:
    ws.freeze_panes = "A2"
    ws.row_dimensions[1].height = 28
    for col in range(1, cols + 1):
        cell = ws.cell(1, col)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.protection = LOCKED


def add_name(wb: Workbook, name: str, ref: str) -> None:
    existing = [n for n in wb.defined_names.values() if n.name == name]
    for n in existing:
        wb.defined_names.delete(n.name)
    wb.defined_names.add(DefinedName(name=name, attr_text=ref))


def build_lists(wb: Workbook) -> None:
    ws = wb.create_sheet("Lists")
    ws.sheet_properties.tabColor = "888888"

    ws["A1"] = "key"
    ws["B1"] = "value"
    ws["A2"] = "yearMin"
    ws["B2"] = 2024
    ws["A3"] = "yearMax"
    ws["B3"] = 2035
    ws["A5"] = "Tweak B2/B3 to change the allowed isoDate year window."
    ws["A5"].font = HINT_FONT
    ws.merge_cells("A5:B5")

    ws["D1"] = "ticketLabels"
    labels = ["", "Free", "Sold out", "N/A", "Invite"]
    for i, label in enumerate(labels, start=2):
        ws.cell(i, 4, label)
        ws.cell(i, 4).protection = UNLOCKED
    ws["D12"] = "Add or delete labels in D2:D20. Tour dropdown follows this list."
    ws["D12"].font = HINT_FONT
    ws.merge_cells("D12:E12")

    ws["F1"] = "urlPrefixes"
    ws["F2"] = "http://"
    ws["F3"] = "https://"
    ws["F2"].protection = UNLOCKED
    ws["F3"].protection = UNLOCKED
    ws["F5"] = "Keep http:// and https:// here. Tour ticket checks LEFT() for those two prefixes (blank URL still OK)."
    ws["F5"].font = HINT_FONT
    ws.merge_cells("F5:G5")

    for col, width in (("A", 14), ("B", 12), ("D", 16), ("F", 14)):
        ws.column_dimensions[col].width = width

    style_header(ws, 6)
    for row in ws.iter_rows(min_row=2, max_row=20, min_col=1, max_col=6):
        for cell in row:
            cell.font = BODY_FONT
            cell.protection = UNLOCKED

    ws["A1"].protection = LOCKED
    ws["B1"].protection = LOCKED
    ws["D1"].protection = LOCKED
    ws["F1"].protection = LOCKED
    ws["B2"].protection = UNLOCKED
    ws["B3"].protection = UNLOCKED

    add_name(wb, "yearMin", "Lists!$B$2")
    add_name(wb, "yearMax", "Lists!$B$3")
    add_name(wb, "ticketLabels", "Lists!$D$2:$D$20")
    add_name(wb, "urlPrefixes", "Lists!$F$2:$F$11")


def build_tour(wb: Workbook) -> None:
    ws = wb.create_sheet("Tour", 0)
    ws.sheet_properties.tabColor = BLUE

    for col, (header, hint) in enumerate(TOUR_HEADERS, start=1):
        cell = ws.cell(1, col, header)
        cell.comment = Comment(hint, "DANK STREET")
        cell.comment.width = 240
        cell.comment.height = 80

    style_header(ws, 9)
    widths = {
        "A": 14,
        "B": 12,
        "C": 22,
        "D": 58,
        "E": 52,
        "F": 12,
        "G": 12,
        "H": 14,
        "I": 24,
    }
    for letter, width in widths.items():
        ws.column_dimensions[letter].width = width

    date_formula = '=IF(A{r}="","",UPPER(TEXT(A{r},"MMM DD")))'
    check_formula = (
        '=IF(AND(A{r}="",C{r}="",E{r}=""),"",'
        'IF(A{r}="","need isoDate",'
        'IF(C{r}="","need city",'
        'IF(AND(E{r}<>"",LEFT(E{r},7)<>"http://",LEFT(E{r},8)<>"https://"),'
        '"tickets must be http(s)",'
        'IF(AND(F{r}<>"",G{r}<>"",G{r}<F{r}),"end before start","OK")))))'
    )

    for r in range(2, MAX_ROW + 1):
        ws.cell(r, 2, date_formula.format(r=r))
        ws.cell(r, 9, check_formula.format(r=r))
        ws.cell(r, 1).number_format = "YYYY-MM-DD"
        ws.cell(r, 2).number_format = "@"
        ws.cell(r, 6).number_format = "HH:MM"
        ws.cell(r, 7).number_format = "HH:MM"
        for col in (1, 3, 4, 5, 6, 7, 8):
            ws.cell(r, col).protection = UNLOCKED
            ws.cell(r, col).font = BODY_FONT
        ws.cell(r, 2).protection = LOCKED
        ws.cell(r, 9).protection = LOCKED
        ws.cell(r, 2).font = BODY_FONT
        ws.cell(r, 9).font = BODY_FONT
        ws.cell(r, 4).alignment = WRAP
        ws.cell(r, 5).alignment = WRAP

    for i, (iso, city, venue, tickets) in enumerate(SEED, start=2):
        ws.cell(i, 1, iso)
        ws.cell(i, 3, city)
        ws.cell(i, 4, venue)
        if tickets:
            ws.cell(i, 5, tickets)

    # Data validation — finite range, Google-safe, no whole-column refs.
    dv_date = DataValidation(
        type="date",
        operator="between",
        formula1="DATE(yearMin,1,1)",
        formula2="DATE(yearMax,12,31)",
        allow_blank=True,
        errorStyle="stop",
        errorTitle="isoDate",
        error="Use a calendar date inside Lists yearMin–yearMax, or leave blank.",
        promptTitle="isoDate",
        prompt="Required for a live show. YYYY-MM-DD. Window: Lists yearMin–yearMax.",
        showErrorMessage=True,
        showInputMessage=True,
    )
    dv_date.add(f"A2:A{MAX_ROW}")

    dv_city = DataValidation(
        type="custom",
        formula1='OR(A2="",C2<>"")',
        allow_blank=True,
        errorStyle="stop",
        errorTitle="city",
        error="When isoDate is set, city / festival cannot be blank.",
        promptTitle="city",
        prompt="City or festival name. Required when isoDate is filled.",
        showErrorMessage=True,
        showInputMessage=True,
    )
    dv_city.add(f"C2:C{MAX_ROW}")

    dv_tickets = DataValidation(
        type="custom",
        formula1='OR(E2="",LEFT(E2,7)="http://",LEFT(E2,8)="https://")',
        allow_blank=True,
        errorStyle="stop",
        errorTitle="tickets",
        error="Paste a full http:// or https:// URL, or leave blank.",
        promptTitle="tickets",
        prompt="Full ticket URL starting with a Lists urlPrefix, or blank.",
        showErrorMessage=True,
        showInputMessage=True,
    )
    dv_tickets.add(f"E2:E{MAX_ROW}")

    dv_start = DataValidation(
        type="time",
        allow_blank=True,
        errorStyle="warning",
        errorTitle="startTime",
        error="Use HH:MM (24-hour) or leave blank for the site default 21:00.",
        promptTitle="startTime",
        prompt="Optional. HH:MM. Blank = 21:00 on the calendar download.",
        showErrorMessage=True,
        showInputMessage=True,
    )
    dv_start.add(f"F2:F{MAX_ROW}")

    dv_end = DataValidation(
        type="time",
        allow_blank=True,
        errorStyle="warning",
        errorTitle="endTime",
        error="Use HH:MM (24-hour) or leave blank for the site default 23:59.",
        promptTitle="endTime",
        prompt="Optional. HH:MM. Blank = 23:59 on the calendar download.",
        showErrorMessage=True,
        showInputMessage=True,
    )
    dv_end.add(f"G2:G{MAX_ROW}")

    dv_label = DataValidation(
        type="list",
        formula1="=ticketLabels",
        allow_blank=True,
        errorStyle="warning",
        errorTitle="ticketsLabel",
        error="Pick a Lists ticketLabel, or leave blank for Soon / N/A.",
        promptTitle="ticketsLabel",
        prompt="Optional override (Free, Sold out, …). Edit the list on Lists.",
        showErrorMessage=True,
        showInputMessage=True,
        showDropDown=False,
    )
    dv_label.add(f"H2:H{MAX_ROW}")

    for dv in (dv_date, dv_city, dv_tickets, dv_start, dv_end, dv_label):
        ws.add_data_validation(dv)

    red_rule = FormulaRule(
        formula=['AND($I2<>"",$I2<>"OK")'],
        fill=BAD_FILL,
    )
    past_rule = FormulaRule(
        formula=['AND($A2<>"",$A2<TODAY())'],
        font=PAST_FONT,
    )
    ws.conditional_formatting.add(f"A2:I{MAX_ROW}", red_rule)
    ws.conditional_formatting.add(f"A2:I{MAX_ROW}", past_rule)


def build_instructions(wb: Workbook) -> None:
    ws = wb.create_sheet("Instructions")
    ws.sheet_properties.tabColor = "1A1A1A"
    ws["A1"] = "DANK STREET — how to use this workbook"
    ws["A1"].font = Font(name="Calibri", bold=True, size=16, color=BLUE)
    lines = [
        "",
        "The website only reads the Tour tab, columns isoDate through ticketsLabel.",
        "rowCheck, Lists, and this tab are for editors. The live site ignores them.",
        "",
        "Do not insert a row above the Tour headers. Do not rename isoDate / city / tickets.",
        "Do not turn on Data → Create a filter on Tour (hidden rows can drop off the live CSV).",
        "After Google import, use Data → Filter views instead.",
        "",
        "Add a show: next empty row, fill isoDate + city (+ venue + tickets URL).",
        "date fills itself. rowCheck should say OK. Cancel a show: clear isoDate.",
        "Blank tickets = Soon (upcoming) or N/A (past) unless ticketsLabel is set.",
        "",
        "Tweak rules on Lists (unlocked cells):",
        "  yearMin / yearMax — allowed isoDate years",
        "  ticketLabels — dropdown for ticketsLabel (add/remove rows D2:D20)",
        "  urlPrefixes — ticket URLs must start with one of these (blank URL still OK)",
        "",
        "Google Sheets: File → Import → Upload this .xlsx.",
        "Prefer Insert new sheets so the existing live gid stays until you copy data over.",
        "If you Replace spreadsheet, copy the new Tour tab gid into content.js tourFeedUrl.",
        "Keep Share → Anyone with the link → Viewer. Do not put emails in this file.",
        "",
        "Regenerate this file: python scripts/build_tour_workbook.py",
        "Plain-text backup: tour-template.csv (no validation).",
    ]
    for i, line in enumerate(lines, start=2):
        ws.cell(i, 1, line)
        ws.cell(i, 1).font = BODY_FONT
        ws.cell(i, 1).alignment = WRAP
    ws.column_dimensions["A"].width = 110
    ws.row_dimensions[1].height = 24


def _workbook_stats(wb: Workbook) -> dict:
    tour = wb["Tour"]
    formula_cells = 0
    sumproduct_formulas = 0
    comment_count = 0
    for row in tour.iter_rows(min_row=1, max_row=MAX_ROW, max_col=9):
        for cell in row:
            val = cell.value
            if isinstance(val, str) and val.startswith("="):
                formula_cells += 1
                if "SUMPRODUCT" in val:
                    sumproduct_formulas += 1
            if cell.comment:
                comment_count += 1
    return {
        "maxRow": MAX_ROW,
        "sheetNames": wb.sheetnames,
        "formulaCells": formula_cells,
        "sumproductFormulas": sumproduct_formulas,
        "headerComments": comment_count,
        "validations": len(tour.data_validations.dataValidation),
        "cfBlocks": len(list(tour.conditional_formatting._cf_rules.keys())),
        "definedNames": list(wb.defined_names.keys()),
        "tourProtected": bool(tour.protection.sheet),
        "listsProtected": bool(wb["Lists"].protection.sheet),
        "bytes": OUT.stat().st_size if OUT.exists() else 0,
    }


def main() -> None:
    # #region agent log
    _dbg("A", "build_tour_workbook.py:main", "build start", {"maxRow": MAX_ROW}, run_id="post-fix")
    # #endregion
    wb = Workbook()
    default = wb.active
    wb.remove(default)
    build_lists(wb)
    build_tour(wb)
    build_instructions(wb)
    wb.save(OUT)
    stats = _workbook_stats(wb)
    stats["bytes"] = OUT.stat().st_size
    # #region agent log
    _dbg("A", "build_tour_workbook.py:main", "formula volume", {"formulaCells": stats["formulaCells"], "maxRow": stats["maxRow"], "bytes": stats["bytes"]}, run_id="post-fix")
    _dbg("B", "build_tour_workbook.py:main", "sumproduct formulas", {"sumproductFormulas": stats["sumproductFormulas"]}, run_id="post-fix")
    _dbg("C", "build_tour_workbook.py:main", "sheet protection", {"tourProtected": stats["tourProtected"], "listsProtected": stats["listsProtected"]}, run_id="post-fix")
    _dbg("D", "build_tour_workbook.py:main", "header comments", {"headerComments": stats["headerComments"]}, run_id="post-fix")
    _dbg("E", "build_tour_workbook.py:main", "named ranges and validation", {"definedNames": stats["definedNames"], "validations": stats["validations"], "cfBlocks": stats["cfBlocks"], "sheetNames": stats["sheetNames"]}, run_id="post-fix")
    # #endregion
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
