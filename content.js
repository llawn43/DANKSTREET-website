/* =========================================================================
   DANK STREET — SITE CONTENT
   -------------------------------------------------------------------------
   Live tour source: Google Sheet CSV (tourFeedUrl). See docs/TOUR-SHEET.md.
   tour[] / tourPast[] below are the fallback if the Sheet is unreachable.
   Other sources: Spotify / Apple Music / Beatport / 2026 media kit photos.
   ========================================================================= */
window.DANK_STREET = {
  /* --- Identity ------------------------------------------------------- */
  name: "DANK STREET",
  tagline: "bass · house · garage",
  bio:
    "Philly / NYC based DJ and producer. Bass, house, and garage for dark rooms and late nights. " +
    "Selections draw from bass house, trap, and UK garage — relentless underground energy. " +
    "Releases with No Hype Music and Deep Legends. Co-owner of Sound Selectas. " +
    "Bookings & promo: dankstreets@gmail.com",
  billing:
    "Shared bills with Jauz, AC Slater, Habstrakt, Dirt Monkey, GG Magree, and more.",

  logo: "assets/img/logo-hero.png",
  headshot: "assets/img/photos/live-01-headshot.jpg",
  epk: "assets/img/epk.jpg",
  /* Landscapes first so background-size:cover fills wide desktops without bars.
     Portrait frames still use cover (crop sides on desktop / top-bottom on mobile). */
  heroPhotos: [
    "assets/img/photos/live-02-otherworld.jpg",
    "assets/img/photos/live-06-otherworld-2.jpg",
    "assets/img/photos/live-05-press.jpg",
    "assets/img/photos/live-03-barbary.jpg",
    "assets/img/photos/live-08-otherworld-20.jpg",
    "assets/img/photos/live-09-barbary-wide.jpg",
    "assets/img/photos/live-01-headshot.jpg",
    "assets/img/photos/live-10-dank-street-portrait.jpg",
  ],

  /* --- Hero emblem (3D icon logo) ------------------------------------- */
  emblemImage: "assets/img/icon-logo.png",

  /* --- Audio (30s release previews; Sound toggle playlist) ------------ */
  audio: {
    playlist: [
      { src: "assets/audio/previews/pill-popper.mp3", label: "PILL POPPER" },
      { src: "assets/audio/previews/murda.mp3", label: "MURDA" },
      { src: "assets/audio/previews/en-la-calle.mp3", label: "EN LA CALLE" },
      { src: "assets/audio/previews/ride-out.mp3", label: "RIDE OUT" },
      { src: "assets/audio/previews/get-down.mp3", label: "GET DOWN" },
      { src: "assets/audio/previews/no-disrespect.mp3", label: "NO DISRESPECT" },
      { src: "assets/audio/previews/attack.mp3", label: "ATTACK" },
    ],
    hover: "",
    click: "",
  },

  /* --- Music / discography ------------------------------------------- */
  tracks: [
    {
      title: "PILL POPPER EP",
      year: "2026",
      cover: "assets/img/covers/pill-popper.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/7xboDUkYsDEeE294rTUOiX" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet/sets/sippin-pill-popper" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/pill-popper-sippin-single/6826517669" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/7xboDUkYsDEeE294rTUOiX",
    },
    {
      title: "MURDA",
      year: "2026",
      cover: "assets/img/covers/murda.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/track/1OiopKC3iAHqeHOAW6jMwI" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/murda-single/6810958549" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/track/1OiopKC3iAHqeHOAW6jMwI",
    },
    {
      title: "EN LA CALLE EP",
      year: "2026",
      cover: "assets/img/covers/en-la-calle.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/2E1cEs3TvynqRdvBwOmWYy" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet/sets/en-la-calle-tusi" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/en-la-calle-single/6781247702" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/2E1cEs3TvynqRdvBwOmWYy",
    },
    {
      title: "RIDE OUT",
      year: "2026",
      cover: "assets/img/covers/ride-out.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/2HfxYi09ht5IGIbYyWEu3o" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/ride-out-single/6767954184" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/2HfxYi09ht5IGIbYyWEu3o",
    },
    {
      title: "GET DOWN EP",
      year: "2026",
      cover: "assets/img/covers/get-down.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/6R0Ntx5HMZtzrcWofvSUpd" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/get-down-ep/1885287949" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/6R0Ntx5HMZtzrcWofvSUpd",
    },
    {
      title: "NO DISRESPECT",
      year: "2026",
      cover: "assets/img/covers/no-disrespect.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/1RBdkX82HJCY5WuV0hDGW0" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/no-disrespect-single/1888025127" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/1RBdkX82HJCY5WuV0hDGW0",
    },
    {
      title: "ATTACK",
      year: "2026",
      cover: "assets/img/covers/attack.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/3o10b05oI2qrUJ8rUW8AbG" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/attack-single/1872323770" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/3o10b05oI2qrUJ8rUW8AbG",
    },
    {
      title: "PRAY FOR 'EM (w/ Viziion)",
      year: "2025",
      cover: "assets/img/covers/pray-for-em.jpg",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/album/0C3NUppMOUCSURv24SNeaa" },
        { label: "SoundCloud", url: "https://soundcloud.com/dankstreet" },
        { label: "Apple Music", url: "https://music.apple.com/us/album/pray-for-em-single/1816777525" },
        { label: "Beatport", url: "https://www.beatport.com/artist/dank-street/1310487" },
      ],
      embed: "https://open.spotify.com/embed/album/0C3NUppMOUCSURv24SNeaa",
    },
  ],

  /* --- Tour (Google Sheet live feed; arrays below are fallback) -------
     Live sheet: https://docs.google.com/spreadsheets/d/1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/edit
     Reads the Tour tab. Must be Share → Anyone with the link → Viewer (native Google Sheet, not Excel preview).
     Optional ticketsLabel overrides the empty-ticket text (else Soon upcoming / N/A past). */
  tourFeedUrl:
    "https://docs.google.com/spreadsheets/d/1b5JLqx90sUSPHXo_3Sp-5ZIiVLYoFiJH/gviz/tq?tqx=out:csv&sheet=Tour",
  tour: [
    {
      date: "AUG 15",
      isoDate: "2026-08-15",
      city: "Philadelphia, PA",
      venue: "The Barbary — Ragie Ban / Sound Selectas 2-year anniversary",
      tickets: "https://www.tixr.com/amp/1dojqp/198416",
    },
    {
      date: "AUG 29",
      isoDate: "2026-08-29",
      city: "Philadelphia, PA",
      venue: "The Ave Live — Shipwrek",
      tickets: "https://link.dice.fm/c1bz5d1wv4b?sharer_id=611426e0b7dc4d0001474bb1",
    },
    {
      date: "AUG 30",
      isoDate: "2026-08-30",
      city: "Philadelphia, PA",
      venue: "Liberty Point — Day Fest / Sound Selectas Takeover",
      tickets: "https://partiful.com/e/rRWjcKVqLBUeMm4AYtti?c=9qPMOeBk",
    },
    {
      date: "SEP 05",
      isoDate: "2026-09-05",
      city: "Orlando, FL",
      venue: "Urban Air — Wonky Willa / Smith",
      tickets:
        "https://theticketing.co/e/vertigo?utm_source=dankstreet&utm_medium=site&utm_campaign=tour",
    },
    {
      date: "SEP 11",
      isoDate: "2026-09-11",
      city: "Philadelphia, PA",
      venue: "Breakaway Philly — Silent Disco",
      tickets: "https://www.universe.com/events/breakaway-philadelphia-2026-tickets-WT3N6X?ref=dank",
    },
    {
      date: "SEP 19",
      isoDate: "2026-09-19",
      city: "New York, NY",
      venue: "Haus on Hudson — Sunset Boat Party",
      tickets: "https://linkstub.com/UwncJlcoIU?ref=SCHFH",
    },
    {
      date: "NOV 06",
      isoDate: "2026-11-06",
      city: "Philadelphia, PA",
      venue: "NOTO — Valentino Khan / Sound Selectas direct support",
      tickets: "https://flite.city/e/valentino-khan-noto-philadelphia?p=JOWZ",
    },
    {
      date: "NOV 07",
      isoDate: "2026-11-07",
      city: "Philadelphia, PA",
      venue: "Otherworld — Gentlemens Club / direct support",
      tickets: "https://otherworldphila.com/gentlemensclub",
    },
  ],

  /* Explicit past archive (Elements 8/07 and earlier). Upcoming past dates
     also move here automatically via isoDate filtering in router.js. */
  tourPast: [
    {
      date: "AUG 07",
      isoDate: "2026-08-07",
      city: "Elements Festival",
      venue: "Solar Sounds — Vibe Village Stage",
      tickets: "",
    },
  ],

  /* --- Media / press gallery -----------------------------------------
     photos[]: stills (LIVE PHOTOS + Barbary posters).
     videos[]: max 3. Prefer YouTube (adaptive). Kit files only as
     transcoded assets/video/*.mp4 (720p H.264, ~5–20 MB) — never raw masters.
     {
       title, blurb,
       kind: "youtube" | "file" | "vimeo",
       src: "https://www.youtube.com/watch?v=…" or "assets/video/name.mp4",
       poster: "assets/img/photos/poster-01.jpg",  // optional
       aspect: "16:9" | "9:16"
     }
     Empty until the Artist names clips or supplies YouTube URLs (DS-005). */
  media: {
    heading: "Media",
    blurb: "",
    photos: [
      { src: "assets/img/photos/live-02-otherworld.jpg", alt: "DANK STREET at Otherworld" },
      { src: "assets/img/photos/live-09-barbary-wide.jpg", alt: "DANK STREET at The Barbary" },
      { src: "assets/img/photos/live-06-otherworld-2.jpg", alt: "DANK STREET live set" },
      { src: "assets/img/photos/live-05-press.jpg", alt: "DANK STREET press shot" },
      { src: "assets/img/photos/poster-01.jpg", alt: "Barbary set frame" },
      { src: "assets/img/photos/poster-02.jpg", alt: "Live set frame" },
      { src: "assets/img/photos/poster-03.jpg", alt: "Stage frame" },
      { src: "assets/img/photos/poster-04.jpg", alt: "Crowd frame" },
    ],
    videos: [],
  },

  /* --- Socials -------------------------------------------------------- */
  socials: [
    {
      label: "Instagram",
      url: "https://instagram.com/dankstreetmusic",
      icon: "assets/img/social/instagram.svg",
    },
    {
      label: "Linktree",
      url: "https://linktr.ee/dankstreetmusic",
      icon: "assets/img/social/linktree.svg",
    },
    {
      label: "Spotify",
      url: "https://open.spotify.com/artist/0NLNgYQ7nC55xyR1yK0ELY",
      icon: "assets/img/social/spotify.svg",
    },
    {
      label: "SoundCloud",
      url: "https://soundcloud.com/dankstreet",
      icon: "assets/img/social/soundcloud.svg",
    },
    {
      label: "Apple Music",
      url: "https://music.apple.com/us/artist/dank-street/1811364253",
      icon: "assets/img/social/applemusic.svg",
    },
    {
      label: "Beatport",
      url: "https://www.beatport.com/artist/dank-street/1310487",
      icon: "assets/img/social/beatport.svg",
    },
  ],

  /* --- Merch (Feature.fm waitlist until product drop) ----------------- */
  merch: {
    heading: "Merch",
    status: "Coming soon",
    blurb:
      "Tees, hoodies, and limited-run pieces are in the works. Join the DANK STREET list on " +
      "Feature.fm and you'll hear about every drop first, with early access before it goes public.",
    cta: "Join the list",
    subscribeUrl: "https://ffm.bio/dankstreetmusic",
  },

  /* --- Contact + booking form ---------------------------------------- */
  contact: {
    heading: "Contact",
    blurb: "Bookings, promo, and press. Philly / NYC. Download the EPK for the full press kit.",
    email: "dankstreets@gmail.com",
    /* FormSubmit — no account required; first submit confirms the inbox. */
    formEndpoint: "https://formsubmit.co/ajax/dankstreets@gmail.com",
    lines: [{ label: "Bookings / Promo", value: "dankstreets@gmail.com" }],
  },

  /* --- Analytics (Plausible; enable domain in plausible.io) ----------- */
  analytics: {
    plausibleDomain: "dankstreetmusic.com",
  },
};
