# Stride · Preview 1.3

Open /personal-workout-companion/v12/ for the generic sample. The original 1.1 site remains at the root. No registration, analytics, paid hosting or backend. The preview is separate from production.

## Changes

Preview 1.3 adds My Plans, an offline searchable exercise bank and independent editable plans. Copying keeps day targets, while new selections start with adjustable defaults. Personal plans and per-plan positions are stored with the existing local profile and included in backups. Save the plan before closing. Exercise details use sticky Back and restore the originating scroll position. Timed sets require an explicit start.

## Preview 1.2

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
## Preview 1.3 exercise bank

wger media and adaptations under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Videos trimmed, resized and muted with extracted thumbnails. Images resized and converted to JPEG. Equipment shown is illustrative.

- [Bench Press](https://wger.de/media/exercise-video/73/636fc5a2-b156-4de7-9c1a-6f9ff8a74ccb.MP4) by Goulart via wger
- [Biceps Curl With Cable](https://wger.de/media/exercise-video/95/8294680f-3e56-4947-af14-9d66645dd8e2.MP4) by Goulart via wger
- [Leg Curls (sitting)](https://wger.de/media/exercise-video/366/b230ec0b-1c08-4578-9d27-7e7fd5ff6392.mp4) by Goulart via wger
- [Pull-ups](https://wger.de/media/exercise-video/475/11ab2a25-ca6b-481f-9161-1043c17e2534.mp4) by Goulart via wger
- [Romanian Deadlift](https://wger.de/media/exercise-video/507/b683ff23-5eb7-4631-bd82-12ca7cd61165.mp4) by Goulart via wger
- [Hip Thrust](https://wger.de/media/exercise-video/294/c6cf78b8-25b8-4afe-854b-6d29af10fcc9.mp4) by Goulart via wger
- [Sitting Calf Raises](https://wger.de/media/exercise-video/590/aced4d22-1d08-49a0-90e8-09b2c07b7f00.mp4) by Goulart via wger
- [Preacher Curls](https://wger.de/media/exercise-video/465/be212721-5167-4a2f-9a16-70d8a8c5aec7.mp4) by Goulart via wger
- [Hammercurls on Cable](https://wger.de/media/exercise-video/275/aa8b1e86-f7ab-45c1-8bc7-19275b47cacb.mp4) by Goulart via wger
- [Fly With Dumbbells](https://wger.de/media/exercise-video/238/8b5935a2-0cfb-4579-9e8f-40b6218d1d25.MP4) by Goulart via wger
- [Plank](https://wger.de/media/exercise-images/458/b7bd9c28-9f1d-4647-bd17-ab6a3adf5770.png) by utkb via wger
- [Treadmill Cardio](https://wger.de/media/exercise-images/1615/7792295c-83b6-4ea8-9353-ce02f0ad2559.jpg) by wger (creator unspecified) via wger
- [Stationary bike cardio](https://wger.de/media/exercise-images/1618/c18baedc-ff98-4fb2-b4f5-38a05c12f637.png) by wger (creator unspecified) via wger


### Preview 1.3.3 — complementary functional plan

A generic, editable two-session template (12 distinct exercises, 24 sets) is added
once to local personalized plans for an already unlocked coach program. On the
public demo, use **Add functional strength plan** to try it. The original coach
bundle and prior plans/history are not rewritten. A deleted template can be
added again explicitly. The template is not automatically selected or started.

Each day has three blocks of two movements. The guided queue alternates the two
movements within each block, with 30 seconds after the first and 75 seconds
after the second by default. A user can rest longer, defer or skip. Numeric
defaults use the lower end of a suggested rep range; plank and carry use 40
seconds. Carry is 20 seconds per hand. Advanced exercises are optional and
include cautions or regressions. This is a general workout template, not an
individual injury rehabilitation prescription.

The template adds 12 exercises and three substitution entries to the bank.
Technique links point to publicly accessible external tutorials; the existing
CC BY-SA 4.0 plank illustration is reused. Exact-name coach illustrations can
also be displayed from the unlocked local plan without redistributing them.
Other new movements do not yet have bundled offline clips/photos. Do not
mislabel a different movement's media as a demo.

Local Chromium mobile viewport tests covered all 24 sets across both sessions,
paired ordering, timed plank/carry and carry load, bilingual display, navigation
back to Home, resume after reload, band substitution, and a synthetic coach-plan
upgrade preserving the existing plan, prior personalized plan and avoiding
duplicate creation. Exact encrypted coach content and physical devices were
not tested. No private health information or original encrypted bundle was
included in these changes.

### Preview 1.3.4 — update recovery

A previously downloaded preview could remain waiting indefinitely if an installed
app or another tab was still open. The worker now activates after caching its
entire versioned shell, without forcibly reloading active workouts. The next
page load receives the new shell; the app also displays an explicit update
button for future updates. Previous shell caches are retained for existing old
documents; the private data store is untouched. An optional update helper at
/v12/update.html checks that the new worker is active in the current browser.
It does not access or clear the private database. Use the existing private link
in the same browser after the update.

Tested locally with the actual 1.3.2 shell and a synthetic coach profile, including
1.3.3 waiting in the background while two tabs stayed open, offline restart,
personalized plan and history preservation, and automatic appearance of the
functional plan. Physical iOS/Android verification remains pending.

### Preview 1.3.5 — shareable, visual and current

The normal /v12/ browser URL now opens a public starter workout and a separate
Functional Strength, Core & Mobility plan without requiring an account,
import, private link or configuration. Each browser/device stores its own
custom plans and history locally. Your existing private coach plan and
encrypted bundle are unchanged, and remain accessible only using the original
private link or previously unlocked local storage. No cloud synchronization
or authentication is provided. Do not share a private unlock link.

Online navigations of /v12/ and /v12/index.html fetch the latest HTML rather
than serving cached HTML first. A fully cached, versioned shell remains
available offline. New workers activate without interrupting ongoing workouts,
and the next online browser opening receives the current release. Older
workers already installed on a device may need one additional reopen or the
existing /v12/update.html helper once to migrate. All core application scripts
for this release have immutable filenames; old paths remain available to
older sessions. Local storage and IndexedDB keys are unchanged.

New bundled demonstrations: 12/12 functional plan exercises have in-app
visuals; 11 loop (seven continuous clips/animations including one explicitly
labeled unsupported RDL reference, four illustrated position loops), one
ab-wheel setup image. The band Pallof alternative uses the clearly labeled
cable reference, the kettlebell deadlift alternative adds a two-position
illustration, and the heel-tap alternative still links to an external tutorial.
No motion is fabricated by interpolating two stills. AI-generated illustrated
positions are labeled as references, not coach-validated demonstrations.
Media content is separate from training prescriptions; none of the original
coach data, history, targets or personal plans are regenerated.

Media register (new files in demos135):
- reverse-lunge.mp4/.jpg: Capt. Matthew Holfinger, U.S. Marine Corps Training
  and Education Command, [DVIDS Stationary Reverse Lunge](https://www.dvidshub.net/video/551833/stationary-reverse-lunge).
  Public domain. Cropped and trimmed, audio removed. The appearance of U.S.
  Department of Defense visual information does not imply or constitute DoD endorsement.
- pallof, plank, dead-bug, swing, rdl, woodchop: [MuscleOS exercise animations](https://www.muscleos.app/exercises),
  CC0 1.0. Locally encoded silent MP4 and poster. RDL and band Pallof are
  explicitly labeled references, not exact equipment/support configurations.
- hip-dips, hip-switch, reverse-crunch, ab-wheel, suitcase, kb-deadlift:
  [Open Exercise Illustrations](https://github.com/hitmanrepo/open-exercise-illustrations),
  CC0 1.0 AI-generated artwork. Locally encoded still position loops and posters;
  hip switch shows mirrored reference poses, ab wheel is setup-only.
  These are not a clinical or coach validation of technique. No claim is made
  that any machine shown is the exact model at a particular gym.

QA: Chromium 159 mobile viewport, two isolated browser contexts; all 24
functional sets EN/AR, timed plank/carry, navigation, workout resume, busy
substitution, 11 looping visuals and ab-wheel still while offline; real 1.3.4
worker to 1.3.5 with another tab open, synthetic coach fixture and existing
personalized plan/history unchanged. A simulated later HTML/script release
was served on navigation even before a new worker activated; offline fallback
still opened the complete prior shell. Physical Android/iPhone and the user's
private decrypted plan were not inspected or tested.
