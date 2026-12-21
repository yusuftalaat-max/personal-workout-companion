# Stride · Preview 1.1

An original, static workout companion. No account, backend, analytics, or external runtime library. Open the Pages root via HTTPS. On Android Chrome use Menu → Add to Home screen. On iPhone use Safari → Share → Add to Home Screen. Tap Start workout. The first online visit caches the demonstration. Use a single tab.

## Privacy

No file is needed. Settings offers advanced private backups. Only import trusted files. The browser saves a copy in IndexedDB on this origin. Other sites under the same GitHub Pages origin share that security boundary. Local data and backup files are unencrypted. The public sample makes no YouTube requests. For legacy imported plans, YouTube is contacted when you request playback or follow a video link. Settings → Export backs up your plan, preferences, images and history between sessions. Restoring a backup overwrites local records. Clearing browser data or OS eviction may erase progress. No automatic device sync.

## Media

The sample has four two-set movements with optional adjustments. The photographs are extracted from real footage. All seven public-domain videos were trimmed, muted, reframed, brightness adjusted and encoded for inline loops. Each linked source explicitly labels the work public domain.

Video by Capt. Matthew Holfinger, U.S. Marine Corps Training and Education Command, via DVIDS. The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.

- [Squat and dumbbell photo](https://www.dvidshub.net/video/549336/dumbbell-squat)
- [Bent-over row](https://www.dvidshub.net/video/636921/dumbbell-bent-over-rows)
- [Seated press and bench photo](https://www.dvidshub.net/video/636933/dumbbell-shoulder-press)
- [Curl](https://www.dvidshub.net/video/636923/dumbbell-curl)
- [Bodyweight squat](https://www.dvidshub.net/video/548443/body-weight-squat)
- [Band row and band photo](https://www.dvidshub.net/video/640249/seated-band-row)
- [Hammer curl](https://www.dvidshub.net/video/636924/dumbbell-hammer-curl)

## Release 1.1

session.js adds the built-in catalogue and guided screens. motion.js holds local MP4s and JPEGs. app.js retains the workout state and history engine. An existing private plan is preserved at the root. Use ?preview=11 for the sample alongside that plan. A session link can carry a compact numeric prescription for the four main exercise IDs in the URL fragment. It is stripped on load and handled locally. It is not encrypted. Protect the whole link and never encode identifying information or sensitive notes. Active workouts take precedence. Only the public sample is included.

## Legacy plan format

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