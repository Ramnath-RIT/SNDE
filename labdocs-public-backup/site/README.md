# Atom LabDocs local public website

A standalone, read-only web rendering of the publicly open courses backed up in the parent directory. It uses the original Atom LabDocs typography and visual theme, local copies of referenced media, raw rich content, procedure blocks, outputs, printable HTML, and per-module PDFs.

## Run

```sh
node server.mjs
# or: npm start
```

Open `http://127.0.0.1:3000`. Set `PORT` or `HOST` to override the listening address.

## Rebuild

```sh
node build-site.mjs
# or: npm run build
```

The build reads `../atom-labdocs-public-full.json`, `../media-index.json`, `../raw/`, `../pdf-index.json`, `../media/`, `../pdfs/`, and `../printable-modules/`. It rewrites referenced source image URLs to local `/media/` URLs. Source-side references that could not be downloaded remain as original remote references; see `../asset-errors.json`. It downloads the original public CSS theme and JetBrains Mono fonts from the source site.

## What is included

- Public library search and course-group filters
- **4** publicly open courses
- **10** labs
- **42** modules
- **267** procedure steps
- Rich HTML, snippets, images, flows, outputs, download buttons
- **42** printable HTML renderings
- **42** PDFs
- **214** downloaded media/asset files
- Original remote URLs retained in `../atom-labdocs-public-full.json`

## What is not included

Hidden or locked courses/labs/modules, admin functionality, server-side editing, authentication, external linked pages, unreferenced assets, or content unavailable on the source site. Two referenced source images return HTTP 404; details are in `../asset-errors.json`.
