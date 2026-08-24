/* =========================================================================
   tour-feed.js — load tour dates from a published Google Sheet CSV
   -------------------------------------------------------------------------
   Public API: window.DANK_STREET_TOUR_FEED.loadTourFeed(url)
   Resolves to { tour, tourPast: [] } or null (empty URL, timeout, bad CSV).
   ========================================================================= */
(function (root) {
  "use strict";

  var TIMEOUT_MS = 4000;
  var MONTHS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];

  var HEADER_ALIASES = {
    isodate: "isoDate",
    isoday: "isoDate",
    showdate: "isoDate",
    date: "date",
    displaydate: "date",
    city: "city",
    venue: "venue",
    tickets: "tickets",
    ticket: "tickets",
    url: "tickets",
    ticketurl: "tickets",
    ticketlink: "tickets",
    starttime: "startTime",
    start: "startTime",
    endtime: "endTime",
    end: "endTime",
    ticketslabel: "ticketsLabel",
    label: "ticketsLabel",
  };

  function normalizeHeader(h) {
    var key = String(h || "")
      .replace(/^\uFEFF/, "")
      .trim()
      .toLowerCase()
      .replace(/[\s_\-]+/g, "");
    return HEADER_ALIASES[key] || "";
  }

  function parseCsv(text) {
    text = String(text || "")
      .replace(/^\uFEFF/, "")
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n");
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      if (inQuotes) {
        if (c === '"') {
          if (text.charAt(i + 1) === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += c;
        }
      } else if (c === '"') {
        inQuotes = true;
      } else if (c === ",") {
        row.push(field);
        field = "";
      } else if (c === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += c;
      }
    }
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function parseIsoDate(raw) {
    var s = String(raw || "").trim();
    var iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
    if (iso) {
      return iso[1] + "-" + pad2(+iso[2]) + "-" + pad2(+iso[3]);
    }
    var slash = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(s);
    if (slash) {
      return slash[1] + "-" + pad2(+slash[2]) + "-" + pad2(+slash[3]);
    }
    var mdY = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    if (mdY) {
      return mdY[3] + "-" + pad2(+mdY[1]) + "-" + pad2(+mdY[2]);
    }
    return "";
  }

  function formatDisplayDate(iso) {
    var parts = iso.split("-");
    var month = parseInt(parts[1], 10);
    var day = parseInt(parts[2], 10);
    if (!month || month < 1 || month > 12 || !day) return iso;
    return MONTHS[month - 1] + " " + pad2(day);
  }

  function httpUrl(raw) {
    var s = String(raw || "").trim();
    if (!/^https?:\/\//i.test(s)) return "";
    return s;
  }

  function parseTourCsv(text) {
    var trimmed = String(text || "").replace(/^\uFEFF/, "").trim();
    if (!trimmed || /^</.test(trimmed)) return [];
    var table = parseCsv(trimmed);
    if (!table.length) return [];
    var headers = table[0].map(normalizeHeader);
    var isoIdx = headers.indexOf("isoDate");
    var dateIdx = headers.indexOf("date");
    if (isoIdx < 0 && dateIdx < 0) return [];
    var cityIdx = headers.indexOf("city");
    var venueIdx = headers.indexOf("venue");
    var ticketsIdx = headers.indexOf("tickets");
    var startIdx = headers.indexOf("startTime");
    var endIdx = headers.indexOf("endTime");
    var labelIdx = headers.indexOf("ticketsLabel");

    var out = [];
    for (var r = 1; r < table.length; r++) {
      var cells = table[r];
      if (!cells || !cells.length) continue;
      var iso = parseIsoDate(isoIdx >= 0 ? cells[isoIdx] : "");
      if (!iso && dateIdx >= 0) iso = parseIsoDate(cells[dateIdx]);
      if (!iso) continue;
      var display = String(dateIdx >= 0 ? cells[dateIdx] || "" : "").trim();
      if (!display || parseIsoDate(display)) display = formatDisplayDate(iso);
      var row = {
        isoDate: iso,
        date: display,
        city: cityIdx >= 0 ? String(cells[cityIdx] || "").trim() : "",
        venue: venueIdx >= 0 ? String(cells[venueIdx] || "").trim() : "",
        tickets: ticketsIdx >= 0 ? httpUrl(cells[ticketsIdx]) : "",
      };
      if (startIdx >= 0 && String(cells[startIdx] || "").trim()) {
        row.startTime = String(cells[startIdx]).trim();
      }
      if (endIdx >= 0 && String(cells[endIdx] || "").trim()) {
        row.endTime = String(cells[endIdx]).trim();
      }
      if (labelIdx >= 0 && String(cells[labelIdx] || "").trim()) {
        row.ticketsLabel = String(cells[labelIdx]).trim();
      }
      out.push(row);
    }
    return out;
  }

  function fetchCsv(url) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, TIMEOUT_MS);
    var opts = { credentials: "omit" };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(
      function (res) {
        clearTimeout(timer);
        if (!res.ok) throw new Error("tour feed " + res.status);
        return res.text();
      },
      function (err) {
        clearTimeout(timer);
        throw err;
      }
    );
  }

  function sheetIdFromUrl(url) {
    var m = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/.exec(url);
    return m ? m[1] : "";
  }

  function gidFromUrl(url) {
    var m = /[?&#]gid=(\d+)/.exec(url);
    return m ? m[1] : "";
  }

  function candidateUrls(url) {
    var id = sheetIdFromUrl(url);
    if (!id) return [url];
    var gid = gidFromUrl(url);
    var gviz =
      "https://docs.google.com/spreadsheets/d/" + id + "/gviz/tq?tqx=out:csv";
    var list = [url, gviz + "&sheet=Tour", gviz + "&sheet=tour-template"];
    if (gid) {
      list.push(gviz + "&gid=" + gid);
      list.push(
        "https://docs.google.com/spreadsheets/d/" +
          id +
          "/export?format=csv&gid=" +
          gid
      );
    } else {
      list.push(gviz + "&gid=0");
    }
    var out = [];
    list.forEach(function (u) {
      if (out.indexOf(u) < 0) out.push(u);
    });
    return out;
  }

  function loadTourFeed(url) {
    url = String(url || "").trim();
    if (!url || url.indexOf("{SHEET_ID}") >= 0 || url.indexOf("THIS_ID") >= 0) {
      return Promise.resolve(null);
    }
    var urls = candidateUrls(url);
    function next(i) {
      if (i >= urls.length) return Promise.resolve(null);
      return fetchCsv(urls[i])
        .then(parseTourCsv)
        .then(function (rows) {
          if (rows.length) return { tour: rows, tourPast: [] };
          return next(i + 1);
        })
        .catch(function () {
          return next(i + 1);
        });
    }
    return next(0);
  }

  root.DANK_STREET_TOUR_FEED = {
    loadTourFeed: loadTourFeed,
    parseTourCsv: parseTourCsv,
  };
})(window);
