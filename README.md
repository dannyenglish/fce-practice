# FCE Practice

A free, static practice site for the **Cambridge B2 First (FCE) Reading and Use of English** paper.

## Features

- One full exercise for each of the eight parts: multiple-choice cloze, open cloze, word formation, multiple-choice vocabulary, two multiple-matching tasks, gapped text and multiple-choice comprehension.
- Instant marking with a short explanation for every answer.
- A quick review at the end of each exercise: every answer and explanation on the results page, plus an optional full walkthrough in context.
- Count-up timer with a suggested time per part (turns red when you go over).
- Best scores, attempt counts and an overall average saved in the browser with `localStorage`.
- No build step, no dependencies, no server: plain HTML, CSS and JavaScript.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The site is designed for GitHub Pages. Push the contents of this directory to a repository, then enable Pages from **Settings → Pages → Deploy from a branch → main / root**. An empty `.nojekyll` file is included so GitHub serves the raw assets.

## Editing the questions

All exercises live in `data.js` as a single `FCE_PARTS` array. Each part has:

- `id`, `number`, `title`, `skill`, `description`, `instructions`, `recommendedMinutes`
- `type` — one of `gap-mc`, `gap-open`, `gap-word`, `gapped-text`, `matching`, `reading-mc`
- either `segments` + `gaps` (gap-based parts) or `texts`/`passage` + `questions`

Each gap or question carries an `answer` and an `explanation`. For `gap-open` and `gap-word`, `alternatives` lists other acceptable answers.

Progress is stored under the key `fce-practice-progress-v1` in `localStorage`; the **Reset progress** button clears it.

## Note

This is independent practice material and is not affiliated with Cambridge Assessment English.
