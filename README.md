# FCE Practice

A free, static practice site for the **Cambridge B2 First (FCE)** and **B1 Preliminary (PET)** exams.

## Features

- An exam-level switch on the home screen: **FCE · B2 First** or **PET · B1 Preliminary**.
- Five complete versions of each level (455 questions in total). FCE covers all eight parts of Reading & Use of English. PET covers all six parts of the Reading paper: notices/messages, multiple matching, longer-text multiple choice, gapped text, multiple-choice cloze and open cloze.
- Progress is tracked separately for each level and each version.
- Instant marking with a short explanation for every answer.
- A quick review at the end of each exercise: every answer and explanation on the results page, plus an optional full walkthrough in context.
- A Grammar focus section that highlights the language points behind the questions the student missed, so they can fix the underlying issue rather than just note the answer.
- Count-up timer with a suggested time per part (turns red when you go over).
- Best scores, attempt counts and an overall average saved in the browser with `localStorage`.
- Playful "magic exam world" theme: starry deep-space background, floating owl mascot, colour-coded stages and glowing accents. Fully responsive, with reduced-motion support.
- No build step, no dependencies, no server: plain HTML, CSS and JavaScript.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The site is designed for GitHub Pages. Push the contents of this directory to a repository, then enable Pages from **Settings → Pages → Deploy from a branch → main / root**. An empty `.nojekyll` file is included so GitHub serves the raw assets.

## Editing the questions

**FCE:** version 1 lives in `data.js` as `FCE_PARTS_V1`. Versions 2–3 are in `tests-extra.js` and versions 4–5 in `tests-more.js`; each version is registered in the `TESTS` object and built with the `P(partNumber, content)` helper, which adds the shared metadata.

**PET:** version 1 lives in `pet-data.js` as `PET_PARTS_V1`. Versions 2–3 are in `pet-extra.js` and versions 4–5 in `pet-more.js`; versions are registered in `PET_TESTS` and built with `PP(partNumber, content)`. Level metadata and storage keys are defined in `app.js` under `LEVELS`. Each part has:

- `id`, `number`, `title`, `skill`, `description`, `instructions`, `recommendedMinutes`
- `type` — one of `gap-mc`, `gap-open`, `gap-word`, `gapped-text`, `matching`, `reading-mc`
- either `segments` + `gaps` (gap-based parts) or `texts`/`passage` + `questions`

Each gap or question carries an `answer` and an `explanation`. For `gap-open` and `gap-word`, `alternatives` lists other acceptable answers.

`GRAMMAR_NOTES` holds the FCE grammar hints; `PET_GRAMMAR_NOTES` holds the B1-level PET hints. Each note has a `title`, `body` and `questions` array listing the question numbers it helps with; notes matching missed questions are shown first and flagged.

Progress is stored under `fce-practice-progress-v1:<testId>` for FCE and `pet-practice-progress-v1:<testId>` for PET, so each version and level keeps its own scores. The **Reset** button clears only the currently selected version.

## Note

This is independent practice material and is not affiliated with Cambridge Assessment English.
