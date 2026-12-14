# Cambridge Exam Practice

A free, static practice site for **A2 Flyers (FLYERS)**, **A2 Key (KEY)**, **B1 Preliminary (PET)** and **B2 First (FCE)**.

## Features

- An exam-level switch on the home screen: **FLYERS · A2 Flyers**, **KEY · A2 Key**, **PET · B1 Preliminary** or **FCE · B2 First**. The header and intro change with the selected level.
- Five complete versions of each level (820 questions in total). FCE covers all eight parts of Reading & Use of English; PET covers six reading parts; KEY covers the five auto-markable reading parts of A2 Key; FLYERS follows the real A2 Flyers Reading and Writing task types in its six auto-markable parts: word-to-definition matching (10), dialogue completion (5), word-box gaps (6), a three-option cloze (10), story sentence completion (7) and a diary with one-word gaps (5).
- Flyers word-bank parts need no typing: drag a word chip onto a line, or tap a word and then tap the line. Native drag-and-drop works with a mouse and pointer dragging works on touch screens; chips and lines are also keyboard-accessible. A word can only be used once — placing it again moves it — and the × on a line removes it. Used words are dimmed, selected words are highlighted, and the help text updates as students work.
- A calm, non-punitive points system: 10 points for every correct answer that beats your best score on a part, plus 25 once for a perfect part. Wrong answers never cost points and replaying a part at the same score cannot farm points. The lifetime total (stored globally under `exam-practice-points-v1`), a gentle rank ladder from "First steps" to "Grand wizard" and progress to the next rank are shown in the header, on the home screen and on the results page, alongside the points earned in that attempt.
- Progress is tracked separately for each level and each version.
- Instant marking with a short explanation for every answer.
- A quick review at the end of each exercise: every answer and explanation on the results page, plus an optional full walkthrough in context.
- A Grammar focus section that highlights the language points behind the questions the student missed, so they can fix the underlying issue rather than just note the answer.
- Count-up timer with a suggested time per part (turns red when you go over).
- Soft sound effects for button presses, answer selection and marked answers (a high tone for correct answers, a low tone for wrong ones, plus a chime for a perfect score). Sounds are generated with Web Audio, so there are no audio files to load. The speaker button in the header mutes them and remembers the choice.
- Best scores, attempt counts and an overall average saved in the browser with `localStorage`.
- Two themes: the original "magic exam world" night mode (starry deep-space background, glowing accents) and a calm day mode using warm off-white, pale sage and muted sky blue with dark charcoal text. The toggle is in the header and its choice is remembered; day mode is the default for new visitors. Both themes are responsive and support reduced motion. Day-mode text and feedback colours were checked against WCAG AA contrast (body text 7:1 or better).
- No build step, no dependencies, no server: plain HTML, CSS and JavaScript.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The site is designed for GitHub Pages. Push the contents of this directory to a repository, then enable Pages from **Settings → Pages → Deploy from a branch → main / root**. An empty `.nojekyll` file is included so GitHub serves the raw assets.

Local CSS and JavaScript files are loaded with a `?v=6` query string so browsers fetch fresh copies after a new level is added. Bump that number in `index.html` whenever you change a script or stylesheet and want returning students to see it immediately.

## Editing the questions

**FCE:** version 1 lives in `data.js` as `FCE_PARTS_V1`. Versions 2–3 are in `tests-extra.js` and versions 4–5 in `tests-more.js`; each version is registered in the `TESTS` object and built with the `P(partNumber, content)` helper, which adds the shared metadata.

**PET:** version 1 lives in `pet-data.js` as `PET_PARTS_V1`. Versions 2–3 are in `pet-extra.js` and versions 4–5 in `pet-more.js`; versions are registered in `PET_TESTS`.

**KEY:** version 1 lives in `key-data.js` as `KEY_PARTS_V1`. Versions 2–3 are in `key-extra.js` and versions 4–5 in `key-more.js`; versions are registered in `KEY_TESTS`.

**FLYERS:** version 1 lives in `flyers-data.js` as `FLYERS_PARTS_V1`. Versions 2–3 are in `flyers-extra.js` and versions 4–5 in `flyers-more.js`; versions are registered in `FLYERS_TESTS`. The six parts mirror the official Reading and Writing tasks: Parts 1 and 3 are `gap-wordbank` parts with a `wordBank` (fifteen words for ten definitions; seven words for six text gaps), Part 2 uses `gapped-text` with eight possible lines, Part 4 is a ten-gap `gap-mc`, Part 5 is a `gap-open` with a `passage` and sentence gaps, and Part 6 is a five-gap `gap-open` diary.

Level metadata and storage keys are defined in `app.js` under `LEVELS`. Each part has:

- `id`, `number`, `title`, `skill`, `description`, `instructions`, `recommendedMinutes`
- `type` — one of `gap-mc`, `gap-open`, `gap-word`, `gap-wordbank`, `gapped-text`, `matching`, `reading-mc`
- either `segments` + `gaps` (gap-based parts) or `texts`/`passage` + `questions`
- optional `wordBank` (chips shown above the gaps), `passage` (story shown above sentence gaps) and `segmentsTitle` / `passageTitle` for the panel headings

`gap-wordbank` parts render their `wordBank` as draggable chips and each gap as a drop line backed by a hidden input, so `collectAnswers()` and `grade()` work exactly as for typed gaps. The interaction lives in the "Word bank" section of `app.js` (`refreshBankState`, `placeBankWord`, `selectBankWord`, `clearBankSlot`, plus drag/pointer event handlers).

Each gap or question carries an `answer` and an `explanation`. For `gap-open` and `gap-word`, `alternatives` lists other acceptable answers.

`GRAMMAR_NOTES`, `PET_GRAMMAR_NOTES`, `KEY_GRAMMAR_NOTES` and `FLYERS_GRAMMAR_NOTES` hold the B2, B1 and A2 hints. Each note has a `title`, `body` and `questions` array listing the question numbers it helps with; notes matching missed questions are shown first and flagged. Flyers uses a friendlier “Language focus” heading for younger learners.

Progress is stored under `<level>-practice-progress-v1:<testId>` (for example `key-practice-progress-v1:test3`), so each version and level keeps its own scores. Each part record also has `perfectBonus`, which stops the 25-point perfect-part bonus being awarded twice. The **Reset** button clears only the currently selected version; it does not remove earned points. The sound preference is stored separately under `exam-practice-sound-v1`, the theme under `exam-practice-theme-v1` (`light` or `night`, default `light` — only an explicit saved `night` overrides it), and the lifetime points total under `exam-practice-points-v1`; all three are shared by every level. The browser `theme-color` meta follows the active theme. Point constants and the rank ladder live in the "Points" section of `app.js` (`POINTS_PER_CORRECT`, `PERFECT_BONUS`, `RANKS`).

Flyers Part 7 (a story from three pictures) and Speaking, A2 Key Writing (Parts 6–7) and PET Writing need human marking or audio, so only the auto-markable reading parts are included.

## Note

This is independent practice material and is not affiliated with Cambridge Assessment English.
