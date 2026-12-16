/* FCE Practice — app logic (no framework, no build step). */

const app = document.getElementById('app');
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

/* Each level keeps its own test papers, grammar notes and progress key. */
const LEVELS = {
  starters: {
    id: 'starters',
    label: 'STARTERS · Pre A1',
    brand: 'STA',
    brandTitle: 'STARTERS Practice',
    brandSub: 'Reading · Pre A1 Starters',
    eyebrow: 'Pre A1 Starters · picture practice',
    kidLevel: 'starters',
    title: 'Look, read <em>&amp; tick</em>',
    intro: 'Look at pictures. Read short words. Tick the right answer.',
    tests: STARTERS_TESTS,
    notes: () => STARTERS_GRAMMAR_NOTES,
    storageKey: (testId) => `${STARTERS_STORAGE_KEY}:${testId}`
  },
  movers: {
    id: 'movers',
    label: 'MOVERS · A1',
    brand: 'MOV',
    brandTitle: 'MOVERS Practice',
    brandSub: 'Reading · A1 Movers',
    eyebrow: 'A1 Movers · picture practice',
    kidLevel: 'movers',
    title: 'Look, read <em>&amp; choose</em>',
    intro: 'Look at pictures. Read short sentences. Tick one word.',
    tests: MOVERS_TESTS,
    notes: () => MOVERS_GRAMMAR_NOTES,
    storageKey: (testId) => `${MOVERS_STORAGE_KEY}:${testId}`
  },
  fce: {
    id: 'fce',
    label: 'FCE · B2 First',
    brand: 'FCE',
    brandTitle: 'FCE Practice',
    brandSub: 'Reading &amp; Use of English · B2 First',
    eyebrow: 'Cambridge B2 First · exam practice',
    title: 'Reading &amp; <em>Use of English</em>',
    intro: 'Work through all eight parts of the B2 First paper. Five different test versions are available, each with its own questions. Get instant feedback, practise against the clock, and track your best scores as you go.',
    tests: TESTS,
    notes: () => GRAMMAR_NOTES,
    storageKey: (testId) => `${FCE_STORAGE_KEY}:${testId}`
  },
  pet: {
    id: 'pet',
    label: 'PET · B1 Preliminary',
    brand: 'PET',
    brandTitle: 'PET Practice',
    brandSub: 'Reading · B1 Preliminary',
    eyebrow: 'Cambridge B1 Preliminary · exam practice',
    title: 'Reading <em>practice</em>',
    intro: 'Work through all six parts of the B1 Preliminary Reading paper. Five different test versions are available, each with its own questions. Get instant feedback, practise against the clock, and track your best scores as you go.',
    tests: PET_TESTS,
    notes: () => PET_GRAMMAR_NOTES,
    storageKey: (testId) => `${PET_STORAGE_KEY}:${testId}`
  },
  key: {
    id: 'key',
    label: 'KEY · A2 Key',
    brand: 'KEY',
    brandTitle: 'KEY Practice',
    brandSub: 'Reading · A2 Key',
    eyebrow: 'Cambridge A2 Key · exam practice',
    title: 'Reading <em>practice</em>',
    intro: 'Work through all five reading parts of the A2 Key paper. Five different test versions are available, each with its own questions. Get instant feedback, practise against the clock, and track your best scores as you go.',
    tests: KEY_TESTS,
    notes: () => KEY_GRAMMAR_NOTES,
    storageKey: (testId) => `${KEY_STORAGE_KEY}:${testId}`
  },
  flyers: {
    id: 'flyers',
    label: 'FLYERS · A2 Flyers',
    brand: 'FLY',
    brandTitle: 'FLYERS Practice',
    brandSub: 'Reading &amp; Writing · A2 Flyers',
    eyebrow: 'Cambridge A2 Flyers · exam practice',
    title: 'Reading &amp; <em>Writing practice</em>',
    intro: 'Practise the six auto-markable parts of the A2 Flyers Reading and Writing paper: word meanings, dialogue completion, word-box gaps, a three-option cloze, story sentences and a diary. Five different test versions are available, each with its own questions. Get instant feedback, practise against the clock, and track your best scores as you go. The picture-story writing task needs a teacher to mark, so it is not included here.',
    tests: FLYERS_TESTS,
    notes: () => FLYERS_GRAMMAR_NOTES,
    focusTitle: 'Language focus — hints to fix your answers',
    storageKey: (testId) => `${FLYERS_STORAGE_KEY}:${testId}`
  }
};

let currentLevelId = 'fce';
let currentTestId = 'test1';
let FCE_PARTS = TESTS[currentTestId];

function currentLevel() { return LEVELS[currentLevelId]; }
function activeTests() { return currentLevel().tests; }

let currentPart = null;
let timerId = null;
let startTime = 0;
let lastElapsed = 0;
let lastAnswers = null;
let lastResult = null;
/* Which screen is visible: home | exercise | results | shop | farm. */
let currentView = 'home';

/* ---------- Utilities ---------- */

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function normalize(value) {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
}

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(currentLevel().storageKey(currentTestId)) || '{}');
  } catch (error) {
    return {};
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(currentLevel().storageKey(currentTestId), JSON.stringify(progress));
  } catch (error) {
    /* Private browsing can block storage; the site still works without it. */
  }
}

function questionCount(part) {
  return part.gaps ? Object.keys(part.gaps).length : part.questions.length;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/* ---------- Theme ---------- */

const THEME_KEY = 'exam-practice-theme-v1';

function loadTheme() {
  /* Day mode is the default; only an explicit saved night choice overrides it. */
  try { return localStorage.getItem(THEME_KEY) === 'night' ? 'night' : 'light'; }
  catch (error) { return 'light'; }
}

let currentTheme = loadTheme();

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  const isLight = currentTheme === 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isLight ? '#F5F5F0' : '#080b28');
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  button.classList.toggle('day', isLight);
  button.setAttribute('aria-pressed', String(isLight));
  button.setAttribute('aria-label', isLight ? 'Switch to night mode' : 'Switch to day mode');
  button.title = isLight ? 'Day mode — click for night mode' : 'Night mode — click for day mode';
}

/* ---------- Sound ---------- */

const SOUND_KEY = 'exam-practice-sound-v1';

function loadSoundSetting() {
  try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch (error) { return true; }
}

let soundEnabled = loadSoundSetting();
let audioContext = null;

function audio() {
  if (!soundEnabled) return null;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    if (!audioContext) audioContext = new Context();
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  } catch (error) {
    return null;
  }
}

/* A short, soft tone. Sounds are generated, so there are no audio files to load. */
function tone(frequency, delay, duration, options = {}) {
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const volume = ctx.createGain();
  oscillator.type = options.type || 'sine';
  oscillator.frequency.setValueAtTime(frequency, start);
  if (options.endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(options.endFrequency, start + duration);
  }
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(options.gain || 0.04, start + 0.012);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(volume);
  volume.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function playClick() {
  tone(540, 0, 0.055, { type: 'triangle', endFrequency: 680, gain: 0.028 });
}

function playTick() {
  tone(760, 0, 0.035, { type: 'sine', gain: 0.018 });
}

function playPlace() {
  tone(620, 0, 0.06, { type: 'sine', endFrequency: 820, gain: 0.024 });
}

function playChime() {
  [523, 659, 784].forEach((frequency, index) => {
    tone(frequency, index * 0.085, 0.18, { type: 'sine', gain: 0.045 });
  });
}

function playResultSound(result) {
  if (!result || !result.details.length) return;
  const details = result.details.slice(0, 12);
  details.forEach((detail, index) => {
    const delay = index * 0.065;
    if (detail.correct) {
      tone(523 + (index % 4) * 110, delay, 0.1, { type: 'sine', gain: 0.032 });
    } else {
      tone(210, delay, 0.11, { type: 'triangle', endFrequency: 165, gain: 0.04 });
    }
  });
  if (result.correct === result.total) playChime();
}

/* Used by the farm so animal voices stay silent when sounds are muted. */
function soundIsOn() { return soundEnabled; }

function updateSoundButton() {
  const button = document.getElementById('sound-toggle');
  if (!button) return;
  button.classList.toggle('muted', !soundEnabled);
  button.setAttribute('aria-pressed', String(!soundEnabled));
  button.setAttribute('aria-label', soundEnabled ? 'Mute sounds' : 'Turn sounds on');
  button.title = soundEnabled ? 'Sound on — click to mute' : 'Sound off — click to enable';
}

/* ---------- Points ---------- */

const POINTS_KEY = 'exam-practice-points-v1';
const POINTS_PER_CORRECT = 10;
const PERFECT_BONUS = 25;

const RANKS = [
  { min: 0, title: 'First steps' },
  { min: 200, title: 'Explorer' },
  { min: 600, title: 'Adventurer' },
  { min: 1200, title: 'Scholar' },
  { min: 2200, title: 'Star wizard' },
  { min: 4000, title: 'Grand wizard' }
];

function getPoints() {
  try { return Math.max(0, Number(localStorage.getItem(POINTS_KEY)) || 0); }
  catch (error) { return 0; }
}

function addPoints(amount) {
  const total = getPoints() + Math.max(0, amount);
  try { localStorage.setItem(POINTS_KEY, String(total)); } catch (error) { /* storage may be blocked */ }
  updatePointsChip();
  return total;
}

function rankFor(points) {
  let index = 0;
  for (let i = 0; i < RANKS.length; i += 1) if (points >= RANKS[i].min) index = i;
  const rank = RANKS[index];
  const next = RANKS[index + 1] || null;
  const progress = next ? Math.min(100, ((points - rank.min) / (next.min - rank.min)) * 100) : 100;
  return { rank, next, progress, needed: next ? next.min - points : 0 };
}

/* getPoints() is the lifetime total earned (it never goes down and drives ranks).
   The spendable balance is that total minus the eggs bought on the farm. */
function getBalance() {
  return window.ExamFarm ? window.ExamFarm.getBalance() : getPoints();
}

function updatePointsChip() {
  const balance = getBalance();
  const earned = getPoints();
  const value = document.getElementById('points-value');
  if (value) value.textContent = balance.toLocaleString();
  const chip = document.getElementById('points-chip');
  if (chip) {
    const label = `${balance.toLocaleString()} points to spend · ${earned.toLocaleString()} earned · ${rankFor(earned).rank.title}`;
    chip.title = label;
    chip.setAttribute('aria-label', label);
  }
}

function rankPanelHtml() {
  const points = getPoints();
  const balance = getBalance();
  const { rank, next, progress, needed } = rankFor(points);
  return `<section class="rank-panel" aria-label="Your points and rank">
    <div class="rank-top">
      <span class="points-star" aria-hidden="true">★</span>
      <div class="rank-total"><strong>${points.toLocaleString()}</strong><span>points earned</span></div>
      <span class="rank-badge">${esc(rank.title)}</span>
    </div>
    <div class="rank-track" role="progressbar" aria-valuenow="${Math.round(progress)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to next rank"><div class="rank-fill" style="width: ${progress}%"></div></div>
    <p class="rank-note">${next ? `${needed.toLocaleString()} more points to reach ${esc(next.title)}` : 'You have reached the highest rank — brilliant work!'}</p>
    <p class="rank-balance"><span class="points-star" aria-hidden="true">★</span> ${balance.toLocaleString()} points available to spend on eggs <button type="button" data-open-shop class="rank-shop-link">Egg shop →</button></p>
    <p class="rank-rules">Earn ${POINTS_PER_CORRECT} points for each correct answer that beats your best on a part, plus ${PERFECT_BONUS} for a perfect part. Your earned total never goes down; buying eggs uses your available balance.</p>
  </section>`;
}

function accountBannerHtml() {
  const account = window.ExamAccount;
  if (!account || !account.isSignedIn()) return '';
  const state = account.statusState();
  return `<section class="account-banner ${esc(state)}" aria-label="Account sync status">
    <span class="account-banner-icon" aria-hidden="true">☁</span>
    <span>${esc(account.statusText())}</span>
    <button type="button" data-account-open>Account</button>
  </section>`;
}

function findPart(id) {
  return FCE_PARTS.find((part) => part.id === id);
}

/* ---------- Grading ---------- */

function isKidLevel() {
  return Boolean(currentLevel() && currentLevel().kidLevel);
}

function expectedText(part, key) {
  if (part.gaps) {
    const gap = part.gaps[key];
    if (part.type === 'gap-mc') {
      return `${gap.answer}. ${gap.options[LETTERS.indexOf(gap.answer)]}`;
    }
    if (part.type === 'gapped-text') {
      const sentence = part.sentences.find((item) => item.label === gap.answer);
      return `${gap.answer}. ${sentence ? sentence.text : ''}`;
    }
    return gap.answer;
  }
  const question = part.questions.find((item) => String(item.id) === String(key));
  if (question.options) {
    const option = question.options[LETTERS.indexOf(question.answer)];
    return isKidLevel() ? option : `${question.answer}. ${option}`;
  }
  return question.answer;
}

function isCorrect(part, key, value) {
  const given = normalize(value);
  if (!given) return false;

  if (part.gaps) {
    const gap = part.gaps[key];
    if (part.type === 'gap-mc' || part.type === 'gapped-text') {
      return value === gap.answer;
    }
    const accepted = [gap.answer].concat(gap.alternatives || []);
    return accepted.some((item) => normalize(item) === given);
  }

  const question = part.questions.find((item) => String(item.id) === String(key));
  return value === question.answer;
}

function grade(part, answers) {
  const details = [];
  let correct = 0;

  if (part.gaps) {
    Object.keys(part.gaps).forEach((number) => {
      const gap = part.gaps[number];
      const given = answers[`g${number}`] || '';
      const ok = isCorrect(part, number, given);
      if (ok) correct += 1;
      details.push({
        label: `Question ${number}`,
        correct: ok,
        given,
        expected: expectedText(part, number),
        explanation: gap.explanation
      });
    });
  } else {
    part.questions.forEach((question) => {
      const given = answers[`q${question.id}`] || '';
      const ok = isCorrect(part, question.id, given);
      if (ok) correct += 1;
      details.push({
        label: `Question ${question.id}`,
        correct: ok,
        given,
        expected: expectedText(part, question.id),
        explanation: question.explanation
      });
    });
  }

  return { correct, total: details.length, details };
}

function feedbackHtml(detail) {
  if (isKidLevel()) {
    return `<div class="feedback ${detail.correct ? 'good' : 'bad'}">
      <strong>${detail.correct ? 'Yes!' : 'Try again.'} ${esc(detail.expected)}</strong>
      <div>${esc(detail.explanation)}</div>
    </div>`;
  }
  const answerLine = detail.correct
    ? `Correct — ${esc(detail.expected)}`
    : `Correct answer: ${esc(detail.expected)}`;
  const givenLine = detail.correct
    ? ''
    : `<div class="neutral">You answered: ${detail.given ? esc(detail.given) : 'no answer'}</div>`;
  return `<div class="feedback ${detail.correct ? 'good' : 'bad'}">
    <strong>${answerLine}</strong>${givenLine}
    <div>${esc(detail.explanation)}</div>
  </div>`;
}

/* ---------- Timer ---------- */

function startTimer() {
  stopTimer();
  startTime = Date.now();
  timerId = setInterval(updateTimer, 1000);
  updateTimer();
}

function updateTimer() {
  const value = document.getElementById('timer-value');
  if (!value || !currentPart) return;
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  value.textContent = formatTime(seconds);
  const pill = value.closest('.timer');
  if (pill) pill.classList.toggle('over', seconds > currentPart.recommendedMinutes * 60);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

/* ---------- Rendering: shared pieces ---------- */

function renderGap(part, number, answers, locked) {
  const gap = part.gaps[number];
  const key = `g${number}`;
  const value = answers ? (answers[key] || '') : '';
  const disabled = locked ? 'disabled' : '';
  let control = '';

  if (part.type === 'gap-mc') {
    control = `<select class="gap-control" data-gap="${number}" ${disabled}>
      <option value="">…</option>
      ${gap.options.map((option, index) => `<option value="${LETTERS[index]}" ${value === LETTERS[index] ? 'selected' : ''}>${LETTERS[index]}. ${esc(option)}</option>`).join('')}
    </select>`;
  } else if (part.type === 'gap-open' || part.type === 'gap-word') {
    const prompt = part.type === 'gap-word'
      ? `<span class="prompt-word">${esc(gap.prompt)}</span>` : '';
    control = `<input class="gap-control" type="text" data-gap="${number}" value="${esc(value)}" autocomplete="off" ${disabled}>${prompt}`;
  } else if (part.type === 'gapped-text') {
    control = `<select class="gap-control gap-select" data-gap="${number}" ${disabled}>
      <option value="">Choose…</option>
      ${part.sentences.map((sentence) => `<option value="${sentence.label}" ${value === sentence.label ? 'selected' : ''}>${sentence.label}. ${esc(sentence.text)}</option>`).join('')}
    </select>`;
  } else if (part.type === 'gap-wordbank') {
    const state = locked ? (isCorrect(part, number, value) ? ' correct' : ' wrong') : '';
    const title = locked && state === ' wrong' ? ` title="Correct answer: ${esc(gap.answer)}"` : '';
    control = `<button type="button" class="gap-control gap-slot${state}${value ? ' filled' : ''}" data-slot="${number}"${title} ${disabled}
        aria-label="Answer ${number}${value ? `: ${esc(value)}` : ', empty'}"><span class="slot-text">${value ? esc(value) : '<span class="slot-placeholder">choose a word</span>'}</span><span class="slot-clear" aria-hidden="true">×</span></button>
      <input type="hidden" class="gap-value" data-gap="${number}" value="${esc(value)}" ${disabled}>`;
  }

  return `<span class="gap-number">${number}</span>${control}`;
}

function renderSegments(part, answers, locked) {
  let html = '<div class="passage"><p>';
  part.segments.forEach((segment) => {
    if (segment.text !== undefined) {
      html += esc(segment.text).replace(/\n\n/g, '</p><p>');
    } else if (segment.gap) {
      html += renderGap(part, segment.gap, answers, locked);
    }
  });
  return `${html}</p></div>`;
}

function renderQuestionList(part, answers, locked, details) {
  const detailMap = {};
  (details || []).forEach((detail, index) => {
    detailMap[detail.label.replace('Question ', '')] = detail;
  });

  return part.questions.map((question) => {
    const key = `q${question.id}`;
    const given = answers ? (answers[key] || '') : '';
    const detail = detailMap[String(question.id)];
    let body = '';

    if (question.options) {
      body = `<div class="options">${question.options.map((option, index) => {
        const letter = LETTERS[index];
        const selected = given === letter;
        let className = 'option';
        if (locked) {
          if (letter === question.answer) className += ' correct';
          else if (selected) className += ' wrong';
        }
        return `<label class="${className}">
          <input type="radio" name="${key}" value="${letter}" ${selected ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <span><strong>${letter}.</strong> ${esc(option)}</span>
        </label>`;
      }).join('')}</div>`;
    } else {
      const letters = part.texts
        ? part.texts.map((text) => text.label)
        : (part.id === 'part5' ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C', 'D', 'E']);
      body = `<div class="match-row"><select data-q="${question.id}" ${locked ? 'disabled' : ''}>
        <option value="">Choose…</option>
        ${letters.map((letter) => `<option value="${letter}" ${given === letter ? 'selected' : ''}>Text ${letter}</option>`).join('')}
      </select></div>`;
    }

    const picture = question.picture
      ? `<div class="kid-picture-frame">${kidPictureSvg(question.picture, question.alt || 'picture')}</div>` : '';

    return `<div class="question ${picture ? 'has-picture' : ''}">
      ${picture}
      <div class="question-body">
        <div class="question-title"><span class="qnum">${question.id}</span>${esc(question.text)}</div>
        ${body}
        ${locked && detail ? feedbackHtml(detail) : ''}
      </div>
    </div>`;
  }).join('');
}

/* ---------- Rendering: views ---------- */

function updateBrand() {
  const level = currentLevel();
  const mark = document.getElementById('brand-mark');
  const title = document.getElementById('brand-title');
  const sub = document.getElementById('brand-sub');
  if (mark) mark.textContent = level.brand;
  if (title) title.textContent = level.brandTitle;
  if (sub) sub.innerHTML = level.brandSub;
  if (document.body) document.body.dataset.kidLevel = level.kidLevel || '';
  document.title = `${level.brandTitle} — Cambridge Exam Practice`;
}

function renderHome() {
  updateBrand();
  stopTimer();
  currentPart = null;
  currentView = 'home';
  lastAnswers = null;
  lastResult = null;

  const progress = getProgress();
  const attempted = FCE_PARTS.filter((part) => progress[part.id]);
  const average = attempted.length
    ? Math.round(attempted.reduce((sum, part) => sum + (progress[part.id].best / questionCount(part)) * 100, 0) / attempted.length)
    : 0;
  const totalAttempts = attempted.reduce((sum, part) => sum + (progress[part.id].attempts || 0), 0);

  const cards = FCE_PARTS.map((part) => {
    const record = progress[part.id];
    const best = record
      ? `<div class="part-best">Best: ${record.best}/${questionCount(part)}</div>` : '';
    return `<article class="part-card">
      <span class="stage-label">Stage ${String(part.number).padStart(2, '0')}</span>
      <div class="part-top">
        <span class="part-number">${part.number}</span>
        <h3 class="part-title">${esc(part.title)}</h3>
      </div>
      <span class="tag ${part.skill === 'Reading' ? 'reading' : ''}">${esc(part.skill)}</span>
      <p class="desc">${esc(part.description)}</p>
      <div class="part-meta"><span>${questionCount(part)} questions</span><span>~${part.recommendedMinutes} min</span></div>
      ${best}
      <button class="primary-button" data-start="${part.id}" type="button">${record ? 'Practise again' : 'Start practice'}</button>
    </article>`;
  }).join('');

  const level = currentLevel();
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">${esc(level.eyebrow)}</span>
        <h2>${level.title}</h2>
        <p>${esc(level.intro)}</p>
      </div>
      <div class="mascot-wrap">
        <img class="mascot" src="assets/mascot.png" alt="Friendly owl mascot holding a magic wand" width="512" height="512">
      </div>
    </section>
    <section class="test-picker level-picker" aria-label="Choose Cambridge level">
      <span class="test-picker-label">Exam level</span>
      <div class="test-buttons">
        ${Object.keys(LEVELS).map((id) => `<button class="test-button level-button ${id === currentLevelId ? 'active' : ''}" data-level="${id}" type="button" aria-pressed="${id === currentLevelId}">${esc(LEVELS[id].label)}</button>`).join('')}
      </div>
    </section>
    <section class="test-picker" aria-label="Choose test version">
      <span class="test-picker-label">Test version</span>
      <div class="test-buttons">
        ${Object.keys(activeTests()).map((id, index) => `<button class="test-button ${id === currentTestId ? 'active' : ''}" data-test="${id}" type="button" aria-pressed="${id === currentTestId}">Test ${index + 1}</button>`).join('')}
      </div>
    </section>
    ${accountBannerHtml()}
    ${rankPanelHtml()}
    ${window.ExamFarm ? window.ExamFarm.farmEntryHtml() : ''}
    <section class="stats" aria-label="Your progress">
      <div class="stat"><strong>${attempted.length}/${FCE_PARTS.length}</strong><span>parts attempted</span></div>
      <div class="stat"><strong>${average}%</strong><span>average best score</span></div>
      <div class="stat"><strong>${totalAttempts}</strong><span>exercises completed</span></div>
    </section>
    <section class="part-grid">${cards}</section>`;
}

function setTest(id) {
  if (!activeTests()[id]) return;
  stopTimer();
  currentTestId = id;
  FCE_PARTS = activeTests()[id];
  renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setLevel(id) {
  if (!LEVELS[id] || id === currentLevelId) return;
  stopTimer();
  currentLevelId = id;
  if (!activeTests()[currentTestId]) currentTestId = Object.keys(activeTests())[0];
  FCE_PARTS = activeTests()[currentTestId];
  renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Egg shop / farm views ---------- */

function openShop() {
  if (!window.ExamFarm) return;
  stopTimer();
  currentPart = null;
  lastAnswers = null;
  lastResult = null;
  currentView = 'shop';
  updateBrand();
  window.ExamFarm.renderShop();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openFarm() {
  if (!window.ExamFarm) return;
  stopTimer();
  currentPart = null;
  lastAnswers = null;
  lastResult = null;
  currentView = 'farm';
  updateBrand();
  window.ExamFarm.renderFarm();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* A cloud sync may change points or farm data while a view is open.
   Exercise/results keep their state so no half-finished answers are lost. */
function refreshCurrentView() {
  if (currentView === 'home') renderHome();
  else if (currentView === 'shop' && window.ExamFarm) window.ExamFarm.renderShop();
  else if (currentView === 'farm' && window.ExamFarm) window.ExamFarm.renderFarm();
}

function renderExercise(answers = null) {
  currentView = 'exercise';
  const part = currentPart;
  const locked = answers !== null;
  const details = locked ? lastResult.result.details : null;
  const timerMarkup = locked
    ? `<div class="timer"><span class="dot"></span><span id="timer-value">${formatTime(lastElapsed)}</span><small>time taken</small></div>`
    : `<div class="timer"><span class="dot"></span><span id="timer-value">00:00</span><small>suggested ${part.recommendedMinutes} min</small></div>`;

  let content = '';

  if (part.type === 'gap-mc' || part.type === 'gap-open' || part.type === 'gap-word' || part.type === 'gapped-text' || part.type === 'gap-wordbank') {
    let bank = '';
    if (part.type === 'gapped-text') {
      bank = `<section class="panel"><h3>Sentences A–H</h3><div class="sentence-bank">
        ${part.sentences.map((sentence) => `<div class="sentence"><span>${sentence.label}.</span><span>${esc(sentence.text)}</span></div>`).join('')}
      </div></section>`;
    }
    if (part.type === 'gap-wordbank') {
      const help = locked
        ? 'Words used in this part are shown on the lines.'
        : 'Drag a word onto a line, or select a word and then tap the line. Tap × to remove a word.';
      bank += `<section class="panel word-bank-panel"><h3>Word bank</h3>
        <p class="bank-help" id="bank-help">${help}</p>
        <div class="word-bank" role="group" aria-label="Word bank">
          ${part.wordBank.map((word) => locked
            ? `<span class="word-chip">${esc(word)}</span>`
            : `<button type="button" class="word-chip" data-word="${esc(word)}" draggable="true" aria-pressed="false">${esc(word)}</button>`).join('')}
        </div></section>`;
    } else if (part.wordBank) {
      bank += `<section class="panel"><h3>Word bank</h3><div class="word-bank">
        ${part.wordBank.map((word) => `<span class="word-chip">${esc(word)}</span>`).join('')}
      </div></section>`;
    }
    if (part.passage) {
      bank += `<section class="panel"><h3>${esc(part.passageTitle || 'Story')}</h3><div class="passage">
        ${part.passage.split('\n\n').map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
      </div></section>`;
    }
    content = `${bank}<section class="panel"><h3>${esc(part.segmentsTitle || 'Text')}</h3>${renderSegments(part, answers, locked)}</section>`;

    if (locked) {
      content += `<section class="panel"><h3>${isKidLevel() ? 'All answers' : 'All answers &amp; explanations'}</h3>
        ${details.map((detail) => `<div class="review-item">
          <div class="review-head"><strong>${detail.label}</strong>
            <span class="review-answer ${detail.correct ? 'good' : 'bad'}">${detail.correct ? '✓' : '✗'} ${esc(detail.expected)}</span></div>
          ${detail.correct ? '' : `<p class="review-explain">You answered: ${detail.given ? esc(detail.given) : 'no answer'}</p>`}
          <p class="review-explain">${esc(detail.explanation)}</p>
        </div>`).join('')}
      </section>`;
    }
  } else {
    let source = '';
    if (part.type === 'matching') {
      source = `<section class="panel"><h3>Texts</h3><div class="text-grid">
        ${part.texts.map((text) => `<div class="text-card"><h4>${text.label}. ${esc(text.title)}</h4><p>${esc(text.body)}</p></div>`).join('')}
      </div></section>`;
    } else if (part.type === 'reading-mc' && part.passage) {
      source = `<section class="panel"><h3>Article</h3><div class="passage">
        ${part.passage.split('\n\n').map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}
      </div></section>`;
    }
    content = `${source}<section class="panel"><h3>${esc(part.questionsTitle || 'Questions')}</h3>${renderQuestionList(part, answers, locked, details)}</section>`;
  }

  const actions = locked
    ? `<div class="action-bar">
        <button class="primary-button" id="retry" type="button">Try again</button>
        ${nextPartButton()}
        <button class="secondary-button" id="back-home" type="button">All parts</button>
      </div>`
    : `<div class="action-bar">
        <button class="primary-button" id="submit-exercise" type="button">Submit answers</button>
        <button class="secondary-button" id="back-home" type="button">Save &amp; exit</button>
      </div>`;

  const progressBar = locked ? '' : `<div class="quiz-progress" aria-label="Answer progress">
    <div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>
    <span id="progress-label">0 of ${questionCount(part)} answered</span>
  </div>`;

  app.innerHTML = `
    <button class="back-link" id="back-home-top" type="button">← Back to all parts</button>
    <header class="exercise-head">
      <div>
        <span class="tag ${part.skill === 'Reading' ? 'reading' : ''}">Part ${part.number} · ${esc(part.skill)}</span>
        <h2>${esc(part.title)}</h2>
        <p style="margin:0;color:var(--muted);font-size:14px">${questionCount(part)} questions · suggested time ${part.recommendedMinutes} minutes</p>
      </div>
      ${timerMarkup}
    </header>
    <div class="instructions">${esc(part.instructions)}</div>
    ${progressBar}
    ${content}
    ${actions}`;

  selectedWord = null;
  if (!locked) {
    startTimer();
    updateProgress();
    if (part.type === 'gap-wordbank') refreshBankState();
  }
}

/* ---------- Word bank: select-and-tap or drag-and-drop ---------- */

let selectedWord = null;
let draggedWord = null;
let touchDrag = null;
let suppressChipClickChip = null;

function bankInputs() {
  return Array.from(document.querySelectorAll('input[data-gap]'));
}

function bankSlot(number) {
  return document.querySelector(`[data-slot="${number}"]`);
}

function bankInput(number) {
  return document.querySelector(`input[data-gap="${number}"]`);
}

function refreshBankState() {
  const used = new Set(bankInputs().map((input) => input.value).filter(Boolean));
  document.querySelectorAll('[data-word]').forEach((chip) => {
    chip.classList.toggle('used', used.has(chip.dataset.word));
    chip.classList.toggle('selected', selectedWord === chip.dataset.word);
    chip.setAttribute('aria-pressed', String(selectedWord === chip.dataset.word));
  });
  document.querySelectorAll('[data-slot]').forEach((slot) => {
    slot.classList.toggle('bank-active', Boolean(selectedWord || draggedWord));
  });
  const help = document.getElementById('bank-help');
  if (help) {
    help.textContent = selectedWord
      ? `${selectedWord} selected — now tap the line where it goes.`
      : 'Drag a word onto a line, or select a word and then tap the line. Tap × to remove a word.';
  }
}

function paintSlot(slot, word) {
  const label = slot.querySelector('.slot-text');
  if (label) label.innerHTML = word ? esc(word) : '<span class="slot-placeholder">choose a word</span>';
  slot.classList.toggle('filled', Boolean(word));
  slot.setAttribute('aria-label', `Answer ${slot.dataset.slot}${word ? `: ${word}` : ', empty'}`);
}

function selectBankWord(word) {
  selectedWord = selectedWord === word ? null : word;
  refreshBankState();
  playTick();
}

function placeBankWord(slot, word) {
  if (!slot || slot.disabled || !word) return;
  const input = bankInput(slot.dataset.slot);
  if (!input) return;
  /* A word lives in only one place: clear it from any other line first. */
  bankInputs().forEach((other) => {
    if (other !== input && other.value === word) {
      other.value = '';
      const otherSlot = bankSlot(other.dataset.gap);
      if (otherSlot) paintSlot(otherSlot, '');
    }
  });
  input.value = word;
  paintSlot(slot, word);
  selectedWord = null;
  refreshBankState();
  updateProgress();
  playPlace();
}

function clearBankSlot(slot) {
  const input = bankInput(slot.dataset.slot);
  if (!input) return;
  input.value = '';
  paintSlot(slot, '');
  refreshBankState();
  updateProgress();
  playTick();
}

function nudgeBankHelp() {
  const help = document.getElementById('bank-help');
  if (!help) return;
  help.textContent = 'Select a word from the box first, then tap this line.';
  help.classList.add('nudge');
  setTimeout(() => help.classList.remove('nudge'), 1400);
  playTick();
}

function slotAt(x, y) {
  const element = document.elementFromPoint(x, y);
  const slot = element && element.closest ? element.closest('[data-slot]') : null;
  return slot && !slot.disabled ? slot : null;
}

function endTouchDrag(event, cancelled) {
  const drag = touchDrag;
  if (!drag || drag.id !== event.pointerId) return;
  if (drag.active) {
    /* Swallow only the synthetic click on the chip that was just dragged. */
    suppressChipClickChip = drag.chip;
    setTimeout(() => { suppressChipClickChip = null; }, 350);
    const slot = cancelled ? null : slotAt(event.clientX, event.clientY);
    if (slot) placeBankWord(slot, drag.word);
  }
  if (drag.ghost) drag.ghost.remove();
  drag.chip.classList.remove('dragging');
  document.querySelectorAll('.drop-hover').forEach((element) => element.classList.remove('drop-hover'));
  touchDrag = null;
  draggedWord = null;
  refreshBankState();
}

function updateProgress() {
  const fill = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');
  if (!fill || !label || !currentPart) return;

  let answered = 0;
  if (currentPart.gaps) {
    Object.keys(currentPart.gaps).forEach((number) => {
      const element = document.querySelector(`[data-gap="${number}"]`);
      if (element && String(element.value || '').trim()) answered += 1;
    });
  }
  (currentPart.questions || []).forEach((question) => {
    let value = '';
    if (question.options) {
      const element = document.querySelector(`input[name="q${question.id}"]:checked`);
      value = element ? element.value : '';
    } else {
      const element = document.querySelector(`[data-q="${question.id}"]`);
      value = element ? element.value : '';
    }
    if (value) answered += 1;
  });

  const total = questionCount(currentPart);
  fill.style.width = `${(answered / total) * 100}%`;
  label.textContent = `${answered} of ${total} answered`;
}

function nextPartButton() {
  const index = FCE_PARTS.findIndex((part) => part.id === currentPart.id);
  if (index < 0 || index >= FCE_PARTS.length - 1) return '';
  return `<button class="secondary-button" data-next="${FCE_PARTS[index + 1].id}" type="button">Next part →</button>`;
}

function renderGrammarFocus(part, details) {
  const notes = currentLevel().notes()[part.id] || [];
  if (!notes.length) return '';

  const wrong = details
    .filter((detail) => !detail.correct)
    .map((detail) => Number(detail.label.replace('Question ', '')));

  const ordered = notes.slice().sort((a, b) => {
    const aHit = a.questions.some((number) => wrong.includes(number)) ? 0 : 1;
    const bHit = b.questions.some((number) => wrong.includes(number)) ? 0 : 1;
    return aHit - bHit;
  });

  const intro = wrong.length
    ? `Based on the ${wrong.length} question${wrong.length === 1 ? '' : 's'} you missed. Points linked to those answers come first.`
    : 'A few language points worth remembering from this part.';

  return `<section class="panel grammar-focus" aria-label="Grammar focus">
    <h3>${esc(currentLevel().focusTitle || 'Grammar focus — hints to fix your answers')}</h3>
    <p class="grammar-intro">${esc(intro)}</p>
    ${ordered.map((note) => {
      const hit = note.questions.some((number) => wrong.includes(number));
      return `<div class="grammar-item ${hit ? 'flagged' : ''}">
        <h4>${esc(note.title)}${hit ? ' <span class="grammar-flag">Your mistakes</span>' : ''}</h4>
        <p>${esc(note.body)}</p>
      </div>`;
    }).join('')}
  </section>`;
}

function renderResults() {
  currentView = 'results';
  const { result, elapsed, part, pointsGain, pointsTotal } = lastResult;
  const percent = Math.round((result.correct / result.total) * 100);
  /* Quick review is a fix-it list: only the answers the student missed. */
  const missed = result.details.filter((detail) => !detail.correct);
  const kid = isKidLevel();
  const message = kid
    ? (missed.length === 0 ? 'Great work! All right!' : `Good work! ${missed.length} to look at below.`)
    : missed.length === 0
      ? 'Perfect — every answer was correct!'
      : percent >= 80
        ? `Excellent work! Just ${missed.length} to look at below.`
        : percent >= 60
          ? `Good progress — fix the ${missed.length} question${missed.length === 1 ? '' : 's'} below.`
          : 'Keep going — the explanations below will help.';
  const pointsLine = pointsGain > 0
    ? `<p class="points-earned">★ +${pointsGain} points${kid ? '!' : ` earned · ${pointsTotal.toLocaleString()} total`}</p>`
    : `<p class="points-earned quiet">${kid ? 'Try again to get more points.' : 'No new points this time — beat your best score on this part to earn more.'}</p>`;

  app.innerHTML = `
    <button class="back-link" id="back-home-top" type="button">← Back to all parts</button>
    <section class="result-hero">
      <div>
        <h2>Part ${part.number} complete</h2>
        <p>${esc(message)} Your best score has been saved ${window.ExamAccount && window.ExamAccount.isSignedIn() ? 'to your account' : 'on this device'}.</p>
        ${pointsLine}
      </div>
      <div class="score-badge"><strong>${percent}%</strong><span>${result.correct} of ${result.total} correct</span></div>
    </section>
    <section class="stats" aria-label="Session details">
      <div class="stat"><strong>${formatTime(elapsed)}</strong><span>time taken</span></div>
      <div class="stat"><strong>${part.recommendedMinutes} min</strong><span>suggested time</span></div>
      <div class="stat"><strong>${getProgress()[part.id].attempts}</strong><span>attempts on this part</span></div>
    </section>
    ${rankPanelHtml()}
    ${renderGrammarFocus(part, result.details)}
    <section class="panel quick-review" aria-label="Quick review">
      <h3>${kid ? 'Look again' : 'Quick review'} · ${missed.length ? `${missed.length} to fix` : kid ? 'all right' : 'all correct'}</h3>
      ${missed.length
        ? `${kid ? '<p class="review-intro">Look at these again.</p>' : '<p class="review-intro">Only the questions you got wrong are shown here. To see every answer, use <strong>Full walkthrough</strong> below.</p>'}
           ${missed.map((detail) => `<div class="review-item">
        <div class="review-head">
          <strong>${detail.label}</strong>
          <span class="review-answer bad">${kid ? '' : '✗ '}${esc(detail.expected)}</span>
        </div>
        ${kid ? '' : `<p class="review-explain">You answered: ${detail.given ? esc(detail.given) : 'no answer'}</p>`}
        <p class="review-explain">${esc(detail.explanation)}</p>
      </div>`).join('')}`
        : `<div class="review-perfect">
          <span class="review-perfect-star" aria-hidden="true">★</span>
          <h4>${kid ? 'All right! Great work!' : 'Nothing to fix — brilliant work!'}</h4>
          <p>${kid ? `All ${result.total} are right.` : `You answered all ${result.total} question${result.total === 1 ? '' : 's'} correctly. Full walkthrough still shows every answer and explanation.`}</p>
        </div>`}
    </section>
    <div class="action-bar">
      <button class="primary-button" id="retry" type="button">Try again</button>
      ${nextPartButton()}
      <button class="secondary-button" id="review-answers" type="button">${kid ? 'All answers' : 'Full walkthrough'}</button>
      <button class="secondary-button" data-open-shop type="button">Spend points</button>
      <button class="secondary-button" id="back-home" type="button">All parts</button>
    </div>`;
}

/* ---------- Actions ---------- */

function startExercise(partId) {
  const part = findPart(partId);
  if (!part) return;
  stopTimer();
  currentPart = part;
  lastAnswers = null;
  lastResult = null;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderExercise();
}

function collectAnswers() {
  const answers = {};
  document.querySelectorAll('[data-gap]').forEach((element) => {
    answers[`g${element.dataset.gap}`] = element.value.trim();
  });
  document.querySelectorAll('[data-q]').forEach((element) => {
    answers[`q${element.dataset.q}`] = element.value;
  });
  if (currentPart.questions) {
    currentPart.questions.forEach((question) => {
      if (question.options) {
        const selected = document.querySelector(`input[name="q${question.id}"]:checked`);
        answers[`q${question.id}`] = selected ? selected.value : '';
      }
    });
  }
  return answers;
}

function submitExercise() {
  if (!currentPart || lastResult) return;
  stopTimer();
  lastElapsed = Math.floor((Date.now() - startTime) / 1000);
  lastAnswers = collectAnswers();
  const result = grade(currentPart, lastAnswers);
  playResultSound(result);

  const progress = getProgress();
  const previous = progress[currentPart.id] || { best: 0, attempts: 0 };
  /* Points reward improvement, not repetition, so replaying a part cannot farm them. */
  const improvement = Math.max(0, result.correct - (previous.best || 0));
  const perfectBonus = result.correct === result.total && !previous.perfectBonus ? PERFECT_BONUS : 0;
  const pointsGain = improvement * POINTS_PER_CORRECT + perfectBonus;
  const pointsTotal = addPoints(pointsGain);

  progress[currentPart.id] = {
    best: Math.max(previous.best || 0, result.correct),
    total: result.total,
    attempts: (previous.attempts || 0) + 1,
    perfectBonus: Boolean(previous.perfectBonus) || perfectBonus > 0,
    lastDate: new Date().toISOString()
  };
  saveProgress(progress);
  if (window.ExamAccount) window.ExamAccount.afterLocalSave(currentLevel().storageKey(currentTestId));

  lastResult = { part: currentPart, answers: lastAnswers, result, elapsed: lastElapsed, pointsGain, pointsTotal };
  renderResults();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Events ---------- */

app.addEventListener('input', updateProgress);
app.addEventListener('change', (event) => {
  updateProgress();
  if (event.target.matches('input[type="radio"], select')) playTick();
});

app.addEventListener('click', (event) => {
  const bankTarget = event.target.closest('[data-word], [data-slot]');
  if (event.target.closest('button') && !bankTarget && !event.target.closest('[data-animal-sound]')) playClick();

  const chip = event.target.closest('[data-word]');
  if (chip && chip === suppressChipClickChip) { suppressChipClickChip = null; return; }
  if (chip) { selectBankWord(chip.dataset.word); return; }

  const slot = event.target.closest('[data-slot]');
  if (slot && !slot.disabled) {
    if (event.target.closest('.slot-clear')) { clearBankSlot(slot); return; }
    if (selectedWord) placeBankWord(slot, selectedWord);
    else nudgeBankHelp();
    return;
  }

  const levelButton = event.target.closest('[data-level]');
  if (levelButton) { setLevel(levelButton.dataset.level); return; }

  const testButton = event.target.closest('[data-test]');
  if (testButton) { setTest(testButton.dataset.test); return; }

  const shopLink = event.target.closest('[data-open-shop]');
  if (shopLink) { openShop(); return; }
  const farmLink = event.target.closest('[data-open-farm]');
  if (farmLink) { openFarm(); return; }
  if (event.target.closest('[data-back-practice]')) { renderHome(); return; }
  const buyEgg = event.target.closest('[data-buy-egg]');
  if (buyEgg) { if (window.ExamFarm) window.ExamFarm.buyEgg(buyEgg.dataset.buyEgg); return; }

  const start = event.target.closest('[data-start]');
  if (start) { startExercise(start.dataset.start); return; }

  if (event.target.closest('#submit-exercise')) { submitExercise(); return; }
  if (event.target.closest('#retry')) { startExercise(currentPart.id); return; }
  if (event.target.closest('#review-answers')) { renderExercise(lastAnswers); return; }
  if (event.target.closest('#back-home') || event.target.closest('#back-home-top')) { renderHome(); return; }

  const next = event.target.closest('[data-next]');
  if (next) { startExercise(next.dataset.next); }
});

/* Word bank: native drag and drop for mouse, pointer dragging for touch. */
app.addEventListener('dragstart', (event) => {
  const chip = event.target.closest('[data-word]');
  if (!chip) return;
  draggedWord = chip.dataset.word;
  event.dataTransfer.setData('text/plain', draggedWord);
  event.dataTransfer.effectAllowed = 'move';
  chip.classList.add('dragging');
  refreshBankState();
});

app.addEventListener('dragend', () => {
  draggedWord = null;
  document.querySelectorAll('.dragging').forEach((element) => element.classList.remove('dragging'));
  document.querySelectorAll('.drop-hover').forEach((element) => element.classList.remove('drop-hover'));
  refreshBankState();
});

app.addEventListener('dragover', (event) => {
  const slot = event.target.closest('[data-slot]');
  if (!slot || slot.disabled || !draggedWord) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  slot.classList.add('drop-hover');
});

app.addEventListener('dragleave', (event) => {
  const slot = event.target.closest('[data-slot]');
  if (slot) slot.classList.remove('drop-hover');
});

app.addEventListener('drop', (event) => {
  const slot = event.target.closest('[data-slot]');
  if (!slot || slot.disabled) return;
  event.preventDefault();
  const word = draggedWord || event.dataTransfer.getData('text/plain');
  slot.classList.remove('drop-hover');
  placeBankWord(slot, word);
});

app.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse') return;
  const chip = event.target.closest('[data-word]');
  if (!chip) return;
  try { chip.setPointerCapture(event.pointerId); } catch (error) { /* capture is optional */ }
  touchDrag = {
    id: event.pointerId,
    word: chip.dataset.word,
    startX: event.clientX,
    startY: event.clientY,
    active: false,
    ghost: null,
    chip
  };
});

document.addEventListener('pointermove', (event) => {
  const drag = touchDrag;
  if (!drag || drag.id !== event.pointerId) return;
  if (!drag.active) {
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 9) return;
    drag.active = true;
    draggedWord = drag.word;
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.textContent = drag.word;
    document.body.appendChild(ghost);
    drag.ghost = ghost;
    drag.chip.classList.add('dragging');
    refreshBankState();
  }
  event.preventDefault();
  if (drag.ghost) {
    drag.ghost.style.left = `${event.clientX}px`;
    drag.ghost.style.top = `${event.clientY}px`;
  }
  document.querySelectorAll('.drop-hover').forEach((element) => element.classList.remove('drop-hover'));
  const slot = slotAt(event.clientX, event.clientY);
  if (slot) slot.classList.add('drop-hover');
}, { passive: false });

document.addEventListener('pointerup', (event) => endTouchDrag(event, false));
document.addEventListener('pointercancel', (event) => endTouchDrag(event, true));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && selectedWord) {
    selectedWord = null;
    refreshBankState();
  }
});

const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'night' ? 'light' : 'night';
  try { localStorage.setItem(THEME_KEY, currentTheme); } catch (error) { /* storage may be blocked */ }
  applyTheme();
  playClick();
});

const soundToggle = document.getElementById('sound-toggle');
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  try { localStorage.setItem(SOUND_KEY, soundEnabled ? 'on' : 'off'); } catch (error) { /* storage may be blocked */ }
  updateSoundButton();
  if (soundEnabled) playClick();
});

document.getElementById('reset-progress').addEventListener('click', () => {
  playClick();
  const signedIn = window.ExamAccount && window.ExamAccount.isSignedIn();
  const scope = `${currentLevel().label} Test ${Object.keys(activeTests()).indexOf(currentTestId) + 1}`;
  const warning = signedIn
    ? `Delete all saved scores for ${scope} from your account and this browser? Points, eggs and animals will not be affected.`
    : `Delete all saved scores for ${scope} from this browser? Points, eggs, animals and other versions will not be affected.`;
  if (window.confirm(warning)) {
    saveProgress({});
    if (window.ExamAccount) window.ExamAccount.afterReset(currentLevel().storageKey(currentTestId));
    renderHome();
  }
});

const navShop = document.getElementById('nav-shop');
if (navShop) navShop.addEventListener('click', () => { playClick(); openShop(); });
const navFarm = document.getElementById('nav-farm');
if (navFarm) navFarm.addEventListener('click', () => { playClick(); openFarm(); });

applyTheme();
updateSoundButton();
updatePointsChip();
renderHome();
