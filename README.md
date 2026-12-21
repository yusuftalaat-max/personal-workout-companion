# Stride · Preview 1.0

An original, static workout companion. No account, backend, analytics, runtime library or bundled workouts. Open the Pages root via HTTPS. On Android Chrome use Menu → Add to Home screen. On iPhone use Safari → Share → Add to Home Screen. Launch the installed copy online before importing. Use a single tab.

## Privacy

Choose a trusted local JSON plan. The browser saves a copy in IndexedDB on this origin. Other sites under the same GitHub Pages origin share that security boundary. Local data and backup files are unencrypted. YouTube is contacted when you request playback or follow a video link. Settings → Export backs up your plan, preferences, images and history between sessions. Restoring a backup overwrites local records. Clearing browser data or OS eviction may erase progress. No automatic device sync.

## Plan format

Use a private JSON editor. Keep all data out of the repository.

- version is 1. key identifies the catalogue. Keep IDs stable, including equipment identity, for weight recall. Changing key on replacement blocks new exercises pending review.
- days is an ordered array of objects with name and ids. All bilingual fields use arrays in English then Arabic order. ids is an ordered list of decimal string keys. An empty list marks recovery. cycle counts regular days. Extra days are manual.
- items maps each ID to bilingual name, eq equipment string, positive integer targets array, note string, page, image (base64 PNG, JPEG or WebP data URI), video (HTTPS YouTube watch or shorts URL) and alts. Use only licensed or owned files. For each approved alternative add an object with id and bilingual reason. Match set targets and review equipment, difficulty and restrictions before adding either direction.
- notes is bilingual. rest specifies seconds. cardio specifies minutes. Plan import resets the day pointer. Back up before editing.
- Use Settings to exclude exercises. Pain ends the session and blocks that exercise until manually unblocked. No clinical assessment or automatic load increases.

## Release notes and maintenance

1.0 adds guided sets, rest and cardio clocks, equipment confirmation, delayed exercises, optional speech, local history, offline assets and JSON backup. index.html provides layout, app.js owns rendering, plan validation and session transitions, sw.js caches the shell and app.webmanifest provides installation metadata.

Serve the root with a local HTTP server for development. Test with a synthetic local file. Check both languages, interrupted timers, backups, offline startup and every configured alternative. Bump the visible version and worker cache key for every release. Publish reviewed generic files on main via Pages. Close all tabs and reopen online for a waiting update. Roll back by reverting the changes with another new cache key. Preserve the IndexedDB schema or migrate it with tests.

## Backlog

1. Support rights-cleared bundled machine photos and continuous demonstrations. Add explicit ability and movement restrictions.
2. Verify installed behavior on iOS and Android, including interruption, storage and media playback. Add backup reminders and concurrent-tab protection.
3. Improve editor validation, translations, exercise trends and accessibility.