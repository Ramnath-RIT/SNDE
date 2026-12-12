# Atom LabDocs public-course backup

Created: 2026-12-12T04:11:14.605Z

Source: https://labdocs.atomapps.space/

## Scope

This backup contains only courses publicly listed by `GET /api/courses` with `hidden === false` and `locked === false`. Within those courses, only labs and modules also marked not hidden and not locked are included. Hidden courses, locked courses, locked or hidden labs/modules, admin-only content, user data, and unreferenced remote files are not included. Locked courses in Atom LabDocs can be visible in the public list but cannot be opened.

No admin credentials were used. The admin-wide `GET /api/export/all` endpoint returned HTTP 401 Unauthorized.

## Contents

- `atom-labdocs-public-full.json` — importable-style Atom LabDocs `version: 2`, `source: "atom-labdocs"`, `type: "full"` export containing only publicly open content. Original remote URLs are preserved. Local downloaded media mirrors are listed in `media-index.json`; URLs inside course JSON are not rewritten.
- `courses/<course>.json` — per-course Atom LabDocs `type: "course"` exports.
- `courses/<course>.md` — readable Markdown renderings. Rich HTML, code, images, flows, outputs, snippets, and raw structured fields are preserved in JSON; Markdown rendering is for convenience.
- `printable-modules/<module-id>.html` — original printable HTML returned by public `GET /api/modules/:id/pdf`.
- `pdfs/<course>--<lab>--<module>.pdf` — locally generated PDF rendering of each printable module (42 PDFs, 403 pages total); source-side missing images remain unavailable.
- `pdf-index.json` — PDF/source mapping, byte counts, SHA-256 checksums.
- `pdf-errors.json` — PDF rendering errors; empty in this backup.
- `pdf-verification.json` — PDF magic, checksum, page-count, and extracted-text checks.
- `raw/courses-list.json`, `raw/course-groups.json` — public listing metadata for included items.
- `raw/courses/<id>.json` — original `GET /api/courses/:id` responses for included courses.
- `raw/labs/<id>.json` — original `GET /api/labs/:id` responses for included labs.
- `raw/modules/<id>.json` — original `GET /api/modules/:id` responses for included modules and procedure steps.
- `media/` — downloaded referenced public images/assets. Filenames are content-source URL hashes plus sanitized original names.
- `media-index.json` — original URL, local path, source references, byte count, SHA-256, content type, final URL.
- `asset-errors.json` — referenced assets that could not be downloaded. Course content itself remains backed up; original URLs remain in JSON.
- `manifest.json` — counts, included/excluded courses, scope, and verification-relevant metadata.
- `verification.json` — checks performed on course JSON, raw snapshots, and media; `ok` is false only because two source-side references cannot be downloaded.
- `independent-verification.json` — separate field-by-field checks of raw vs. backed-up content.
- `backup-labdocs-public.mjs` — the read-only backup script used.
- `render-labdocs-pdfs.mjs` — printable HTML + PDF rendering script.

## Counts

- Courses included: 4 of 11
- Courses excluded: 7
- Course groups included: 2
- Labs included: 10
- Modules included: 42
- Procedure steps included: 267
- Media files downloaded: 214 of 216
- Media downloads failed: 2
- Printable HTML modules: 42
- PDFs generated: 42
- PDF pages generated: 403
- PDF verification: passed (all 42 PDFs readable; at least one page per PDF has extractable text; checksums match)

## Reproduce

From this directory, run `node backup-labdocs-public.mjs`, then `node render-labdocs-pdfs.mjs`. The first script rewrites the course/raw/media backup; the second adds printable HTML and per-module PDFs. Both use only read-only requests to the public source site. Re-running the first script does not delete pre-existing PDFs, but it rewrites this README; preserve any local edits.

## Restore

Review first. In an Atom LabDocs instance, use Admin → Import / Export Content → Import All (or Import → select all) with `atom-labdocs-public-full.json`, if that instance supports the shown version 2 full-export schema. This backup was not restored to any live instance. Original remote images remain referenced; local mirrors in `media/` can be re-uploaded separately if original URLs disappear.

## Public-only limitation

A complete disaster-recovery backup of hidden/locked courses, database rows, admin settings, course groups with no open courses, uploads not referenced by open content, authentication, analytics, logs, PDFs outside publicly open modules, external linked pages, or server-side code requires admin access and is not included here.
