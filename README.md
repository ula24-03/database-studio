# Database Studio

A browser-based SQLite learning workspace, designed for desktop and Android/Termux. Create databases, execute real SQL using sql.js (SQLite WebAssembly), inspect tables and foreign-key relationships, import/export SQLite files, and practice 16 guided SQL labs. All SQL runs locally in a dedicated worker; there is no server or account database.

## Quick start

Requires Node.js 22+ and npm. Internet is required for the first dependency install.

```sh
npm install --ignore-scripts --no-audit --no-fund
npm test
npm run test:wasm
npm run build
npm run dev
```

Open http://127.0.0.1:5180. The build bundles sql.js locally (no CDN at runtime). Run the sample `SELECT * FROM students;` to view four fictional student records. Use the Explorer to inspect tables and ER Diagram to view schema and foreign-key relationships. Export DB before leaving, or import a previously exported SQLite database. Data is in memory and is not automatically persisted. CSV exports the last displayed result set, up to 2,000 rows. The sample data is fictional.

## GitHub Pages

Push the source to a public repository, then enable Settings → Pages → Source → GitHub Actions. Alternatively, `gh api --method POST repos/OWNER/database-studio/pages -f build_type=workflow`. Run `gh workflow run pages.yml --ref main`. The workflow installs the pinned dependency, runs native and WASM tests, builds and deploys `dist/`. All URLs are relative so repository subpaths work. Commit the generated package-lock.json after initial npm install for reproducibility.

## Architecture

- `src/main.mjs`: browser UI, SQL editor, schema visualizer, query history, files, worker messaging and timeout recovery.
- `src/worker.js`: local SQLite execution using sql.js 1.13.0.
- `src/core.mjs`: sample schema, lab templates, metadata introspection, CSV conversion.
- `scripts/build.mjs`: packages source plus SQLite WebAssembly and its license.
- `tests/`: 16 native SQLite/helper checks and separate WASM checks.

## Limitations and safety

SQLite only (not MySQL/PostgreSQL). This is a local single-user educational tool, not a production DB administration system. The schema diagram uses entity cards and explicit FK relationship labels, not a full graphical schema editor. The editor is a plain text SQL editor with line numbers. Lab answers are provided as editable examples; row counts are a learning aid, not a complete correctness assessment. A 12-second worker timeout can discard changes since the last import/export; export important data first. Multiple SQL statements can partially succeed before an error, as with ordinary SQLite; use transactions where appropriate. Imported DB files are limited to 20 MB; results display at most 2,000 rows per set. Browser memory limits still apply. Export may reset SQLite connection-specific settings; foreign keys are re-enabled afterwards. Do not import sensitive personal or production data into unfamiliar hosted applications. No automatic cloud storage. GitHub Pages requires network to load; no service worker/offline installation is claimed.

## Validation in authoring environment

16 native SQLite and helper tests passed on Node 22.16.0. npm registry DNS was unavailable, so the actual sql.js WASM dependency could not be installed, the WASM-specific tests and real production build could not be run here. Run the commands above on Termux and confirm CI before publishing. Chromium blocked local navigation (ERR_BLOCKED_BY_ADMINISTRATOR), so the browser UI could not be verified here. No successful GitHub deployment is claimed for this package.

MIT license for original project code. sql.js is a separate MIT-licensed dependency; see its bundled license.
