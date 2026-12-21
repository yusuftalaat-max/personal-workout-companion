# Stride · Preview 1.2

Open /personal-workout-companion/v12/ for the generic sample. The original 1.1 site remains at the root. No registration, analytics, paid hosting or backend. The preview is separate from production.

## Changes

The existing session engine now tracks original slots separately from actual movements, supports reordering and preserves individual set targets. My plan contains day selection, read-only exercise details and a link back to the same day. The active list shows state, swaps and set progress. Tab history uses browser navigation without replaying workout actions.

## Private delivery

The separate owner link has a fragment containing an AES-256-GCM key. A browser removes the fragment, authenticates the encrypted chunks, decompresses the package and saves a local copy. No key belongs in this repository, logs or issue reports. Protect the link and QR like a password. Anyone with either can read this revision. Browser sync, screenshots and clipboard sharing can expose them. Local IndexedDB and exports are not encrypted by the application. GitHub Pages apps on the same origin share a trust boundary. Use a trusted personal browser and one tab. Clearing site data can erase history. Reopen the private link on each device or installed instance while online.

The encrypted package includes a per-exercise media register. Open each exercise's setup section for PDF page and external tutorial, and for adapted clips the original media link and license. The supplied PDF material remains private. No redistribution permission is assumed. Video excerpts and reference stills from Goulart via wger are cropped in time, muted, resized and re-encoded. Those adaptations remain [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Reference equipment is not confirmed at any branch. App-written cues and alternatives are separate from coach annotations. Verify unfamiliar substitutions and loads. Repeated pose sequences depict positions only.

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


## Deployment

Keep the /v12/ service worker scope separate. Update the shell cache name and version together. Only generic assets and encrypted bundles belong in Git. Rotate the key, IV and bundle revision together when replacing the private plan. Revert the preview commit to roll back. Avoid overwriting other app scopes or user data.