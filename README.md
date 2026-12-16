# Cambridge Exam Practice

A free, static practice site for **Pre A1 Starters (STARTERS)**, **A1 Movers (MOVERS)**, **A2 Flyers (FLYERS)**, **A2 Key (KEY)**, **B1 Preliminary (PET)** and **B2 First (FCE)**.

## Features

- An exam-level switch on the home screen: **STARTERS · Pre A1**, **MOVERS · A1**, **FLYERS · A2 Flyers**, **KEY · A2 Key**, **PET · B1 Preliminary** or **FCE · B2 First**. The header changes with the selected level; the two youngest levels also show a one-line prompt.
- Five complete versions of each level (1,015 questions in total). STARTERS has 3 picture-led parts × 5 questions; MOVERS has 4 × 6; FCE covers all eight parts of Reading & Use of English; PET covers six reading parts; KEY covers the five auto-markable reading parts of A2 Key; FLYERS follows the real A2 Flyers Reading and Writing task types in its six auto-markable parts: word-to-definition matching (10), dialogue completion (5), word-box gaps (6), a three-option cloze (10), story sentence completion (7) and a diary with one-word gaps (5).
- Flyers word-bank parts need no typing: drag a word chip onto a line, or tap a word and then tap the line. Native drag-and-drop works with a mouse and pointer dragging works on touch screens; chips and lines are also keyboard-accessible. A word can only be used once — placing it again moves it — and the × on a line removes it. Used words are dimmed, selected words are highlighted, and the help text updates as students work.
- A calm, non-punitive points system: 10 points for every correct answer that beats your best score on a part, plus 25 once for a perfect part. Wrong answers never cost points and replaying a part at the same score cannot farm points. The **lifetime earned total** (stored globally under `exam-practice-points-v1`) drives a gentle rank ladder from "First steps" to "Grand wizard"; it never goes down. The header chip and the shop show the **spendable balance** (earned total minus points spent on eggs), so ranks and the reward currency stay separate.
- Progress is tracked separately for each level and each version.
- Instant marking with a short explanation for every answer.
- A **Quick review** at the end of each exercise that lists **only the questions the student got wrong** (with their answer, the correct answer and the explanation), plus a celebration panel when nothing was missed. **Full walkthrough** still shows every answer and explanation in context.
- A Grammar focus section that highlights the language points behind the questions the student missed, so they can fix the underlying issue rather than just note the answer.
- Count-up timer with a suggested time per part (turns red when you go over).
- Soft sound effects for button presses, answer selection and marked answers (a high tone for correct answers, a low tone for wrong ones, plus a chime for a perfect score). Sounds are generated with Web Audio, so there are no audio files to load. The speaker button in the header mutes them and remembers the choice.
- Best scores, attempt counts and an overall average saved in the browser with `localStorage`.
- Two themes: the original "magic exam world" night mode (starry deep-space background, glowing accents) and a calm day mode using warm off-white, pale sage and muted sky blue with dark charcoal text. The toggle is in the header and its choice is remembered; day mode is the default for new visitors. Both themes are responsive and support reduced motion. Day-mode text and feedback colours were checked against WCAG AA contrast (body text 7:1 or better).
- An **egg shop** and a **farm** where points become collectable animals. Four eggs, ten species, ten paddocks — see [Egg shop & farm](#egg-shop--farm).
- Optional student accounts: **Sign in** offers one tap with a WorkBuddy account, an email one-time code (first visit), or a **password** so returning students never need a code. Signed-in students get a **profile page** to choose a display name and set or reset their password. Progress, points, the profile and the farm are saved to the cloud and restored on any device; signed-out students keep working locally with no account. See [Student accounts](#student-accounts).
- No build step and no framework: plain HTML, CSS and JavaScript. The only external runtime dependency is the WorkBuddy cloud SDK loaded from its CDN for sign-in.

## Young learner levels (STARTERS and MOVERS)

`kid-pictures.js` and `young-learners-data.js` add two softer, picture-first levels for younger children. Every question shows an inline SVG picture beside a short sentence and large word buttons; there are no long passages and no typing. `body[data-kid-level]` switches the layout to rounded cards, Fredoka headings, bigger radio options and compact feedback. Both the friendly pastel day theme and the night theme are supported.

- **STARTERS · Pre A1** — 5 versions × 3 parts × 5 questions: *Picture word*, *Yes or no* and *Tick a word*. Sentences are 3–5 words long (for example “This is a cat.”, “I like milk.”) and the choices are single Pre A1 words.
- **MOVERS · A1** — 5 versions × 4 parts × 6 questions: *Read and choose*, *Look and choose*, *Yes or no* and *Finish it*. Sentences stay short and use Pre A1 words plus first-time A1 Movers words such as *acrobat*, *brave*, *clever* and *umbrella*.

Question text, answer options, picture descriptions, short explanations, part titles and instructions were checked against the official Cambridge **Pre A1 Starters Digital and A1 Movers Digital Wordlists** (`722860-dyl-wordlists.pdf`). The five versions are generated deterministically from shared pools with a co-prime step, so every version uses different pictures and answer positions never form a guessing pattern. Answers are rotated across A/B/C per version. `STARTERS_GRAMMAR_NOTES` and `MOVERS_GRAMMAR_NOTES` are deliberately empty so results stay short for young learners.

## Egg shop & farm

`farm.js` adds two screens, reachable from the header (**Egg shop** / **My farm**), a home-page card, the rank panel and the results page. Everything is inline SVG, CSS and Web Audio — no image files, no audio files, no extra requests.

**Ten species, ten paddocks.** The farm page shows one numbered section per animal, with the animals you own wandering around a little grass scene, a rarity chip, a count and the egg that produces it. Empty paddocks show a dashed placeholder and the egg/price that will fill them. A collection tracker counts how many of the ten species you have discovered, and a "Newest arrival" card shows the last hatch. Up to four animals per species are drawn; a `+N` badge covers any extras.

**Four eggs on sale:**

| egg | price | rarity | what hatches |
|---|---|---|---|
| Surprise egg | 500 | Common | one of seven common animals, picked at random |
| Cobra egg | 1,000 | Rare | always a Cobra |
| T-Rex egg | 3,000 | Epic | always a T-Rex |
| Dragon egg | 6,000 | Legendary | always a Dragon |

The seven common animals randomised inside the 500-point egg are **Chicken, Duck, Rabbit, Sheep, Pig, Cow, Goat**. Duplicates are allowed — each one adds another animal to that paddock. Rare species can only come from their own priced egg, so their cost always means something. A purchase opens a tap-to-crack dialog with a wobbling egg, a crack animation, a chime (a longer fanfare for the Dragon), the hatched animal's voice and a "New species!" badge on first discovery. Buttons are disabled with a shortfall note when the balance is too low; nothing is deducted until the purchase succeeds.

**Points are never stored as a spendable number.** `exam-practice-points-v1` stays the lifetime earned total (used for ranks), and `exam-practice-farm-v1` stores only `{ animals: {id: count}, lastHatch, updatedAt }`. Spending is *derived* from the animals owned: `balance = earned - Σ(count × species price)`. This makes the cloud merge safe: `mergeStates()` takes the higher count for every species from both devices, so no animal is ever lost and no spent points can be refunded by an offline device syncing later. Reset progress does not touch points, eggs or animals.

**Syncing:** the farm scope is a `student_progress` row like any other, but `account.js` merges it with `ExamFarm.mergeStates()` instead of `mergeProgress()` (which would destroy the animal-count shape). It is always pulled on sign-in, even on a device that has never bought an egg. After a purchase `ExamAccount.afterLocalSave('exam-practice-farm-v1')` queues the debounced cloud write.

**Animation and animal voices.** Each drawn animal is a real `<button>` positioned absolutely in its paddock. A slow `farm-roam` keyframe moves it around its own patch of field (with a small tilt), while a separate `farm-breathe` animation on the inner wrapper adds an idle bob. Per-animal durations, delays and drift distances come from `roamVars()`, a deterministic hash of species + index, so a cloud-sync re-render never makes the herd jump. `prefers-reduced-motion: reduce` turns every farm animation off.

Tapping an animal plays its own synthesised voice, makes it hop (`farm-speak`) and shows a short speech bubble ("Moooo!", "Hissss!", "ROAR!" …). **Hear the farm** plays one voice per owned species in sequence, hopping each animal as it speaks. The hatch reveal also plays the new animal's voice on top of the existing chime/fanfare. All ten voices are built in `VOICES` from oscillators, pitch slides, vibrato and shaped white noise via the shared `audio()` helper in `app.js` — they therefore respect the header **Sound** toggle and browser autoplay rules. If sound is muted, a small inline hint tells the student to switch it back on, but the hop and speech bubble still give visual feedback. `soundIsOn()` in `app.js` is the only new cross-file hook.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The site is designed for GitHub Pages. Push the contents of this directory to a repository, then enable Pages from **Settings → Pages → Deploy from a branch → main / root**. An empty `.nojekyll` file is included so GitHub serves the raw assets.

Local CSS and JavaScript files are loaded with a `?v=16` query string so browsers fetch fresh copies after a new level is added. Bump that number in `index.html` whenever you change a script or stylesheet and want returning students to see it immediately.

**Cloud sign-in and domains:** student sign-in uses the WorkBuddy cloud service for this app (application `Exam Practice`, environment endpoint `https://cambridge-exam-practice.app.workbuddy.host`). The cloud data plane only accepts requests from that exact origin, so sign-in works on the WorkBuddy-published link (open it with its `sharecode`), not on the GitHub Pages copy. On any other origin `account.js` hides the sign-in form and shows a short notice linking to the official site; the rest of the site is unaffected. Publish with the app's own `applicationId` so the reserved domain (and therefore the cloud origin) stays the same.

**Share links:** the WorkBuddy link must include `?sharecode=AMC7R42PD4`; opening the bare domain shows WorkBuddy's "链接不完整" page. Once a browser has opened the full link it receives a session cookie and the bare domain works too, but copied links are often truncated, so share `https://dannyenglish.github.io/fce-practice/go.html` instead. That page lives on GitHub Pages, has no query string to lose, and forwards to the complete WorkBuddy link.

## Student accounts

`account.js` adds an optional account layer; `app.js` calls into it through `window.ExamAccount` at a few points:

- `renderHome()` shows `accountBannerHtml()` when signed in, so the current sync state is visible above the rank panel.
- `submitExercise()` calls `ExamAccount.afterLocalSave(scopeKey)` after writing local progress, which queues a debounced write of that scope and the points total to the cloud.
- The **Reset progress** button calls `ExamAccount.afterReset(scopeKey)`, which deletes only that level/version row from the cloud; points are kept.
- The results hero says "saved to your account" instead of "on this device" when signed in.

**Account dialog:** a themed account sheet with a gradient cover and avatar, three benefit chips (Any device · Points & rank · No codes later) and inline info / error / success messages. It adapts to day and night mode, animates in with a fade and lift (disabled under `prefers-reduced-motion`). There are three views:

- **Sign in** — a primary one-tap button, then a **Password / Email code** tab pair for the optional email path.
- **Account** — initials, a live sync-status dot, and **Edit profile / Sync now / Sign out**.
- **Profile** — a display-name field and a password section (see below).

When a code is sent to a brand-new account, the sheet drops its marketing chrome and becomes a compact "Almost there!" step (smaller cover, only the code / name / password fields) so everything fits a 390px phone without scrolling. All dialog states fit at 390px and 1200px in both themes.

**Bilingual sheet:** the account dialog has an **EN / 中文** switch in its top-left corner for Chinese parents. The choice is remembered per browser in `exam-practice-lang-v1`; if there is no saved choice it follows `navigator.language`, so a Chinese-language phone opens in Chinese automatically. It covers every label, button, hint and status/error message in the sign-in, account and profile views. Only the displayed text changes — field IDs, form values, storage keys and cloud fields are identical in both languages, so switching language mid-flow never loses typed data or sync state.

**Sign-in methods:** all optional; only the password path needs no code.

- `Continue with WorkBuddy` — OAuth through the platform relay, returning to the site root and preserving query parameters such as `sharecode`. At startup `restoreAuth()` dispatches a WorkBuddy callback to `handleWorkBuddyCallback()`, removes `code`/`state`/`provider` from the URL, then restores the session with `getSession()`.
- **Email code** (first visit) — `sendOtp({ email })` returns `verificationId` and `isExistingUser`, held in `pendingOtp`; `verifyOtp({ email, verificationId, isExistingUser, token })` signs the student in. A new code is only sent from the **Send code** button (or Enter in the email field), never from the submit handler. For a **new** account, two extra fields appear: a display name and a password. Passing `password` to `verifyOtp` makes the SDK create the account *with* that password, so a brand-new student never needs another code. Enter in the code field signs in.
- **Password** (returning students) — `signInWithPassword({ email, password })`. The address is prefilled from the last successful sign-in on that device (with a **Change** link), so a student normally only types their password. A wrong password gets a friendly hint to switch to Email code instead of an "session expired" message.

**Profile page:** reached with **Edit profile** when signed in. The display name is saved to the `exam-practice-profile-v1` scope (locally and in the cloud) and immediately updates the header label and avatar initials. The password section uses `resetPasswordForEmail(email)` → `{ updateUser({ nonce, password }) }`: one email code authorises setting or resetting the password, after which the student signs in with the password. This also covers accounts created before password sign-in existed and students who forgot their password. Passwords require at least 6 characters and are never stored in this app — only in the cloud auth provider. The email address is kept in `localStorage` solely to prefill the sign-in form on that device; signing out keeps the address but clears the name so a shared device cannot show the previous student's name.

**Why a username alone still isn't the login ID:** the cloud auth provider has no username registration. `signUp` requires a `verificationToken` from an email/SMS OTP (the SDK explicitly rejects "username+password-only signup"), and `signInWithPassword` accepts only `email` or `phone`. The **email address remains the login ID**, but a student who sets a password never needs a code from that address again; the display name is only for showing in the app. A local-only account would be a mock identity that cannot satisfy the `owner_id = auth.uid()` row-level security policy, so it is deliberately not implemented.

**Data model:** one table, `student_progress`, in the app's cloud database:

| column | type | notes |
|---|---|---|
| `id` | bigint identity | primary key |
| `owner_id` | text | `NOT NULL DEFAULT auth.uid()` — set by the database, never sent by the app |
| `scope_key` | text | the same key used in `localStorage` (for example `starters-practice-progress-v1:test1`, `movers-practice-progress-v1:test1`, `flyers-practice-progress-v1:test1`, `exam-practice-points-v1`, `exam-practice-farm-v1`, or `exam-practice-profile-v1`) |
| `payload` | jsonb | the progress object for that scope, `{ "points": n }`, `{ animals, lastHatch, updatedAt }` for the farm, or `{ name, email, updatedAt }` for the profile |
| `updated_at` | timestamptz | last write |

Row-level security is enabled with owner-only policies (`owner_id = auth.uid()`) for select, insert, update and delete, plus table grants to `authenticated` and `anon`; anonymous callers get no rows. The app performs an auth gate (`cloud.auth.getSession()`) before reading or writing, writes run one at a time, and an update that matches no own row falls back to an insert (retrying the update once on a unique-key race with another device).

**Sync and merge:** signing in (or pressing **Sync now**) reads all of the student's rows. Each progress scope is merged part-by-part: higher `best`, higher `attempts`, `perfectBonus` kept if either device earned it, and the latest `lastDate`; points take the higher of local and cloud. The profile scope is **not** merged as a progress object — it is a last-write-wins document using its `updatedAt` timestamp, so a name saved on one device wins over an older copy on another. The farm scope is special too: `mergeFarmStates()` keeps the higher count of every animal from both devices (and the newest `lastHatch`), never running it through the per-part merge. Because spending is derived from those counts, a merge cannot refund points. The merged result is written back to both `localStorage` and the cloud, so no device's work is lost. Signing out keeps the local copy on that device.

## Editing the questions

**FCE:** version 1 lives in `data.js` as `FCE_PARTS_V1`. Versions 2–3 are in `tests-extra.js` and versions 4–5 in `tests-more.js`; each version is registered in the `TESTS` object and built with the `P(partNumber, content)` helper, which adds the shared metadata.

**PET:** version 1 lives in `pet-data.js` as `PET_PARTS_V1`. Versions 2–3 are in `pet-extra.js` and versions 4–5 in `pet-more.js`; versions are registered in `PET_TESTS`.

**KEY:** version 1 lives in `key-data.js` as `KEY_PARTS_V1`. Versions 2–3 are in `key-extra.js` and versions 4–5 in `key-more.js`; versions are registered in `KEY_TESTS`.

**FLYERS:** version 1 lives in `flyers-data.js` as `FLYERS_PARTS_V1`. Versions 2–3 are in `flyers-extra.js` and versions 4–5 in `flyers-more.js`; versions are registered in `FLYERS_TESTS`. The six parts mirror the official Reading and Writing tasks: Parts 1 and 3 are `gap-wordbank` parts with a `wordBank` (fifteen words for ten definitions; seven words for six text gaps), Part 2 uses `gapped-text` with eight possible lines, Part 4 is a ten-gap `gap-mc`, Part 5 is a `gap-open` with a `passage` and sentence gaps, and Part 6 is a five-gap `gap-open` diary.

**STARTERS / MOVERS:** `kid-pictures.js` holds the inline SVG drawing registry (`KID_PICTURES`) and `kidPictureSvg(id, label)`. `young-learners-data.js` holds the question pools, the deterministic `kidsPick()` / `kidsNumbered()` generators and the four part configs. A question is made with `kidsQuestion(picture, alt, text, options, answerIndex, explanation)`; `kidsNumbered()` rotates the options per version so the right answer is not always A. To add an illustration, add a drawing to `RAW` in `kid-pictures.js`; any new word in a question must be checked against the official wordlist.

Level metadata and storage keys are defined in `app.js` under `LEVELS`. Each part has:

- `id`, `number`, `title`, `skill`, `description`, `instructions`, `recommendedMinutes`
- `type` — one of `gap-mc`, `gap-open`, `gap-word`, `gap-wordbank`, `gapped-text`, `matching`, `reading-mc`
- either `segments` + `gaps` (gap-based parts) or `texts`/`passage` + `questions`
- a `questionsTitle` heading; young learner questions also carry `picture`, `alt` and a short `text` with `____` for the gap
- optional `wordBank` (chips shown above the gaps), `passage` (story shown above sentence gaps) and `segmentsTitle` / `passageTitle` for the panel headings

`gap-wordbank` parts render their `wordBank` as draggable chips and each gap as a drop line backed by a hidden input, so `collectAnswers()` and `grade()` work exactly as for typed gaps. The interaction lives in the "Word bank" section of `app.js` (`refreshBankState`, `placeBankWord`, `selectBankWord`, `clearBankSlot`, plus drag/pointer event handlers).

Each gap or question carries an `answer` and an `explanation`. For `gap-open` and `gap-word`, `alternatives` lists other acceptable answers.

`GRAMMAR_NOTES`, `PET_GRAMMAR_NOTES`, `KEY_GRAMMAR_NOTES` and `FLYERS_GRAMMAR_NOTES` hold the B2, B1 and A2 hints. Each note has a `title`, `body` and `questions` array listing the question numbers it helps with; notes matching missed questions are shown first and flagged. Flyers uses a friendlier “Language focus” heading for younger learners. `STARTERS_GRAMMAR_NOTES` and `MOVERS_GRAMMAR_NOTES` are empty on purpose so young learners see only the picture, the words and a short explanation.

Progress is stored under `<level>-practice-progress-v1:<testId>` (for example `key-practice-progress-v1:test3`), so each version and level keeps its own scores. Each part record also has `perfectBonus`, which stops the 25-point perfect-part bonus being awarded twice. The **Reset** button clears only the currently selected version; it does not remove earned points. The sound preference is stored separately under `exam-practice-sound-v1`, the theme under `exam-practice-theme-v1` (`light` or `night`, default `light` — only an explicit saved `night` overrides it), the lifetime points total under `exam-practice-points-v1`, and the student profile (`name`, `email`, `updatedAt`) under `exam-practice-profile-v1`; the farm inventory (`animals`, `lastHatch`, `updatedAt`) under `exam-practice-farm-v1`; all five are shared by every level. The browser `theme-color` meta follows the active theme. Point constants and the rank ladder live in the "Points" section of `app.js` (`POINTS_PER_CORRECT`, `PERFECT_BONUS`, `RANKS`).

Flyers Part 7 (a story from three pictures) and Speaking, A2 Key Writing (Parts 6–7) and PET Writing need human marking or audio, so only the auto-markable reading parts are included.

## Note

This is independent practice material and is not affiliated with Cambridge Assessment English.
