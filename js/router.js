/* =========================================================================
   router.js — continuous scroll site from content.js
   All sections mount once. Native trackpad / mouse / touch scroll moves
   through Home → Music → Tour → Media → Socials → Merch → Contact.
   Nav + hash deep-links smooth-scroll; IntersectionObserver keeps the
   active pill in sync without hijacking the wheel.
   ========================================================================= */
(function () {
  "use strict";

  var data = window.DANK_STREET || {};
  var root = document.getElementById("root");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var SECTION_IDS = ["home", "music", "tour", "media", "socials", "merch", "contact"];
  var ALIASES = { signup: "merch", gallery: "media", about: "contact", hero: "home" };
  var scrollingTo = null;
  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function attr(s) {
    return esc(s);
  }
  function isRealUrl(u) {
    return u && u !== "#";
  }
  function isVideoPath(src) {
    return /\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(String(src || "").trim());
  }
  function isVideoStillPath(src) {
    return /(^|\/)poster-\d+\.jpe?g(\?|#|$)/i.test(String(src || "").trim());
  }
  function isPhotoPath(src) {
    var s = String(src || "").trim();
    return !!s && !isVideoPath(s) && !isVideoStillPath(s);
  }

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function splitTour() {
    var today = todayIso();
    var upcoming = [];
    var past = (data.tourPast || []).slice();
    (data.tour || []).forEach(function (d) {
      if (d.isoDate && d.isoDate < today) past.push(d);
      else upcoming.push(d);
    });
    past.sort(function (a, b) {
      return String(b.isoDate || "").localeCompare(String(a.isoDate || ""));
    });
    upcoming.sort(function (a, b) {
      return String(a.isoDate || "").localeCompare(String(b.isoDate || ""));
    });
    return { upcoming: upcoming, past: past };
  }

  function sectionHead(index, title) {
    return (
      '<div class="section-head">' +
      '<span class="section-index">' +
      esc(index) +
      "</span>" +
      '<h2 class="section-title" data-scramble="' +
      attr(title) +
      '">' +
      esc(title) +
      "</h2>" +
      "</div>"
    );
  }

  function tourRows(dates, isPast) {
    return dates
      .map(function (d) {
        var emptyLabel = d.ticketsLabel || (isPast ? "N/A" : "Soon");
        var cta =
          !isPast && isRealUrl(d.tickets)
            ? '<a class="btn sm primary" href="' +
              attr(d.tickets) +
              '" target="_blank" rel="noopener">Tickets</a>'
            : '<span class="release-meta">' + esc(emptyLabel) + "</span>";
        return (
          '<div class="tour-row">' +
          '<div class="tour-date">' +
          esc(d.date) +
          "</div>" +
          '<div class="tour-place"><span class="tour-city">' +
          esc(d.city) +
          '</span><span class="tour-venue">' +
          esc(d.venue || "") +
          "</span></div>" +
          '<div class="tour-actions">' +
          cta +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function wrapSection(id, index, title, inner) {
    return (
      '<section class="section page-section" id="' +
      attr(id) +
      '" data-section="' +
      attr(id) +
      '">' +
      sectionHead(index, title) +
      inner +
      "</section>"
    );
  }

  function renderMusic() {
    var tracks = data.tracks || [];
    var cards = tracks
      .map(function (t) {
        var cover = t.cover
          ? '<img class="release-cover" src="' +
            attr(t.cover) +
            '" alt="' +
            attr(t.title) +
            ' cover" loading="lazy" />'
          : '<div class="release-cover placeholder">' + esc(t.title) + "</div>";
        var links = (t.links || [])
          .filter(function (l) {
            return isRealUrl(l.url);
          })
          .map(function (l) {
            return (
              '<a class="btn sm" href="' +
              attr(l.url) +
              '" target="_blank" rel="noopener">' +
              esc(l.label) +
              "</a>"
            );
          })
          .join("");
        var embed = t.embed
          ? '<div class="embed-wrap"><iframe src="' +
            attr(t.embed) +
            '" height="152" loading="lazy" allow="autoplay; encrypted-media" allowtransparency="true" title="' +
            attr(t.title) +
            '"></iframe></div>'
          : "";
        return (
          '<article class="card">' +
          cover +
          '<div class="release-body">' +
          '<h3 class="release-title">' +
          esc(t.title) +
          "</h3>" +
          '<div class="release-meta">' +
          esc(t.year || "") +
          "</div>" +
          (links ? '<div class="release-links">' + links + "</div>" : "") +
          "</div>" +
          embed +
          "</article>"
        );
      })
      .join("");
    return wrapSection(
      "music",
      "01",
      "Music",
      tracks.length
        ? '<div class="grid cols-3">' + cards + "</div>"
        : '<div class="empty-state">Releases coming soon.</div>'
    );
  }

  function renderTour() {
    var split = splitTour();
    var body = "";
    if (split.upcoming.length) body += tourRows(split.upcoming, false);
    else body += '<div class="empty-state">No upcoming dates. Check back soon.</div>';
    if (split.past.length) {
      body +=
        '<h3 class="subhead">Recent</h3>' +
        '<div class="tour-archive">' +
        tourRows(split.past, true) +
        "</div>";
    }
    return wrapSection("tour", "02", "Tour", body);
  }

  var PLAY_ICON =
    '<svg class="media-play-icon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="30" fill="rgba(5,6,10,0.55)" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M26 18l22 14-22 14z" fill="currentColor"/>' +
    "</svg>";

  function youtubeId(raw) {
    var s = String(raw || "").trim();
    var m =
      /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(
        s
      ) || /^([A-Za-z0-9_-]{11})$/.exec(s);
    return m ? m[1] : "";
  }

  function vimeoId(raw) {
    var m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(String(raw || "").trim());
    return m ? m[1] : "";
  }

  function inferVideoKind(v) {
    var kind = String((v && v.kind) || "")
      .trim()
      .toLowerCase();
    if (kind === "youtube" || kind === "vimeo" || kind === "file") return kind;
    var s = String((v && v.src) || "");
    if (/youtu(\.be|be\.com)/i.test(s)) return "youtube";
    if (/vimeo\.com/i.test(s)) return "vimeo";
    return "file";
  }

  function isSiteVideoFile(src) {
    return /^assets\/video\/[A-Za-z0-9._/-]+\.(mp4|m4v|webm)$/i.test(
      String(src || "").trim()
    );
  }

  function videoAspectClass(v) {
    var a = String((v && v.aspect) || "16:9").replace(/\s/g, "");
    return a === "9:16" || a === "9/16" ? "is-9x16" : "is-16x9";
  }

  function youtubePoster(v, id) {
    if (v.poster) return v.poster;
    return id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : "";
  }

  function renderVideoFigure(v) {
    var kind = inferVideoKind(v);
    var src = String(v.src || "").trim();
    var title = v.title || "Video";
    var aspect = videoAspectClass(v);
    var poster = v.poster ? attr(v.poster) : "";
    var player = "";

    if (kind === "youtube") {
      var yid = youtubeId(src);
      if (!yid) return "";
      var yposter = youtubePoster(v, yid);
      player =
        '<div class="media-player ' +
        aspect +
        '" data-kind="youtube" data-id="' +
        attr(yid) +
        '" data-title="' +
        attr(title) +
        '" data-poster="' +
        attr(yposter) +
        '">' +
        '<button type="button" class="media-play" aria-label="Play ' +
        attr(title) +
        '">' +
        (yposter
          ? '<img src="' + attr(yposter) + '" alt="" loading="lazy" />'
          : "") +
        PLAY_ICON +
        "</button></div>";
    } else if (kind === "vimeo") {
      var vid = vimeoId(src);
      if (!vid) return "";
      player =
        '<div class="media-player ' +
        aspect +
        '" data-kind="vimeo" data-id="' +
        attr(vid) +
        '" data-title="' +
        attr(title) +
        '"' +
        (v.poster ? ' data-poster="' + poster + '"' : "") +
        ">" +
        '<button type="button" class="media-play" aria-label="Play ' +
        attr(title) +
        '">' +
        (poster ? '<img src="' + poster + '" alt="" loading="lazy" />' : "") +
        PLAY_ICON +
        "</button></div>";
    } else if (kind === "file" && isSiteVideoFile(src)) {
      player =
        '<div class="media-player ' +
        aspect +
        '" data-kind="file">' +
        '<video controls playsinline preload="metadata"' +
        (v.poster ? ' poster="' + poster + '"' : "") +
        ' src="' +
        attr(src) +
        '" title="' +
        attr(title) +
        '"></video></div>';
    } else {
      return "";
    }

    return (
      '<figure class="media-video" data-media-player>' +
      player +
      "<figcaption><strong>" +
      esc(title) +
      "</strong> " +
      esc(v.blurb || "") +
      "</figcaption></figure>"
    );
  }

  function restoreHostPoster(host) {
    if (!host) return;
    var title = host.getAttribute("data-title") || "Video";
    var poster = host.getAttribute("data-poster") || "";
    var posterImg = poster
      ? '<img src="' + attr(poster) + '" alt="" loading="lazy" />'
      : "";
    host.innerHTML =
      '<button type="button" class="media-play" aria-label="Play ' +
      attr(title) +
      '">' +
      posterImg +
      PLAY_ICON +
      "</button>";
  }

  function stopOtherMediaPlayers(except) {
    document.querySelectorAll("[data-media-player]").forEach(function (fig) {
      if (fig === except) return;
      var host = fig.querySelector(".media-player");
      var video = fig.querySelector("video");
      if (video) {
        video.pause();
      }
      if (host && host.querySelector("iframe")) {
        restoreHostPoster(host);
      }
    });
  }

  function activateEmbed(host) {
    var kind = host.getAttribute("data-kind");
    var id = host.getAttribute("data-id");
    var title = host.getAttribute("data-title") || "Video";
    if (!id) return;
    var src =
      kind === "vimeo"
        ? "https://player.vimeo.com/video/" +
          encodeURIComponent(id) +
          "?autoplay=1"
        : "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(id) +
          "?autoplay=1&rel=0";
    host.innerHTML =
      '<iframe src="' +
      attr(src) +
      '" title="' +
      attr(title) +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
  }

  function bindMediaPlayers() {
    var section = document.getElementById("media");
    if (!section) return;
    section.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".media-play");
      if (!btn) return;
      var fig = btn.closest("[data-media-player]");
      var host = btn.closest(".media-player");
      if (!fig || !host) return;
      e.preventDefault();
      stopOtherMediaPlayers(fig);
      if (window.DankAudio && window.DankAudio.pauseBg) window.DankAudio.pauseBg();
      activateEmbed(host);
    });
    section.querySelectorAll("[data-media-player] video").forEach(function (video) {
      video.addEventListener("play", function () {
        stopOtherMediaPlayers(video.closest("[data-media-player]"));
        if (window.DankAudio && window.DankAudio.pauseBg) window.DankAudio.pauseBg();
      });
    });
  }

  function renderMedia() {
    var m = data.media || {};
    var photos = (m.photos || []).filter(function (p) {
      return p && isPhotoPath(p.src);
    });
    var videos = (m.videos || []).slice(0, 3);
    var grid = photos
      .map(function (p) {
        return (
          '<a class="media-tile" href="' +
          attr(p.src) +
          '" target="_blank" rel="noopener">' +
          '<img src="' +
          attr(p.src) +
          '" alt="' +
          attr(p.alt || "DANK STREET") +
          '" loading="lazy" />' +
          "</a>"
        );
      })
      .join("");
    var vids = videos
      .map(renderVideoFigure)
      .filter(Boolean)
      .join("");
    if (vids) vids = '<div class="media-videos">' + vids + "</div>";
    var inner =
      (m.blurb ? '<p class="lead">' + esc(m.blurb) + "</p>" : "") +
      (grid ? '<div class="media-grid">' + grid + "</div>" : "") +
      vids +
      (!photos.length && !videos.length
        ? '<div class="empty-state">Media coming soon.</div>'
        : "");
    return wrapSection("media", "03", "Media", inner);
  }

  function renderSocials() {
    var socials = (data.socials || []).filter(function (s) {
      return isRealUrl(s.url);
    });
    var links = socials
      .map(function (s) {
        var icon = s.icon
          ? '<span class="social-icon" style="--icon:url(&quot;' +
            attr(s.icon) +
            '&quot;)" aria-hidden="true"></span>'
          : "";
        return (
          '<a class="btn" href="' +
          attr(s.url) +
          '" target="_blank" rel="noopener">' +
          icon +
          esc(s.label) +
          "</a>"
        );
      })
      .join("");
    return wrapSection(
      "socials",
      "04",
      "Socials",
      socials.length
        ? '<div class="social-list">' + links + "</div>"
        : '<div class="empty-state">Social links coming soon.</div>'
    );
  }

  function renderMerch() {
    var m = data.merch || {};
    var badge = m.status ? '<div class="coming-soon">' + esc(m.status) + "</div>" : "";
    var url = m.subscribeUrl || "";
    var cta = url
      ? '<p class="contact-actions"><a class="btn primary" href="' +
        attr(url) +
        '" target="_blank" rel="noopener">' +
        esc(m.cta || "Join the list") +
        "</a></p>"
      : "";
    return wrapSection(
      "merch",
      "05",
      "Merch",
      badge + '<p class="lead">' + esc(m.blurb || "") + "</p>" + cta
    );
  }

  function renderContact() {
    var c = data.contact || {};
    var lines = (c.lines || [])
      .map(function (l) {
        return (
          '<div class="tour-row"><div class="tour-date" style="min-width:120px">' +
          esc(l.label) +
          '</div><a href="mailto:' +
          attr(l.value) +
          '">' +
          esc(l.value) +
          "</a></div>"
        );
      })
      .join("");
    var shot = isPhotoPath(data.headshot)
      ? '<img class="contact-shot" src="' +
        attr(data.headshot) +
        '" alt="DANK STREET" loading="lazy" width="440" height="440" />'
      : "";
    var actions = [];
    if (c.email) {
      actions.push(
        '<a class="btn primary" href="mailto:' + attr(c.email) + '">Email bookings</a>'
      );
    }
    if (data.epk) {
      actions.push(
        '<a class="btn" href="' +
          attr(data.epk) +
          '" download="DANK-STREET-EPK.jpg" target="_blank" rel="noopener">Download EPK</a>'
      );
    }

    var about = data.bio
      ? '<div class="about-block"><h3 class="subhead">About</h3><p class="lead">' +
        esc(data.bio) +
        "</p>" +
        (data.billing ? '<p class="lead muted">' + esc(data.billing) + "</p>" : "") +
        "</div>"
      : "";

    var form = "";
    if (c.formEndpoint) {
      form =
        '<form class="form" id="bookingForm" novalidate>' +
        '<div class="field"><label for="bk-name">Name</label>' +
        '<input id="bk-name" name="name" type="text" autocomplete="name" required /></div>' +
        '<div class="field"><label for="bk-email">Email</label>' +
        '<input id="bk-email" name="email" type="email" autocomplete="email" required /></div>' +
        '<div class="field"><label for="bk-msg">Message</label>' +
        '<textarea id="bk-msg" name="message" rows="4" required placeholder="Date, city, venue, budget…"></textarea></div>' +
        '<input type="hidden" name="_subject" value="DANK STREET booking inquiry" />' +
        '<button class="btn primary" type="submit">Send inquiry</button>' +
        '<p class="form-note" id="formNote" role="status"></p>' +
        "</form>";
    }

    var body =
      about +
      '<p class="lead">' +
      esc(c.blurb || "") +
      "</p>" +
      (lines || "") +
      (actions.length ? '<div class="contact-actions">' + actions.join("") + "</div>" : "") +
      (form ? '<h3 class="subhead">Booking form</h3>' + form : "");

    return wrapSection(
      "contact",
      "06",
      "Contact",
      shot ? '<div class="contact-layout">' + shot + "<div>" + body + "</div></div>" : body
    );
  }

  function bindBookingForm() {
    var form = document.getElementById("bookingForm");
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";
    var note = document.getElementById("formNote");
    var endpoint = (data.contact && data.contact.formEndpoint) || "";
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!endpoint) return;
      var fd = new FormData(form);
      if (note) {
        note.className = "form-note";
        note.textContent = "Sending…";
      }
      fetch(endpoint, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (!res.ok) throw new Error("fail");
          return res.json().catch(function () {
            return {};
          });
        })
        .then(function () {
          form.reset();
          if (note) {
            note.className = "form-note ok";
            note.textContent = "Sent — we will get back to you.";
          }
        })
        .catch(function () {
          if (note) {
            note.className = "form-note err";
            note.textContent =
              "Could not send. Email " +
              ((data.contact && data.contact.email) || "us") +
              " directly.";
          }
        });
    });
  }

  function injectEventSchema() {
    var old = document.getElementById("dank-event-schema");
    if (old) old.remove();
    var split = splitTour();
    if (!split.upcoming.length) return;
    var events = split.upcoming.map(function (d) {
      var obj = {
        "@type": "MusicEvent",
        name: "DANK STREET — " + (d.venue || d.city),
        startDate: d.isoDate,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        performer: {
          "@type": "MusicGroup",
          name: "DANK STREET",
          url: "https://dankstreetmusic.com/",
        },
        location: {
          "@type": "Place",
          name: d.venue || d.city,
          address: d.city || undefined,
        },
      };
      if (isRealUrl(d.tickets)) {
        obj.offers = {
          "@type": "Offer",
          url: d.tickets,
          availability: "https://schema.org/InStock",
        };
      }
      return obj;
    });
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "dank-event-schema";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": events,
    });
    document.head.appendChild(script);
  }

  function replaceTourSection() {
    var el = document.getElementById("tour");
    if (!el) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = renderTour();
    var next = tmp.firstElementChild;
    if (!next) return;
    el.innerHTML = next.innerHTML;
    if (window.Scramble) window.Scramble.autoInit(el);
    injectEventSchema();
  }

  function applyLiveTourFeed() {
    var loader = window.DANK_STREET_TOUR_FEED;
    if (!loader || typeof loader.loadTourFeed !== "function") return;
    loader.loadTourFeed(data.tourFeedUrl).then(function (feed) {
      if (!feed || !feed.tour || !feed.tour.length) return;
      data.tour = feed.tour;
      data.tourPast = feed.tourPast || [];
      replaceTourSection();
    });
  }

  function normalizeId(raw) {
    var h = String(raw || "home")
      .replace(/^#/, "")
      .trim()
      .toLowerCase();
    if (ALIASES[h]) h = ALIASES[h];
    return SECTION_IDS.indexOf(h) >= 0 ? h : "home";
  }

  function setActiveNav(route) {
    navLinks.forEach(function (a) {
      var target = normalizeId(a.getAttribute("href"));
      a.classList.toggle("is-active", target === route);
    });
  }

  function setHashSilent(id) {
    var next = "#" + id;
    if (location.hash === next) return;
    if (history.replaceState) {
      history.replaceState(null, "", next);
    } else {
      location.hash = next;
    }
  }

  function scrollToSection(id, behavior) {
    var el = document.getElementById(id);
    if (!el) return;
    scrollingTo = id;
    setActiveNav(id);
    setHashSilent(id);
    el.scrollIntoView({
      behavior: behavior || (reduceMotion ? "auto" : "smooth"),
      block: "start",
    });
    window.setTimeout(function () {
      if (scrollingTo === id) scrollingTo = null;
    }, 900);
  }

  function mount() {
    if (!root) return;
    root.innerHTML =
      renderMusic() +
      renderTour() +
      renderMedia() +
      renderSocials() +
      renderMerch() +
      renderContact();

    if (window.Scramble) window.Scramble.autoInit(root);
    bindBookingForm();
    bindMediaPlayers();
    injectEventSchema();
    observeSections();
    applyLiveTourFeed();

    var initial = normalizeId(location.hash);
    if (initial !== "home") {
      // Wait a frame so layout heights are correct.
      requestAnimationFrame(function () {
        scrollToSection(initial, "auto");
      });
    } else {
      setActiveNav("home");
    }
  }

  function observeSections() {
    var targets = [document.getElementById("home")].concat(
      SECTION_IDS.slice(1)
        .map(function (id) {
          return document.getElementById(id);
        })
        .filter(Boolean)
    );

    if (!("IntersectionObserver" in window)) {
      window.addEventListener(
        "scroll",
        function () {
          if (scrollingTo) return;
          var y = window.scrollY + window.innerHeight * 0.35;
          var current = "home";
          targets.forEach(function (el) {
            if (!el) return;
            if (el.offsetTop <= y) current = el.id;
          });
          setActiveNav(current);
          setHashSilent(current);
          document.body.classList.toggle("is-past-hero", current !== "home");
        },
        { passive: true }
      );
      return;
    }

    var ratios = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          ratios[entry.target.id] = entry.intersectionRatio;
        });
        if (scrollingTo) return;
        var best = "home";
        var bestRatio = -1;
        SECTION_IDS.forEach(function (id) {
          var r = ratios[id] || 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        });
        // Prefer home when near the top of the page.
        if (window.scrollY < window.innerHeight * 0.45) best = "home";
        setActiveNav(best);
        setHashSilent(best);
        document.body.classList.toggle("is-past-hero", best !== "home");
      },
      {
        root: null,
        threshold: [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
        rootMargin: "-12% 0px -40% 0px",
      }
    );

    targets.forEach(function (el) {
      if (el) observer.observe(el);
    });
  }

  navLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = normalizeId(a.getAttribute("href"));
      e.preventDefault();
      scrollToSection(id);
      if (id === "home" && window.DankSlab) window.DankSlab.nudge(0.18);
    });
  });

  // Hero CTAs are plain hash links — intercept for smooth scroll.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-nav")) return;
    var id = normalizeId(a.getAttribute("href"));
    if (!document.getElementById(id)) return;
    e.preventDefault();
    scrollToSection(id);
  });

  window.addEventListener("hashchange", function () {
    if (scrollingTo) return;
    scrollToSection(normalizeId(location.hash));
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
