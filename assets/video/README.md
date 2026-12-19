# Site video files

Web-ready clips only. **Do not** copy raw kit masters from

`0_Input/ArtistMarketing/DANK STREET/DANK MEDIA KIT 2026/VIDEO/`

into this folder (`AVI_2687.MP4`, 80 MB–1 GB `.mov`s, `3 copy.mp4`, etc.).

## Prefer YouTube

Upload the clip (public or unlisted) and add a `kind: "youtube"` row in `content.js` `media.videos[]`. YouTube adapts 1080p/720p/480p to the viewer’s connection. Use a site file only for short clips (~30–45s).

## If a site file is required

Transcode a **copy** (H.264 + AAC, 1280×720 or 720×1280 if vertical, ~2–5 Mbps, 5–20 MB):

```powershell
ffmpeg -i "SOURCE.mp4" -vf "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease" -c:v libx264 -preset medium -b:v 3M -c:a aac -b:a 128k -movflags +faststart barbary.mp4
```

Save as a kebab-case name here (`barbary.mp4`). Then in `content.js`:

```js
{
  title: "The Barbary",
  blurb: "Sound Selectas, 2026",
  kind: "file",
  src: "assets/video/barbary.mp4",
  poster: "assets/img/photos/live-09-barbary-wide.jpg",
  aspect: "16:9",
}
```

Cap: **1–3** videos on the Media page.
