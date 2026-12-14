# FCE Practice

A free, static practice site for the **Cambridge B2 First (FCE) Reading and Use of English** paper.

## Features

- Five complete versions of the paper (295 questions in total), selectable on the home screen. Each has all eight parts: multiple-choice cloze, open cloze, word formation, multiple-choice vocabulary, two multiple-matching tasks, gapped text and multiple-choice comprehension.
- Progress is tracked separately for each version.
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

Version 1 lives in `data.js` as `FCE_PARTS_V1`. Versions 2–3 are in `tests-extra.js` and versions 4–5 in `tests-more.js`; each version is registered in the `TESTS` object and built with the `P(partNumber, content)` helper, which adds the shared metadata. Each part has:

- `id`, `number`, `title`, `skill`, `description`, `instructions`, `recommendedMinutes`
- `type` — one of `gap-mc`, `gap-open`, `gap-word`, `gapped-text`, `matching`, `reading-mc`
- either `segments` + `gaps` (gap-based parts) or `texts`/`passage` + `questions`

Each gap or question carries an `answer` and an `explanation`. For `gap-open` and `gap-word`, `alternatives` lists other acceptable answers.

`GRAMMAR_NOTES` in the same file holds the part-by-part grammar hints shown after an exercise. Each note has a `title`, `body` and `questions` array listing the question numbers it helps with; notes matching missed questions are shown first and flagged.

Progress is stored under `fce-practice-progress-v1:<testId>` in `localStorage`, so each version keeps its own scores. The **Reset** button clears only the currently selected version.

## Note

This is independent practice material and is not affiliated with Cambridge Assessment English.
