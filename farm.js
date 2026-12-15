/* Egg shop + farm.
   Points are earned in app.js and never decrease. Buying an egg adds one
   animal to the farm; the points "spent" are derived from the animals owned,
   so a cloud sync can never hand a student a refund or a free animal.
   No framework, no build step. */
(function () {
  'use strict';

  const FARM_KEY = 'exam-practice-farm-v1';
  const EARNED_KEY = 'exam-practice-points-v1';

  /* Ten species -> ten paddocks. Seven common animals are randomised inside
     the 500-point surprise egg; three rare species have their own eggs. */
  const ANIMALS = [
    { id: 'chicken', name: 'Chicken', rarity: 'common', price: 500, blurb: 'Clucks about long before breakfast.' },
    { id: 'duck', name: 'Duck', rarity: 'common', price: 500, blurb: 'Leads the pond parade every morning.' },
    { id: 'rabbit', name: 'Rabbit', rarity: 'common', price: 500, blurb: 'Hops between the cabbage rows.' },
    { id: 'sheep', name: 'Sheep', rarity: 'common', price: 500, blurb: 'Counts itself to sleep.' },
    { id: 'pig', name: 'Pig', rarity: 'common', price: 500, blurb: 'Chief mud-puddle tester.' },
    { id: 'cow', name: 'Cow', rarity: 'common', price: 500, blurb: 'Gives the best morning milk.' },
    { id: 'goat', name: 'Goat', rarity: 'common', price: 500, blurb: 'Climbs anything with a view.' },
    { id: 'cobra', name: 'Cobra', rarity: 'rare', price: 1000, blurb: 'Guards the orchard very quietly.' },
    { id: 'trex', name: 'T-Rex', rarity: 'epic', price: 3000, blurb: 'A very loud dinner guest.' },
    { id: 'dragon', name: 'Dragon', rarity: 'legendary', price: 6000, blurb: 'Sets the haystacks aglow.' }
  ];

  const RARITY = {
    common: { label: 'Common', note: 'Surprise egg · 500 pts' },
    rare: { label: 'Rare', note: 'Cobra egg · 1,000 pts' },
    epic: { label: 'Epic', note: 'T-Rex egg · 3,000 pts' },
    legendary: { label: 'Legendary', note: 'Dragon egg · 6,000 pts' }
  };

  const COMMON_IDS = ANIMALS.filter((a) => a.rarity === 'common').map((a) => a.id);

  const EGGS = [
    { id: 'surprise', name: 'Surprise egg', price: 500, rarity: 'common', pool: COMMON_IDS, tagline: 'One of 7 farm animals, picked at random.' },
    { id: 'cobra', name: 'Cobra egg', price: 1000, rarity: 'rare', pool: ['cobra'], tagline: 'Always hatches a Cobra.' },
    { id: 'trex', name: 'T-Rex egg', price: 3000, rarity: 'epic', pool: ['trex'], tagline: 'Always hatches a T-Rex.' },
    { id: 'dragon', name: 'Dragon egg', price: 6000, rarity: 'legendary', pool: ['dragon'], tagline: 'Always hatches a Dragon.' }
  ];

  const ANIMAL_BY_ID = {};
  ANIMALS.forEach((a) => { ANIMAL_BY_ID[a.id] = a; });
  const EGG_BY_ID = {};
  EGGS.forEach((e) => { EGG_BY_ID[e.id] = e; });

  let hatchOverlay = null;
  let hatch = null;

  /* ---------- Small helpers ---------- */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function earnedPoints() {
    if (typeof getPoints === 'function') return getPoints();
    try { return Math.max(0, Number(localStorage.getItem(EARNED_KEY)) || 0); }
    catch (error) { return 0; }
  }

  function toneSafe(frequency, delay, duration, options) {
    if (typeof tone === 'function') tone(frequency, delay, duration, options || {});
  }

  function chime() { if (typeof playChime === 'function') playChime(); }

  function refreshChip() { if (typeof updatePointsChip === 'function') updatePointsChip(); }

  function appRoot() { return document.getElementById('app'); }

  /* ---------- State ---------- */

  function normalizeState(value) {
    const src = (value && typeof value === 'object' && !Array.isArray(value)) ? value : {};
    const rawAnimals = (src.animals && typeof src.animals === 'object') ? src.animals : {};
    const animals = {};
    Object.keys(rawAnimals).forEach((id) => {
      if (!ANIMAL_BY_ID[id]) return;
      const n = Math.max(0, Math.floor(Number(rawAnimals[id]) || 0));
      if (n) animals[id] = n;
    });
    const hatchRecord = (src.lastHatch && ANIMAL_BY_ID[src.lastHatch.id])
      ? { id: src.lastHatch.id, at: Math.max(0, Number(src.lastHatch.at) || 0) }
      : null;
    return {
      animals,
      lastHatch: hatchRecord,
      updatedAt: Math.max(0, Number(src.updatedAt) || 0)
    };
  }

  function readState() {
    try { return normalizeState(JSON.parse(localStorage.getItem(FARM_KEY) || '{}')); }
    catch (error) { return normalizeState(null); }
  }

  function writeState(state) {
    const clean = normalizeState(state);
    try { localStorage.setItem(FARM_KEY, JSON.stringify(clean)); }
    catch (error) { /* private browsing can block storage; the view still works in memory */ }
    return clean;
  }

  /* Spending is derived, never stored. Every owned animal cost exactly its
     species price, so two devices merging counts can't resurrect points. */
  function spentPoints(state) {
    const s = state || readState();
    return ANIMALS.reduce((sum, animal) => sum + (s.animals[animal.id] || 0) * animal.price, 0);
  }

  function getBalance() {
    return Math.max(0, earnedPoints() - spentPoints());
  }

  function stats() {
    const state = readState();
    let total = 0;
    let species = 0;
    ANIMALS.forEach((a) => {
      const n = state.animals[a.id] || 0;
      total += n;
      if (n > 0) species += 1;
    });
    return { state, total, species, balance: getBalance() };
  }

  function pushToCloud() {
    if (window.ExamAccount && typeof window.ExamAccount.afterLocalSave === 'function') {
      window.ExamAccount.afterLocalSave(FARM_KEY);
    }
  }

  /* Two devices may each have bought animals offline. Keep every animal and
     keep the most recent "newest arrival" — the derived spend stays honest. */
  function mergeStates(local, remote) {
    const a = normalizeState(local);
    const b = normalizeState(remote);
    const animals = {};
    ANIMALS.forEach((animal) => {
      const n = Math.max(a.animals[animal.id] || 0, b.animals[animal.id] || 0);
      if (n) animals[animal.id] = n;
    });
    let lastHatch = null;
    if (a.lastHatch && b.lastHatch) {
      lastHatch = a.lastHatch.at >= b.lastHatch.at ? a.lastHatch : b.lastHatch;
    } else {
      lastHatch = a.lastHatch || b.lastHatch;
    }
    return { animals, lastHatch, updatedAt: Math.max(a.updatedAt, b.updatedAt) };
  }

  /* ---------- SVG art (inline, scalable, no extra requests) ---------- */

  const SHADOW = '<ellipse cx="50" cy="88" rx="26" ry="4" fill="rgba(18,28,22,.13)"/>';

  const ART = {
    chicken: `${SHADOW}
      <circle cx="43" cy="25" r="5.5" fill="#E4574C"/><circle cx="51" cy="20" r="6.5" fill="#E4574C"/><circle cx="59" cy="25" r="5.5" fill="#E4574C"/>
      <path d="M27 53c0-16 10-27 23-27s23 11 23 27c0 15-10 26-23 26S27 68 27 53z" fill="#FFF8EC" stroke="#E7D8BC" stroke-width="2"/>
      <path d="M34 57c6-8 14-6 17 2-2 8-12 10-17 2z" fill="#F3E2C6"/>
      <path d="M72 49l15 5-15 5z" fill="#F2A33C"/>
      <circle cx="61" cy="46" r="4.6" fill="#fff"/><circle cx="62" cy="46" r="2.2" fill="#3A332B"/>
      <path d="M42 77v6M60 77v6" stroke="#F2A33C" stroke-width="3" stroke-linecap="round"/>
      <path d="M37 83h9M55 83h9" stroke="#F2A33C" stroke-width="3" stroke-linecap="round"/>`,
    duck: `${SHADOW}
      <path d="M44 27c-3-7 1-10 4-7 2-6 8-5 8 1" fill="none" stroke="#EFC86A" stroke-width="6" stroke-linecap="round"/>
      <circle cx="49" cy="52" r="25" fill="#FFE28F" stroke="#E9C469" stroke-width="2"/>
      <path d="M61 56c8-3 18-2 22 2 3 3 0 8-6 9-9 1-17-2-19-6z" fill="#F49B42" stroke="#DE8232" stroke-width="1.5"/>
      <circle cx="41" cy="45" r="4.6" fill="#fff"/><circle cx="42" cy="45" r="2.2" fill="#3A332B"/>
      <path d="M62 62c4 1 9 1 14-1" fill="none" stroke="#DE8232" stroke-width="1.5" stroke-linecap="round"/>`,
    rabbit: `${SHADOW}
      <g transform="rotate(-9 41 30)"><ellipse cx="41" cy="28" rx="7.5" ry="20" fill="#FFF9F1" stroke="#E5D7C8" stroke-width="2"/><ellipse cx="41" cy="28" rx="3.2" ry="14" fill="#F6C3CE"/></g>
      <g transform="rotate(9 59 30)"><ellipse cx="59" cy="28" rx="7.5" ry="20" fill="#FFF9F1" stroke="#E5D7C8" stroke-width="2"/><ellipse cx="59" cy="28" rx="3.2" ry="14" fill="#F6C3CE"/></g>
      <circle cx="50" cy="59" r="24" fill="#FFF9F1" stroke="#E5D7C8" stroke-width="2"/>
      <circle cx="41" cy="55" r="4.4" fill="#fff"/><circle cx="42" cy="55" r="2.2" fill="#3A332B"/>
      <circle cx="59" cy="55" r="4.4" fill="#fff"/><circle cx="60" cy="55" r="2.2" fill="#3A332B"/>
      <path d="M46 65h8l-4 4z" fill="#EE9BAB"/>
      <path d="M35 64h9M56 64h9" stroke="#D8C8BA" stroke-width="1.6" stroke-linecap="round"/>`,
    sheep: `${SHADOW}
      <g fill="#FBF6EA" stroke="#CFC5AE" stroke-width="2.5">
        <circle cx="32" cy="42" r="13"/><circle cx="50" cy="32" r="16"/><circle cx="68" cy="42" r="13"/>
        <circle cx="34" cy="60" r="12"/><circle cx="66" cy="60" r="12"/><circle cx="50" cy="64" r="14"/>
      </g>
      <ellipse cx="26" cy="53" rx="7" ry="5" fill="#6B6470" transform="rotate(-18 26 53)"/>
      <ellipse cx="74" cy="53" rx="7" ry="5" fill="#6B6470" transform="rotate(18 74 53)"/>
      <ellipse cx="50" cy="55" rx="15" ry="17" fill="#6B6470"/>
      <circle cx="44" cy="51" r="3.4" fill="#fff"/><circle cx="56" cy="51" r="3.4" fill="#fff"/>
      <circle cx="44.7" cy="51" r="1.6" fill="#3A332B"/><circle cx="55.3" cy="51" r="1.6" fill="#3A332B"/>
      <path d="M46 64q4 4 8 0" fill="none" stroke="#3A332B" stroke-width="1.8" stroke-linecap="round"/>`,
    pig: `${SHADOW}
      <path d="M30 36 25 20l17 11z" fill="#F0A2B3" stroke="#DC8A9E" stroke-width="2"/>
      <path d="M70 36 75 20 58 31z" fill="#F0A2B3" stroke="#DC8A9E" stroke-width="2"/>
      <circle cx="50" cy="54" r="25" fill="#F8BDC9" stroke="#E59AAA" stroke-width="2"/>
      <circle cx="41" cy="48" r="4.3" fill="#fff"/><circle cx="42" cy="48" r="2.1" fill="#3A332B"/>
      <circle cx="59" cy="48" r="4.3" fill="#fff"/><circle cx="60" cy="48" r="2.1" fill="#3A332B"/>
      <ellipse cx="50" cy="65" rx="14" ry="9.5" fill="#EE94A8" stroke="#D87C93" stroke-width="2"/>
      <ellipse cx="45" cy="65" rx="2.4" ry="3.4" fill="#C26379"/><ellipse cx="55" cy="65" rx="2.4" ry="3.4" fill="#C26379"/>`,
    cow: `${SHADOW}
      <path d="M32 34c-6-5-11-3-10 3 1 4 5 6 10 4z" fill="#E8D6B0" stroke="#D2BE96" stroke-width="1.5"/>
      <path d="M68 34c6-5 11-3 10 3-1 4-5 6-10 4z" fill="#E8D6B0" stroke="#D2BE96" stroke-width="1.5"/>
      <ellipse cx="25" cy="45" rx="9" ry="6" fill="#F5EFE4" stroke="#DFD6C5" stroke-width="1.5"/>
      <ellipse cx="75" cy="45" rx="9" ry="6" fill="#F5EFE4" stroke="#DFD6C5" stroke-width="1.5"/>
      <circle cx="50" cy="53" r="26" fill="#FBF8F2" stroke="#E2DACC" stroke-width="2"/>
      <path d="M28 42c7-7 16-3 16 5s-9 11-16 6c-3-2-3-8 0-11z" fill="#8E6F57"/>
      <path d="M62 30c6-2 11 2 11 8 0 5-5 8-10 6z" fill="#8E6F57"/>
      <circle cx="42" cy="50" r="4.2" fill="#fff"/><circle cx="43" cy="50" r="2.1" fill="#3A332B"/>
      <circle cx="58" cy="50" r="4.2" fill="#fff"/><circle cx="59" cy="50" r="2.1" fill="#3A332B"/>
      <ellipse cx="50" cy="68" rx="15" ry="10" fill="#F2C1C8" stroke="#DEA3AC" stroke-width="1.5"/>
      <ellipse cx="44" cy="67" rx="2.6" ry="3.4" fill="#C98B95"/><ellipse cx="56" cy="67" rx="2.6" ry="3.4" fill="#C98B95"/>`,
    goat: `${SHADOW}
      <path d="M40 30c-4-10-11-15-13-10-2 5 3 11 10 14z" fill="#D9C29B" stroke="#BFA77E" stroke-width="1.5"/>
      <path d="M60 30c4-10 11-15 13-10 2 5-3 11-10 14z" fill="#D9C29B" stroke="#BFA77E" stroke-width="1.5"/>
      <ellipse cx="25" cy="48" rx="9" ry="5.5" fill="#F0E2C8" stroke="#DBC9A8" stroke-width="1.5" transform="rotate(-14 25 48)"/>
      <ellipse cx="75" cy="48" rx="9" ry="5.5" fill="#F0E2C8" stroke="#DBC9A8" stroke-width="1.5" transform="rotate(14 75 48)"/>
      <ellipse cx="50" cy="54" rx="23" ry="26" fill="#F7ECD6" stroke="#E1D0B0" stroke-width="2"/>
      <path d="M44 76q6 13 12 0z" fill="#E7D5B4" stroke="#D6C29C" stroke-width="1.5"/>
      <circle cx="42" cy="49" r="4.2" fill="#fff"/><circle cx="43" cy="49" r="2" fill="#3A332B"/>
      <circle cx="58" cy="49" r="4.2" fill="#fff"/><circle cx="59" cy="49" r="2" fill="#3A332B"/>
      <ellipse cx="50" cy="65" rx="10" ry="7" fill="#EFDCC0"/>
      <path d="M46 64q4 4 8 0" fill="none" stroke="#9C8A6E" stroke-width="1.8" stroke-linecap="round"/>`,
    cobra: `${SHADOW}
      <path d="M50 17c-21 0-32 17-32 36 0 12 8 21 17 23h30c9-2 17-11 17-23 0-19-11-36-32-36z" fill="#6DBB72" stroke="#4C9857" stroke-width="2"/>
      <path d="M50 28c-14 0-21 12-21 25 0 8 5 13 10 15h22c5-2 10-7 10-15 0-13-7-25-21-25z" fill="#93D296"/>
      <circle cx="30" cy="50" r="3.4" fill="#4C9857" opacity=".75"/><circle cx="70" cy="50" r="3.4" fill="#4C9857" opacity=".75"/>
      <ellipse cx="50" cy="60" rx="15" ry="14" fill="#5FAE6B" stroke="#4C9857" stroke-width="2"/>
      <ellipse cx="43" cy="56" rx="5" ry="4.4" fill="#FFF7D6"/><rect x="42" y="53" width="2" height="6" rx="1" fill="#33372B"/>
      <ellipse cx="57" cy="56" rx="5" ry="4.4" fill="#FFF7D6"/><rect x="56" y="53" width="2" height="6" rx="1" fill="#33372B"/>
      <path d="M50 72v8m0 0-6 5m6-5 6 5" fill="none" stroke="#E4574C" stroke-width="2.4" stroke-linecap="round"/>`,
    trex: `${SHADOW}
      <path d="M21 44c0-15 12-26 29-26s29 11 29 26c0 6-3 11-6 15l7 8c2 3 0 6-4 6H34c-8 0-13-6-13-14z" fill="#74BE79" stroke="#4E9858" stroke-width="2"/>
      <path d="M28 61h52c-1 9-8 15-19 15H44c-10 0-15-6-16-15z" fill="#5DA664" stroke="#4E9858" stroke-width="1.5"/>
      <path d="M34 61l4 7 4-7zM46 61l4 7 4-7zM58 61l4 7 4-7zM70 61l4 7 4-7z" fill="#FFFCF0"/>
      <path d="M25 40l-7-7 1 13z" fill="#5DA664"/>
      <circle cx="59" cy="41" r="6" fill="#FFFCE8"/><circle cx="60" cy="41" r="2.6" fill="#33372B"/>
      <path d="M52 33q8-5 15 1" fill="none" stroke="#4E9858" stroke-width="3" stroke-linecap="round"/>
      <circle cx="75" cy="49" r="2.2" fill="#3F7E48"/>`,
    dragon: `${SHADOW}
      <path d="M34 30 24 11c-1-3 2-5 4-3l15 17z" fill="#F0C46A" stroke="#D6A747" stroke-width="1.5"/>
      <path d="M66 30 76 11c1-3-2-5-4-3L57 25z" fill="#F0C46A" stroke="#D6A747" stroke-width="1.5"/>
      <path d="M25 42l-9-6 2 13zM75 42l9-6-2 13z" fill="#7D5CC4"/>
      <path d="M25 45c0-16 11-27 25-27s25 11 25 27c0 10-5 16-10 20l6 9c2 3 0 6-4 6H34c-5 0-9-4-9-9z" fill="#9B7AE0" stroke="#7A58C0" stroke-width="2"/>
      <path d="M30 31l5 8 5-8M60 31l5 8 5-8" fill="none" stroke="#B795EF" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="50" cy="66" rx="16" ry="10" fill="#B795EF" stroke="#9A76DA" stroke-width="1.5"/>
      <ellipse cx="41" cy="49" rx="5.4" ry="4.6" fill="#FFF3C4"/><rect x="40" y="46" width="2.2" height="6.4" rx="1.1" fill="#3B2B57"/>
      <ellipse cx="59" cy="49" rx="5.4" ry="4.6" fill="#FFF3C4"/><rect x="58" y="46" width="2.2" height="6.4" rx="1.1" fill="#3B2B57"/>
      <circle cx="43" cy="64" r="2" fill="#7A58C0"/><circle cx="57" cy="64" r="2" fill="#7A58C0"/>
      <circle cx="78" cy="60" r="3.4" fill="#FFB45C" opacity=".85"/><circle cx="85" cy="53" r="2.2" fill="#FFB45C" opacity=".6"/>`
  };

  const EGG_STYLE = {
    surprise: {
      light: '#CDEDD9', base: '#7FCBA8', line: '#58A47F',
      decor: '<circle cx="33" cy="40" r="3.4" fill="#fff" opacity=".6"/><circle cx="68" cy="36" r="2.6" fill="#fff" opacity=".55"/><circle cx="72" cy="62" r="3.2" fill="#fff" opacity=".5"/><circle cx="29" cy="62" r="2.4" fill="#fff" opacity=".55"/><text x="50" y="70" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" opacity=".92" font-family="Fredoka, sans-serif">?</text>'
    },
    cobra: {
      light: '#D5EBAD', base: '#79B75A', line: '#528A3D',
      decor: '<path d="M20 46l10-7 10 7 10-7 10 7 10-7" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" opacity=".38"/><path d="M26 66a9 9 0 0 1 18 0M48 66a9 9 0 0 1 18 0" fill="none" stroke="#E9F5CE" stroke-width="3" opacity=".5"/>'
    },
    trex: {
      light: '#F8DCA6', base: '#DEA24E', line: '#B17A31',
      decor: '<path d="M28 36l6-10 6 10zM48 30l6-10 6 10zM66 36l6-10 6 10z" fill="#FFF3D6" opacity=".7"/><circle cx="36" cy="59" r="3.2" fill="#FFF3D6" opacity=".65"/><circle cx="64" cy="59" r="3.2" fill="#FFF3D6" opacity=".65"/>'
    },
    dragon: {
      light: '#D3BFF3', base: '#8E6BD1', line: '#684BAC',
      decor: '<path d="M26 50a10 10 0 0 1 20 0M46 50a10 10 0 0 1 20 0M36 66a10 10 0 0 1 20 0" fill="none" stroke="#F6E2A6" stroke-width="3" opacity=".65"/><path d="M50 14c7 9 9 14 5 18-4 4-10 1-9-5 1-4 3-8 4-13z" fill="#FFD479"/>'
    }
  };

  function animalSvg(id, extraClass) {
    const animal = ANIMAL_BY_ID[id] || ANIMALS[0];
    return `<svg class="animal-svg ${extraClass || ''}" viewBox="0 0 100 100" role="img" aria-label="${esc(animal.name)}">${ART[id] || ART.chicken}</svg>`;
  }

  function eggSvg(kind, cracked) {
    const style = EGG_STYLE[kind] || EGG_STYLE.surprise;
    return `<svg class="egg-svg ${cracked ? 'is-cracked' : ''}" viewBox="0 0 100 100" aria-hidden="true">
      <defs><linearGradient id="egg-grad-${kind}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${style.light}"/><stop offset="1" stop-color="${style.base}"/>
      </linearGradient></defs>
      <ellipse cx="50" cy="92" rx="27" ry="4" fill="rgba(18,28,22,.14)"/>
      <g class="egg-body">
        <path d="M50 9C31 9 17 39 17 60c0 20 15 32 33 32s33-12 33-32C83 39 69 9 50 9z" fill="url(#egg-grad-${kind})" stroke="${style.line}" stroke-width="2"/>
        <g class="egg-decor">${style.decor}</g>
        <path class="egg-crack" d="M20 55l11-8 9 9 10-9 10 9 10-8 10 7" fill="none" stroke="#FFFDF4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`;
  }

  /* ---------- Animal voices (synthesised with Web Audio; no audio files) ----------
     Each species gets its own little cry, built from oscillators and shaped
     noise. Using the shared audio() helper means the header Sound toggle and
     browser autoplay rules are respected automatically. */

  const SOUND_WORDS = {
    chicken: 'Cluck cluck!', duck: 'Quack quack!', rabbit: 'Sniff sniff!',
    sheep: 'Baa!', pig: 'Oink oink!', cow: 'Moooo!', goat: 'Meeeh!',
    cobra: 'Hissss!', trex: 'ROAR!', dragon: 'RRROOAR!'
  };
  const SOUND_OFF_TEXT = 'Sound is off — tap Sound in the header to hear the animals.';

  let noiseBuffer = null;
  let hintTimer = null;
  let medleyTimers = [];

  function getNoise(ctx) {
    if (!noiseBuffer || noiseBuffer.sampleRate !== ctx.sampleRate) {
      const length = Math.floor(ctx.sampleRate * 1.5);
      noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
  }

  function envelope(ctx, at, dur, peak, attack) {
    const gain = ctx.createGain();
    const rise = Math.min(attack || 0.02, dur / 2);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + rise);
    gain.gain.setValueAtTime(peak, at + Math.max(rise, dur * 0.65));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    return gain;
  }

  function filterFor(ctx, spec, at, dur) {
    const filter = ctx.createBiquadFilter();
    filter.type = spec.type || 'bandpass';
    filter.frequency.setValueAtTime(spec.freq || 900, at);
    if (spec.endFreq) filter.frequency.exponentialRampToValueAtTime(spec.endFreq, at + dur);
    filter.Q.value = spec.q == null ? 1 : spec.q;
    return filter;
  }

  /* One pitched cry with optional pitch slide and vibrato. */
  function cry(ctx, at, o) {
    const dur = o.dur || 0.2;
    const osc = ctx.createOscillator();
    osc.type = o.type || 'sawtooth';
    const f1 = o.f1 == null ? o.f0 : o.f1;
    osc.frequency.setValueAtTime(o.f0, at);
    if (f1 !== o.f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + dur * (o.slide || 1));
    if (o.vibrato) {
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = o.vibrato.rate || 18;
      depth.gain.value = o.vibrato.depth || 10;
      lfo.connect(depth);
      depth.connect(osc.frequency);
      lfo.start(at);
      lfo.stop(at + dur + 0.04);
    }
    let tail = osc;
    if (o.filter) {
      const filter = filterFor(ctx, o.filter, at, dur);
      osc.connect(filter);
      tail = filter;
    }
    const gain = envelope(ctx, at, dur, o.gain || 0.045, o.attack);
    tail.connect(gain);
    gain.connect(ctx.destination);
    osc.start(at);
    osc.stop(at + dur + 0.04);
  }

  /* A burst of shaped noise — breath, hiss, snort or rumble. */
  function rush(ctx, at, o) {
    const dur = o.dur || 0.2;
    const src = ctx.createBufferSource();
    src.buffer = getNoise(ctx);
    src.loop = true;
    const filter = filterFor(ctx, o.filter || { type: 'bandpass', freq: 1200, q: 0.8 }, at, dur);
    const gain = envelope(ctx, at, dur, o.gain || 0.025, o.attack || 0.04);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(at, Math.random() * 0.4);
    src.stop(at + dur + 0.04);
  }

  const VOICES = {
    chicken(ctx, at) {
      cry(ctx, at, { type: 'square', f0: 950, f1: 430, dur: 0.09, gain: 0.04, filter: { type: 'bandpass', freq: 1250, q: 1.1 } });
      cry(ctx, at + 0.13, { type: 'square', f0: 1020, f1: 480, dur: 0.08, gain: 0.036, filter: { type: 'bandpass', freq: 1350, q: 1.1 } });
      rush(ctx, at, { dur: 0.05, gain: 0.012, filter: { type: 'highpass', freq: 2400, q: 0.7 } });
    },
    duck(ctx, at) {
      [0, 0.24].forEach((offset, i) => {
        const f = i ? 285 : 310;
        cry(ctx, at + offset, { type: 'sawtooth', f0: f, f1: f * 0.62, dur: 0.17, gain: 0.05, filter: { type: 'bandpass', freq: 850, q: 0.9 } });
        rush(ctx, at + offset, { dur: 0.12, gain: 0.016, filter: { type: 'bandpass', freq: 1500, q: 0.6 } });
      });
    },
    rabbit(ctx, at) {
      cry(ctx, at, { type: 'sine', f0: 1500, f1: 980, dur: 0.07, gain: 0.022 });
      cry(ctx, at + 0.12, { type: 'sine', f0: 1600, f1: 1050, dur: 0.06, gain: 0.02 });
      rush(ctx, at + 0.03, { dur: 0.18, gain: 0.01, filter: { type: 'bandpass', freq: 2600, q: 1.2 } });
    },
    sheep(ctx, at) {
      cry(ctx, at, { type: 'sawtooth', f0: 250, f1: 205, dur: 0.52, gain: 0.05, vibrato: { rate: 16, depth: 13 }, filter: { type: 'bandpass', freq: 760, q: 1.5 } });
      rush(ctx, at, { dur: 0.45, gain: 0.012, filter: { type: 'bandpass', freq: 900, q: 0.7 } });
    },
    pig(ctx, at) {
      [0, 0.18].forEach((offset) => {
        cry(ctx, at + offset, { type: 'sawtooth', f0: 190, f1: 115, dur: 0.13, gain: 0.055, vibrato: { rate: 28, depth: 14 }, filter: { type: 'lowpass', freq: 900, q: 1 } });
        rush(ctx, at + offset, { dur: 0.1, gain: 0.02, filter: { type: 'bandpass', freq: 620, q: 0.7 } });
      });
    },
    cow(ctx, at) {
      cry(ctx, at, { type: 'triangle', f0: 132, f1: 96, dur: 0.78, gain: 0.06, vibrato: { rate: 5, depth: 4 }, filter: { type: 'lowpass', freq: 520, q: 0.8 } });
      cry(ctx, at + 0.02, { type: 'sine', f0: 264, f1: 190, dur: 0.74, gain: 0.022, filter: { type: 'lowpass', freq: 700, q: 0.7 } });
      rush(ctx, at + 0.04, { dur: 0.5, gain: 0.012, filter: { type: 'lowpass', freq: 380, q: 0.7 } });
    },
    goat(ctx, at) {
      cry(ctx, at, { type: 'sawtooth', f0: 390, f1: 285, dur: 0.46, gain: 0.048, vibrato: { rate: 24, depth: 26 }, filter: { type: 'bandpass', freq: 1050, q: 1.4 } });
      rush(ctx, at, { dur: 0.3, gain: 0.01, filter: { type: 'highpass', freq: 1800, q: 0.7 } });
    },
    cobra(ctx, at) {
      rush(ctx, at, { dur: 0.78, gain: 0.055, attack: 0.18, filter: { type: 'highpass', freq: 1900, endFreq: 3200, q: 0.6 } });
      cry(ctx, at + 0.12, { type: 'sine', f0: 160, f1: 120, dur: 0.55, gain: 0.018, filter: { type: 'lowpass', freq: 300, q: 0.6 } });
    },
    trex(ctx, at) {
      cry(ctx, at, { type: 'sawtooth', f0: 96, f1: 46, dur: 1.0, gain: 0.075, vibrato: { rate: 7, depth: 6 }, filter: { type: 'lowpass', freq: 340, endFreq: 180, q: 2.4 } });
      cry(ctx, at, { type: 'sine', f0: 58, f1: 38, dur: 1.0, gain: 0.04 });
      rush(ctx, at + 0.02, { dur: 0.85, gain: 0.03, attack: 0.08, filter: { type: 'lowpass', freq: 500, endFreq: 220, q: 1 } });
    },
    dragon(ctx, at) {
      cry(ctx, at, { type: 'sawtooth', f0: 110, f1: 44, dur: 1.05, gain: 0.07, vibrato: { rate: 6, depth: 7 }, filter: { type: 'lowpass', freq: 420, endFreq: 200, q: 2 } });
      rush(ctx, at + 0.04, { dur: 0.9, gain: 0.03, attack: 0.1, filter: { type: 'lowpass', freq: 900, endFreq: 300, q: 0.8 } });
      cry(ctx, at + 0.35, { type: 'sine', f0: 320, f1: 980, dur: 0.5, gain: 0.024, filter: { type: 'bandpass', freq: 900, endFreq: 2400, q: 1.2 } });
      [523, 659, 784].forEach((f, i) => cry(ctx, at + 0.62 + i * 0.09, { type: 'sine', f0: f, dur: 0.22, gain: 0.018 }));
    }
  };

  function playAnimal(id, delay) {
    const ctx = (typeof audio === 'function') ? audio() : null;
    if (!ctx || !VOICES[id]) return false;
    try { VOICES[id](ctx, ctx.currentTime + 0.02 + (delay || 0)); return true; }
    catch (error) { return false; }
  }

  function soundHint() {
    if (typeof soundIsOn === 'function' && soundIsOn()) return;
    const hint = document.getElementById('farm-sound-hint');
    if (!hint) return;
    hint.hidden = false;
    window.clearTimeout(hintTimer);
    hintTimer = window.setTimeout(() => { hint.hidden = true; }, 2800);
  }

  function clearMedley() {
    medleyTimers.forEach((timer) => window.clearTimeout(timer));
    medleyTimers = [];
  }

  /* A little hop plus a speech bubble so a quiet device still gives feedback. */
  function speak(element, id, delayMs) {
    window.setTimeout(() => {
      if (!element || !document.contains(element)) return;
      const paddock = element.closest('.paddock');
      const old = element.querySelector('.animal-speech');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      element.classList.remove('is-speaking');
      void element.offsetWidth;
      element.classList.add('is-speaking');
      if (paddock) paddock.classList.add('is-talking');
      const bubble = document.createElement('span');
      bubble.className = 'animal-speech';
      bubble.textContent = SOUND_WORDS[id] || 'Hi!';
      element.appendChild(bubble);
      window.setTimeout(() => {
        element.classList.remove('is-speaking');
        if (bubble.parentNode) bubble.parentNode.removeChild(bubble);
        if (paddock && !paddock.querySelector('.animal-speech')) paddock.classList.remove('is-talking');
      }, 900);
    }, delayMs || 0);
  }

  function hearFarm() {
    const state = readState();
    const ids = ANIMALS.filter((a) => (state.animals[a.id] || 0) > 0).map((a) => a.id);
    const hint = document.getElementById('farm-sound-hint');
    if (!ids.length) {
      if (hint) {
        hint.textContent = 'Hatch an egg first — then your animals will have something to say.';
        hint.hidden = false;
        window.clearTimeout(hintTimer);
        hintTimer = window.setTimeout(() => { hint.hidden = true; hint.textContent = SOUND_OFF_TEXT; }, 2600);
      }
      return;
    }
    soundHint();
    clearMedley();
    const gap = 0.62;
    ids.forEach((id, i) => {
      const delay = i * gap;
      playAnimal(id, delay);
      const element = document.querySelector('.paddock-animal[data-animal-sound="' + id + '"]');
      if (element) medleyTimers.push(window.setTimeout(() => speak(element, id, 0), delay * 1000));
    });
    const button = document.querySelector('[data-hear-farm]');
    if (button) {
      button.disabled = true;
      button.textContent = 'Listening…';
      medleyTimers.push(window.setTimeout(() => {
        if (!document.contains(button)) return;
        button.disabled = false;
        button.textContent = 'Hear the farm';
      }, (ids.length * gap + 0.3) * 1000));
    }
  }

  /* Stable per-animal wander parameters: a hash of species + index, so a
     cloud sync re-render never makes the whole herd jump to new positions. */
  function roamVars(id, index) {
    let seed = 0;
    const key = id + '|' + index;
    for (let k = 0; k < key.length; k += 1) seed = (seed * 31 + key.charCodeAt(k)) >>> 0;
    const rand = (min, max) => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return min + (seed / 4294967296) * (max - min);
    };
    const dur = rand(8, 14).toFixed(2);
    const delay = (-rand(0, 12)).toFixed(2);
    const bob = rand(1.8, 3.2).toFixed(2);
    const bobDelay = (-rand(0, 3)).toFixed(2);
    const dx = Math.round(rand(4, 10));
    const dx2 = -Math.round(rand(4, 10));
    const dx3 = Math.round(rand(2, 7));
    const dy = -Math.round(rand(2, 6));
    const dy2 = -Math.round(rand(0, 4));
    const size = index % 2 ? 0.88 : 1;
    return `--roam:${dur}s;--roam-delay:${delay}s;--bob:${bob}s;--bob-delay:${bobDelay}s;--dx:${dx}px;--dy:${dy}px;--dx2:${dx2}px;--dy2:${dy2}px;--dx3:${dx3}px;--size:${size}`;
  }

  /* ---------- Home page entry card ---------- */

  function farmEntryHtml() {
    const { total, species, balance } = stats();
    return `<section class="farm-ui farm-entry" aria-label="Egg shop and farm">
      <div class="farm-entry-eggs" aria-hidden="true">${eggSvg('surprise')}${eggSvg('dragon')}</div>
      <div class="farm-entry-copy">
        <span class="eyebrow">Your reward farm</span>
        <h3>Turn your points into animals</h3>
        <p>Swap points for eggs, crack them open and fill all ten paddocks. <strong>${species}/10</strong> species found · <strong>${total}</strong> animal${total === 1 ? '' : 's'} on the farm · <strong>${balance.toLocaleString()}</strong> points to spend.</p>
      </div>
      <div class="farm-entry-actions">
        <button class="primary-button" data-open-shop type="button">Egg shop</button>
        <button class="secondary-button" data-open-farm type="button">My farm</button>
      </div>
    </section>`;
  }

  /* ---------- Shop view ---------- */

  function renderShop(notice) {
    const root = appRoot();
    if (!root) return;
    const { total, species, balance } = stats();

    const cards = EGGS.map((egg) => {
      const affordable = balance >= egg.price;
      const poolPreview = egg.id === 'surprise'
        ? `<div class="egg-pool" aria-label="Seven possible animals">${COMMON_IDS.map((id) => `<span class="egg-pool-item">${animalSvg(id, 'animal-svg--tiny')}</span>`).join('')}</div>`
        : `<div class="egg-pool egg-pool--single">${animalSvg(egg.pool[0], 'animal-svg--tiny')}<span>Guaranteed ${esc(ANIMAL_BY_ID[egg.pool[0]].name)}</span></div>`;
      return `<article class="egg-card rarity-${egg.rarity}">
        <div class="egg-card-art">${eggSvg(egg.id)}</div>
        <div class="egg-card-body">
          <span class="rarity-chip rarity-${egg.rarity}">${RARITY[egg.rarity].label}</span>
          <h3>${esc(egg.name)}</h3>
          <p class="egg-tagline">${esc(egg.tagline)}</p>
          ${poolPreview}
          <div class="egg-card-foot">
            <span class="egg-price"><span class="points-star" aria-hidden="true">★</span>${egg.price.toLocaleString()}</span>
            <button class="primary-button egg-buy" data-buy-egg="${egg.id}" type="button" ${affordable ? '' : 'disabled'}>${affordable ? 'Buy &amp; hatch' : 'Not enough points'}</button>
          </div>
          ${affordable ? '' : `<p class="egg-need">${(egg.price - balance).toLocaleString()} more points needed</p>`}
        </div>
      </article>`;
    }).join('');

    root.innerHTML = `<div class="farm-ui shop-view">
      <button class="back-link" data-back-practice type="button">← Back to practice</button>
      <section class="farm-hero">
        <div class="farm-hero-copy">
          <span class="eyebrow">Points → eggs → animals</span>
          <h2>The egg shop</h2>
          <p>Earn points by beating your best score on any part, then swap them for an egg. Crack it open and the animal inside moves into your farm.</p>
        </div>
        <div class="balance-card">
          <span class="balance-label">Points to spend</span>
          <strong><span class="points-star" aria-hidden="true">★</span> ${balance.toLocaleString()}</strong>
          <span class="balance-sub">${species}/10 species · ${total} animal${total === 1 ? '' : 's'} on your farm</span>
        </div>
      </section>
      ${notice ? `<div class="farm-notice ${notice.kind === 'error' ? 'is-error' : ''}" role="status">${esc(notice.text)}</div>` : ''}
      <section class="egg-grid" aria-label="Eggs for sale">${cards}</section>
      <section class="farm-howto">
        <h3>How the farm works</h3>
        <ol>
          <li>Beat your best score to earn points. Your earned total never goes down.</li>
          <li>Buy an egg. The 500-point surprise egg holds one of seven common animals at random.</li>
          <li>Cobra, T-Rex and Dragon eggs always hatch that exact animal — and cost more because they are rare.</li>
          <li>Every species has its own paddock. Collect all ten to complete your farm.</li>
        </ol>
      </section>
      <div class="farm-toolbar farm-toolbar--end">
        <button class="primary-button" data-open-farm type="button">Open my farm</button>
        <button class="secondary-button" data-back-practice type="button">Earn more points</button>
      </div>
    </div>`;
  }

  /* ---------- Farm view ---------- */

  const HERD_LAYOUT = { 1: [50], 2: [32, 68], 3: [22, 50, 78], 4: [16, 38, 62, 84] };
  const HERD_DEPTH = [10, 14, 8, 12];

  function paddockHtml(animal, index, state) {
    const count = state.animals[animal.id] || 0;
    const shown = Math.min(count, 4);
    let herd = '';
    if (count) {
      const positions = HERD_LAYOUT[shown] || HERD_LAYOUT[4];
      herd = Array.from({ length: shown }, (_, i) => {
        const label = `Hear the ${esc(animal.name)}`;
        return `<button class="paddock-animal" type="button" data-animal-sound="${animal.id}" aria-label="${label}" title="${label} — ${esc(SOUND_WORDS[animal.id])}" style="--x:${positions[i]}%;--y:${HERD_DEPTH[i]}px;${roamVars(animal.id, i)}"><span class="animal-inner">${animalSvg(animal.id)}</span></button>`;
      }).join('');
      if (count > shown) herd += `<span class="paddock-more">+${count - shown}</span>`;
    } else {
      herd = '<span class="paddock-unknown" aria-hidden="true">?</span>';
    }
    return `<section class="paddock rarity-${animal.rarity} ${count ? '' : 'is-empty'}" aria-label="${esc(animal.name)} paddock, ${count} animal${count === 1 ? '' : 's'}">
      <div class="paddock-scene">
        <span class="paddock-num">Paddock ${String(index + 1).padStart(2, '0')}</span>
        <div class="paddock-herd">${herd}</div>
        <span class="paddock-grass" aria-hidden="true"></span>
      </div>
      <div class="paddock-info">
        <div class="paddock-title-row">
          <h3>${esc(animal.name)}</h3>
          <span class="rarity-chip rarity-${animal.rarity}">${RARITY[animal.rarity].label}</span>
        </div>
        <p class="paddock-blurb">${count ? esc(animal.blurb) : 'Not discovered yet'}</p>
        <div class="paddock-foot">
          <span class="paddock-count">${count ? `× ${count}` : '0 animals'}</span>
          <span class="paddock-from">${esc(RARITY[animal.rarity].note)}</span>
        </div>
      </div>
    </section>`;
  }

  function renderFarm() {
    const root = appRoot();
    if (!root) return;
    clearMedley();
    const { state, total, species, balance } = stats();
    const last = state.lastHatch && ANIMAL_BY_ID[state.lastHatch.id];

    root.innerHTML = `<div class="farm-ui farm-view">
      <button class="back-link" data-back-practice type="button">← Back to practice</button>
      <section class="farm-hero farm-hero--farm">
        <div class="farm-hero-copy">
          <span class="eyebrow">Ten paddocks · ten species</span>
          <h2>My farm</h2>
          <p>Every animal you hatch lives here and wanders around its field. Tap an animal to hear it, or play the whole farm chorus.</p>
        </div>
        <div class="balance-card balance-card--farm">
          <span class="balance-label">Collection</span>
          <strong>${species}<span class="balance-of">/10</span></strong>
          <span class="balance-sub">${total} animal${total === 1 ? '' : 's'} · ${balance.toLocaleString()} points to spend</span>
          <div class="collection-track" role="progressbar" aria-valuenow="${species}" aria-valuemin="0" aria-valuemax="10" aria-label="Species discovered"><div class="collection-fill" style="width:${species * 10}%"></div></div>
        </div>
      </section>
      ${last ? `<section class="arrival-card" aria-label="Newest arrival">
        <div class="arrival-art">${animalSvg(last.id, 'animal-svg--small')}</div>
        <div><span class="arrival-label">Newest arrival</span><strong>${esc(last.name)}</strong><p>${esc(last.blurb)}</p></div>
        <button class="secondary-button" data-open-shop type="button">Hatch another</button>
      </section>` : ''}
      <div class="farm-toolbar">
        <button class="primary-button" data-open-shop type="button">Visit the egg shop</button>
        <button class="secondary-button" data-hear-farm type="button">Hear the farm</button>
        <button class="secondary-button" data-back-practice type="button">Earn more points</button>
      </div>
      <p class="farm-sound-hint" id="farm-sound-hint" role="status" hidden>${esc(SOUND_OFF_TEXT)}</p>
      <section class="paddock-grid" aria-label="Your ten animal paddocks">${ANIMALS.map((a, i) => paddockHtml(a, i, state)).join('')}</section>
    </div>`;
  }

  /* ---------- Buying + hatching ---------- */

  function buyEgg(eggId) {
    const egg = EGG_BY_ID[eggId];
    if (!egg) return;
    const balance = getBalance();
    if (balance < egg.price) {
      toneSafe(230, 0, 0.12, { type: 'triangle', endFrequency: 170, gain: 0.035 });
      renderShop({ kind: 'error', text: `You need ${(egg.price - balance).toLocaleString()} more points for a ${egg.name}. Practise a part to earn more.` });
      return;
    }

    const state = readState();
    const pool = egg.pool;
    const animalId = pool[Math.floor(Math.random() * pool.length)];
    const wasNew = !state.animals[animalId];
    state.animals[animalId] = (state.animals[animalId] || 0) + 1;
    state.lastHatch = { id: animalId, at: Date.now() };
    state.updatedAt = Date.now();
    writeState(state);
    refreshChip();
    pushToCloud();

    hatch = { egg, animal: ANIMAL_BY_ID[animalId], wasNew, stage: 'egg' };
    toneSafe(520, 0, 0.09, { type: 'triangle', endFrequency: 700, gain: 0.03 });
    toneSafe(700, 0.09, 0.1, { type: 'sine', gain: 0.024 });
    showHatch();
  }

  function closeHatch(keepHatch) {
    if (hatchOverlay && hatchOverlay.parentNode) hatchOverlay.parentNode.removeChild(hatchOverlay);
    hatchOverlay = null;
    if (!keepHatch) hatch = null;
  }

  function hatchAction(action) {
    if (action === 'crack') {
      if (!hatch || hatch.stage !== 'egg') return;
      hatch.stage = 'cracking';
      toneSafe(180, 0, 0.1, { type: 'square', gain: 0.02 });
      toneSafe(320, 0.07, 0.08, { type: 'triangle', endFrequency: 480, gain: 0.03 });
      const card = hatchOverlay && hatchOverlay.querySelector('.hatch-card');
      if (card) card.classList.add('is-cracking');
      window.setTimeout(() => {
        if (!hatch || hatch.stage !== 'cracking') return;
        hatch.stage = 'reveal';
        if (hatch.animal.rarity === 'legendary') {
          [523, 659, 784, 1047].forEach((f, i) => toneSafe(f, i * 0.09, 0.2, { type: 'sine', gain: 0.045 }));
        } else {
          chime();
        }
        playAnimal(hatch.animal.id, 0.2);
        renderHatch();
      }, 340);
      return;
    }
    if (action === 'farm') { closeHatch(); if (typeof openFarm === 'function') openFarm(); return; }
    if (action === 'shop') { closeHatch(); if (typeof openShop === 'function') openShop(); return; }
    if (action === 'close') { closeHatch(); refreshIfOpen(); return; }
  }

  function renderHatch() {
    if (!hatchOverlay || !hatch) return;
    const { egg, animal, wasNew, stage } = hatch;
    const revealed = stage === 'reveal';
    hatchOverlay.innerHTML = `<div class="hatch-backdrop" data-hatch="close"></div>
      <div class="hatch-card rarity-${animal.rarity}" role="dialog" aria-modal="true" aria-label="${revealed ? `${animal.name} hatched` : 'Crack your egg'}">
        ${revealed ? '' : `<button class="hatch-close" data-hatch="close" type="button" aria-label="Close">×</button>`}
        <span class="eyebrow">${revealed ? 'A new arrival' : 'Fresh from the shop'}</span>
        <h2>${revealed ? esc(animal.name) : esc(egg.name)}</h2>
        <div class="hatch-stage ${revealed ? 'is-revealed' : ''}">
          ${revealed ? `<div class="hatch-animal">${animalSvg(animal.id, 'animal-svg--hatch')}</div>` : eggSvg(egg.id, false)}
        </div>
        ${revealed
          ? `<p class="hatch-text">${wasNew ? `<strong class="hatch-new">New species!</strong> ` : ''}${esc(animal.blurb)} ${wasNew ? '' : `You now have ${(readState().animals[animal.id] || 0)} ${esc(animal.name)}s.`}</p>`
          : '<p class="hatch-text">Something is moving inside… tap the button to crack it open.</p>'}
        ${revealed
          ? `<div class="hatch-actions"><button class="primary-button" data-hatch="farm" type="button">See my farm</button><button class="secondary-button" data-hatch="shop" type="button">Hatch another</button><button class="ghost-button" data-hatch="close" type="button">Close</button></div>`
          : '<button class="primary-button hatch-crack" data-hatch="crack" type="button">Tap to crack the egg</button>'}
      </div>`;
    const focusTarget = hatchOverlay.querySelector('.hatch-crack, .hatch-actions .primary-button');
    if (focusTarget) focusTarget.focus();
  }

  function showHatch() {
    closeHatch(true);
    hatchOverlay = document.createElement('div');
    hatchOverlay.className = 'farm-ui hatch-overlay';
    hatchOverlay.addEventListener('click', (event) => {
      const button = event.target.closest('[data-hatch]');
      if (button) hatchAction(button.dataset.hatch);
    });
    document.body.appendChild(hatchOverlay);
    renderHatch();
  }

  /* Delegated so the buttons survive every re-render and cloud sync. */
  document.addEventListener('click', (event) => {
    const animal = event.target.closest('[data-animal-sound]');
    if (animal) {
      const id = animal.dataset.animalSound;
      if (!ANIMAL_BY_ID[id]) return;
      playAnimal(id, 0);
      speak(animal, id, 0);
      soundHint();
      return;
    }
    if (event.target.closest('[data-hear-farm]')) hearFarm();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hatchOverlay) { closeHatch(); refreshIfOpen(); }
  });

  /* Called after a cloud sync changed local data. Never interrupt a hatch. */
  function refreshIfOpen() {
    if (hatchOverlay) return;
    refreshChip();
    if (document.querySelector('.shop-view')) renderShop();
    else if (document.querySelector('.farm-view')) renderFarm();
  }

  window.ExamFarm = {
    FARM_KEY,
    ANIMALS,
    EGGS,
    getBalance,
    spentPoints,
    readState,
    writeState,
    stats,
    mergeStates,
    farmEntryHtml,
    animalSvg,
    eggSvg,
    renderShop,
    renderFarm,
    buyEgg,
    refreshIfOpen,
    playAnimal,
    hearFarm,
    SOUND_WORDS,
    VOICES,
    roamVars
  };
})();
