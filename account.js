/* Student accounts: optional sign-in plus cloud progress sync.
   Plain HTML project, so the SDK is loaded from its CDN global build.
   Two ways in: one-tap WorkBuddy OAuth, or an email one-time code.
   Both are optional — guest practice always works. No passwords are ever
   collected, stored or sent. */
(function () {
  'use strict';

  /* Values returned by workbuddy_cloud_service as publicConfig. Safe for front-end code. */
  const publicConfig = {
    endpoint: 'https://cambridge-exam-practice.app.workbuddy.host',
    oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
    publishableKey: 'wbpk_LrL3eJ1UjKH1KgwEnA2vQZ_Sg77Z8M7TNGJzQhpdWtxShaILxZ191QO'
  };

  const TABLE = 'student_progress';
  const POINTS_KEY = 'exam-practice-points-v1';
  const PROGRESS_KEY_PATTERN = /-practice-progress-v1:/;
  const OFFICIAL_ORIGIN = new URL(publicConfig.endpoint).origin;

  let cloud = null;
  let session = null;
  let syncState = 'idle';
  let syncText = 'Progress is stored on this device';
  let pendingKeys = [];
  let pushTimer = null;
  let overlay = null;
  let busy = false;
  let message = '';
  let messageKind = 'info';
  let pendingOtp = null;
  let taskChain = Promise.resolve();

  /* Run cloud writes one at a time so two devices or a quick double-click never race. */
  function enqueue(task) {
    const run = taskChain.then(task, task).catch(() => {});
    taskChain = run;
    return run;
  }

  const api = {
    onChange: null,
    isSignedIn: () => Boolean(session),
    statusText: () => syncText,
    statusState: () => syncState,
    open: () => openModal(),
    afterLocalSave: (scopeKey) => queuePush(scopeKey ? [scopeKey] : []),
    afterReset: (scopeKey) => deleteScope(scopeKey),
    refresh: () => (session ? syncFromCloud() : Promise.resolve())
  };
  window.ExamAccount = api;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function onOfficialOrigin() {
    return location.origin === OFFICIAL_ORIGIN;
  }

  function friendly(error) {
    if (!error) return 'Something went wrong. Please try again.';
    const kind = error.kind || '';
    if (kind === 'network' || kind === 'backend-unavailable') return 'Connection problem — check your internet and try again.';
    if (kind === 'unauthenticated' || kind === 'invalid_grant') return 'Your session expired. Please sign in again.';
    if (error.code === '42501') return 'You do not have permission to save this progress.';
    if (error.code === '42P01') return 'Saving is not set up yet. Please tell your teacher.';
    return error.message || 'Something went wrong. Please try again.';
  }

  /* OAuth-specific wording: a disabled provider switch is a setup issue, not a student error. */
  function loginError(error) {
    const text = (error && error.message) || '';
    if (/未打开|未开启|not enabled|login.*(disabled|switch)/i.test(text)) {
      return 'Sign-in is not switched on yet — please tell your teacher.';
    }
    if (error && (error.kind === 'unimplemented' || error.kind === 'invalid-request')) {
      return 'Sign-in is not available here. Please open the official site.';
    }
    return friendly(error);
  }

  /* ---------- Local storage helpers (local cache of cloud state) ---------- */

  function readLocal(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (error) { return {}; }
  }

  function writeLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* storage may be blocked */ }
  }

  function getLocalPoints() {
    try { return Math.max(0, Number(localStorage.getItem(POINTS_KEY)) || 0); } catch (error) { return 0; }
  }

  function setLocalPoints(value) {
    try { localStorage.setItem(POINTS_KEY, String(Math.max(0, Number(value) || 0))); } catch (error) { /* blocked */ }
  }

  function localScopeKeys() {
    const keys = [];
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && PROGRESS_KEY_PATTERN.test(key)) keys.push(key);
      }
    } catch (error) { /* storage may be blocked */ }
    return keys;
  }

  /* Merge two progress snapshots so neither device loses work. */
  function mergeProgress(local, remote) {
    const out = Object.assign({}, local || {});
    Object.keys(remote || {}).forEach((id) => {
      const a = out[id] || {};
      const b = remote[id] || {};
      out[id] = {
        best: Math.max(a.best || 0, b.best || 0),
        total: Math.max(a.total || 0, b.total || 0),
        attempts: Math.max(a.attempts || 0, b.attempts || 0),
        perfectBonus: Boolean(a.perfectBonus || b.perfectBonus),
        lastDate: (a.lastDate || '') > (b.lastDate || '') ? a.lastDate : (b.lastDate || a.lastDate || '')
      };
    });
    return out;
  }

  /* ---------- Cloud data access (auth-gated) ---------- */

  async function saveScope(key, payload) {
    const stamp = new Date().toISOString();
    const { data, error } = await cloud.database.from(TABLE)
      .update({ payload, updated_at: stamp })
      .eq('scope_key', key)
      .select('id');
    if (error) throw error;
    if (Array.isArray(data) && data.length) return;
    /* No own row matched — create one. owner_id comes from DEFAULT auth.uid(). */
    const created = await cloud.database.from(TABLE).insert({ scope_key: key, payload });
    if (!created.error) return;
    if (created.error.code === '23505') {
      /* Another tab or device created the row first; write into it now. */
      const retry = await cloud.database.from(TABLE)
        .update({ payload, updated_at: stamp })
        .eq('scope_key', key)
        .select('id');
      if (retry.error) throw retry.error;
      return;
    }
    throw created.error;
  }

  function setSync(state, text) {
    syncState = state;
    syncText = text;
    updateSyncUI();
    notifyChange();
  }

  function updateSyncUI() {
    const status = document.getElementById('account-sync-status');
    if (status) {
      status.textContent = syncText;
      status.className = `account-sync ${syncState}`;
    }
    const button = document.getElementById('account-button');
    if (button && session) button.title = `Account — ${syncText}`;
  }

  function notifyChange() {
    if (typeof updatePointsChip === 'function') updatePointsChip();
    if (api.onChange) { try { api.onChange(); } catch (error) { /* app may be mid-render */ } }
    else if (typeof renderHome === 'function' && (typeof currentPart === 'undefined' || !currentPart)) renderHome();
  }

  function queuePush(keys) {
    if (!session || !cloud) return;
    keys.forEach((key) => { if (pendingKeys.indexOf(key) < 0) pendingKeys.push(key); });
    if (pendingKeys.indexOf(POINTS_KEY) < 0) pendingKeys.push(POINTS_KEY);
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flushPending, 450);
  }

  function flushPending() {
    return enqueue(runFlush);
  }

  async function runFlush() {
    const keys = pendingKeys.slice();
    pendingKeys = [];
    if (!session || !cloud || !keys.length) return;
    setSync('syncing', 'Saving your progress…');
    try {
      for (const key of keys) {
        await saveScope(key, key === POINTS_KEY ? { points: getLocalPoints() } : readLocal(key));
      }
      setSync('saved', 'Progress saved to your account');
    } catch (error) {
      setSync('error', friendly(error));
    }
  }

  function deleteScope(key) {
    if (!session || !cloud || !key) return Promise.resolve();
    pendingKeys = pendingKeys.filter((item) => item !== key);
    return enqueue(async () => {
      try {
        const { error } = await cloud.database.from(TABLE).delete().eq('scope_key', key);
        if (error) throw error;
        setSync('saved', 'Progress saved to your account');
      } catch (error) {
        setSync('error', friendly(error));
      }
    });
  }

  function syncFromCloud() {
    return enqueue(runSync);
  }

  async function runSync() {
    /* Mandatory auth gate before any user-scoped database read. */
    const { data: active, error: sessionError } = await cloud.auth.getSession();
    if (sessionError || !active) {
      session = null;
      updateHeader();
      setSync('idle', 'Progress is stored on this device');
      return;
    }
    session = active;
    updateHeader();
    setSync('syncing', 'Loading your saved progress…');

    const { data, error } = await cloud.database.from(TABLE).select('scope_key, payload');
    if (error) { setSync('error', friendly(error)); return; }

    const remote = {};
    (Array.isArray(data) ? data : []).forEach((row) => {
      if (row && row.scope_key) remote[row.scope_key] = row.payload || {};
    });

    const keys = localScopeKeys().filter((key) => key !== POINTS_KEY);
    Object.keys(remote).forEach((key) => {
      if (key !== POINTS_KEY && keys.indexOf(key) < 0) keys.push(key);
    });

    const toPush = [];
    let localChanged = false;
    keys.forEach((key) => {
      const local = readLocal(key);
      const merged = mergeProgress(local, remote[key] || {});
      if (JSON.stringify(merged) !== JSON.stringify(local)) {
        writeLocal(key, merged);
        localChanged = true;
      }
      if (JSON.stringify(merged) !== JSON.stringify(remote[key] || {})) toPush.push([key, merged]);
    });

    const localPoints = getLocalPoints();
    const remotePoints = Math.max(0, Number((remote[POINTS_KEY] || {}).points) || 0);
    const points = Math.max(localPoints, remotePoints);
    if (points !== localPoints) { setLocalPoints(points); localChanged = true; }
    if (points !== remotePoints) toPush.push([POINTS_KEY, { points }]);

    try {
      for (const [key, payload] of toPush) await saveScope(key, payload);
      setSync('saved', 'Progress saved to your account');
    } catch (error) {
      setSync('error', friendly(error));
    }
    if (localChanged) notifyChange();
  }

  /* ---------- Account UI ---------- */

  /* OAuth supplies an optional display name; email sign-in supplies an address. */
  function userLabel() {
    const user = session && session.user ? session.user : {};
    return ((user.name || user.email || 'Student') + '').trim() || 'Student';
  }

  function accountInitials() {
    const user = session && session.user ? session.user : {};
    const name = (user.name || '').trim();
    if (name) return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
    const email = (user.email || '').trim();
    return email ? email.charAt(0).toUpperCase() : '★';
  }

  /* Tiny inline icons keep the sheet self-contained — no icon font or extra request. */
  const ICONS = {
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16 9.5"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.4-8A6 6 0 0 1 18 9.5a3.5 3.5 0 0 1 .5 7"/><path d="M12 12v6M9.5 15.5 12 18l2.5-2.5"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 4.6 4.6 1.9-4.6 1.9L12 16l-1.9-4.6-4.6-1.9 4.6-1.9z"/><path d="m18.5 15.5.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v4M20 12v3"/></svg>',
    arrow: '→'
  };

  function coverHtml(avatarLabel) {
    return `<div class="account-cover" aria-hidden="true">
      <span class="account-cover-blob account-cover-blob-a"></span>
      <span class="account-cover-blob account-cover-blob-b"></span>
      <span class="account-cover-spark account-cover-spark-a">✦</span>
      <span class="account-cover-spark account-cover-spark-b">✧</span>
      <span class="account-cover-spark account-cover-spark-c">✦</span>
      <div class="account-avatar">
        <span class="account-avatar-ring"></span>
        ${avatarLabel
          ? `<span class="account-avatar-initials">${esc(avatarLabel)}</span>`
          : `<span class="account-avatar-icon">${ICONS.sparkle}</span>`}
      </div>
    </div>`;
  }

  function perksHtml() {
    return `<ul class="account-perks">
      <li class="account-perk">${ICONS.device}<span>Any device</span></li>
      <li class="account-perk">${ICONS.star}<span>Points &amp; rank</span></li>
      <li class="account-perk">${ICONS.check}<span>No password</span></li>
    </ul>`;
  }

  function messageHtml() {
    return `<div class="account-message${message ? ' is-visible' : ''} account-message-${messageKind}" id="account-message" role="status" aria-live="polite">
      <span class="account-message-icon" aria-hidden="true">✦</span>
      <span class="account-message-text" id="account-message-text">${esc(message)}</span>
    </div>`;
  }

  function updateHeader() {
    const button = document.getElementById('account-button');
    if (!button) return;
    const label = document.getElementById('account-button-label');
    if (session) {
      const name = userLabel();
      button.classList.add('signed-in');
      if (label) label.textContent = name.length > 13 ? `${name.slice(0, 12)}…` : name;
      button.setAttribute('aria-label', `Account: ${name}`);
      button.title = `Account — ${syncText}`;
    } else {
      button.classList.remove('signed-in');
      if (label) label.textContent = 'Sign in';
      button.setAttribute('aria-label', 'Sign in to save your progress');
      button.title = 'Sign in to keep your progress on any device';
    }
  }

  function renderModal() {
    if (!overlay) return;
    const body = document.getElementById('account-body');
    if (!body) return;
    const official = onOfficialOrigin();
    const notice = official ? '' : `<div class="account-notice">
        <span class="account-notice-icon" aria-hidden="true">i</span>
        <div>
          <strong>Sign in on the official site</strong>
          <p>Sign-in works on our official link. Practice still works here — your progress just stays on this device.</p>
          <a class="account-notice-link" href="${esc(OFFICIAL_ORIGIN + '/')}">Open the official site ${ICONS.arrow}</a>
        </div>
      </div>`;

    if (session) {
      const user = session.user || {};
      const named = (user.name || '').trim();
      const firstName = named.split(/\s+/)[0];
      body.innerHTML = `
        ${coverHtml(accountInitials())}
        <div class="account-content">
          <span class="account-eyebrow"><span class="account-eyebrow-dot"></span>Student account</span>
          <h2 id="account-title">${firstName ? `Welcome back, ${esc(firstName)}` : 'Your progress'}</h2>
          <p class="account-lead">${named ? `Signed in as <strong>${esc(named)}</strong>.` : 'You are signed in.'} Your scores, points and rank follow you to any device you sign in on.</p>
          <div class="account-state">
            <span class="account-state-icon" aria-hidden="true">${ICONS.cloud}</span>
            <span id="account-sync-status" class="account-sync ${syncState}">${esc(syncText)}</span>
            <span class="account-state-dot ${syncState}" aria-hidden="true"></span>
          </div>
          <div class="account-actions">
            <button class="primary-button" id="account-sync-now" type="button">Sync now</button>
            <button class="secondary-button" id="account-sign-out" type="button">Sign out</button>
          </div>
          <p class="account-fine">Signing out keeps the progress on this device; it stops syncing until you sign in again.</p>
          ${messageHtml()}
          <div class="account-footer"><span class="account-guest">Your progress is safe with us.</span><button class="account-later" id="account-close-bottom" type="button">Back to practice</button></div>
        </div>`;
      return;
    }

    body.innerHTML = `
      ${coverHtml(null)}
      <div class="account-content">
        <span class="account-eyebrow"><span class="account-eyebrow-dot"></span>Student account</span>
        <h2 id="account-title">Keep your progress</h2>
        <p class="account-lead">Sign in to keep your scores, points and rank on every device. <strong>One tap or an email code</strong> — no password needed.</p>
        ${perksHtml()}
        ${notice}
        ${official ? `<button class="account-provider account-provider-primary" id="workbuddy-login" type="button">
            <span class="account-provider-mark" aria-hidden="true">${ICONS.sparkle}</span>
            <span class="account-provider-text">Continue with WorkBuddy</span>
            <span class="account-provider-arrow" aria-hidden="true">${ICONS.arrow}</span>
          </button>
          <p class="account-onetap">Fastest option — one tap, nothing to type.</p>
          <div class="account-divider"><span>or use your email (optional)</span></div>
          <p class="account-email-note">We email a one-time code — no password needed.</p>
          <form id="account-email-form" novalidate>
            <div class="account-field">
              <label class="account-field-label" for="account-email">Email address</label>
              <div class="account-field-row">
                <span class="account-field-icon" aria-hidden="true">${ICONS.mail}</span>
                <input class="account-input" id="account-email" type="email" autocomplete="email" placeholder="you@example.com" spellcheck="false">
                <button class="account-inline-button" id="account-send-code" type="button">Send code</button>
              </div>
            </div>
            <div class="account-field">
              <label class="account-field-label" for="account-code">Code from your email</label>
              <div class="account-field-row">
                <span class="account-field-icon" aria-hidden="true">${ICONS.key}</span>
                <input class="account-input account-code-input" id="account-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="6-digit code" spellcheck="false">
              </div>
            </div>
            <button class="account-submit" id="account-verify" type="submit"><span>Sign in with email</span><span aria-hidden="true">${ICONS.arrow}</span></button>
          </form>` : ''}
        ${messageHtml()}
        <div class="account-footer">
          <span class="account-guest">No account needed.</span>
          <button class="account-later" id="account-close-bottom" type="button">Maybe later</button>
        </div>
      </div>`;
  }

  function setMessage(text, kind) {
    message = text || '';
    messageKind = kind || 'info';
    const box = document.getElementById('account-message');
    const target = document.getElementById('account-message-text');
    if (target) target.textContent = message;
    if (box) {
      box.className = `account-message${message ? ' is-visible' : ''} account-message-${messageKind}`;
      box.setAttribute('aria-live', 'polite');
    }
  }

  function setBusy(value) {
    busy = value;
    ['workbuddy-login', 'account-send-code', 'account-verify', 'account-sync-now', 'account-sign-out'].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.disabled = value;
    });
  }

  function openModal() {
    if (!overlay) return;
    message = '';
    messageKind = 'info';
    renderModal();
    overlay.hidden = false;
    document.body.classList.add('account-open');
    void overlay.offsetWidth; /* commit the hidden state before the entrance transition */
    overlay.classList.add('is-open');
    const first = document.getElementById('workbuddy-login')
      || document.getElementById('account-sync-now')
      || document.getElementById('account-close');
    if (first) first.focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('account-open');
  }

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'account-overlay';
    overlay.id = 'account-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `<div class="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title">
      <button class="account-close" id="account-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="account-body" id="account-body"></div>
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) closeModal();
    });
  }

  /* ---------- Auth actions ---------- */

  async function workbuddyLogin() {
    if (!cloud) return;
    setBusy(true);
    setMessage('Opening WorkBuddy sign-in…');
    const back = new URL(location.href);
    back.pathname = '/';
    ['code', 'state', 'provider'].forEach((key) => back.searchParams.delete(key));
    const { data, error } = await cloud.auth.signInWithOAuth({
      provider: 'workbuddy',
      redirectTo: back.toString()
    });
    if (error) {
      setBusy(false);
      setMessage(loginError(error), 'error');
      return;
    }
    location.assign(data.url);
  }

  async function sendCode() {
    if (!cloud) return;
    const input = document.getElementById('account-email');
    const email = (input && input.value ? input.value : '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email address.', 'error'); return; }
    setBusy(true);
    setMessage('Sending a code…');
    const { data, error } = await cloud.auth.sendOtp({ email });
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    pendingOtp = { email, verificationId: data.verificationId, isExistingUser: data.isExistingUser };
    setMessage(`Code sent to ${email}. Enter it below to sign in.`, 'success');
    const code = document.getElementById('account-code');
    if (code) code.focus();
  }

  async function verifyCode() {
    if (!cloud) return;
    const emailInput = document.getElementById('account-email');
    const codeInput = document.getElementById('account-code');
    const email = (emailInput && emailInput.value ? emailInput.value : '').trim();
    const token = (codeInput && codeInput.value ? codeInput.value : '').trim();
    if (!pendingOtp) { setMessage('Get a code for your email first.', 'error'); return; }
    if (pendingOtp.email !== email) { setMessage('The email changed — please get a new code.', 'error'); return; }
    if (!token) { setMessage('Enter the code from your email.', 'error'); return; }
    setBusy(true);
    setMessage('Checking your code…');
    /* Reuse the saved challenge: never send a new code in the submit handler. */
    const { error } = await cloud.auth.verifyOtp({
      email: pendingOtp.email,
      verificationId: pendingOtp.verificationId,
      isExistingUser: pendingOtp.isExistingUser,
      token
    });
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    pendingOtp = null;
    message = '';
    closeModal();
    if (codeInput) codeInput.value = '';
  }

  async function signOut() {
    if (!cloud) return;
    setBusy(true);
    const { error } = await cloud.auth.signOut();
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    session = null;
    clearTimeout(pushTimer);
    pendingKeys = [];
    setSync('idle', 'Progress is stored on this device');
    updateHeader();
    closeModal();
  }

  /* ---------- Startup: callback dispatcher, session restore, listeners ---------- */

  async function restoreAuth() {
    const url = new URL(location.href);
    if (url.searchParams.has('code') || url.searchParams.has('error')) {
      const provider = url.searchParams.get('provider');
      if (provider === 'workbuddy' && typeof cloud.auth.handleWorkBuddyCallback === 'function') {
        const { data: callbackSession, error } = await cloud.auth.handleWorkBuddyCallback();
        if (error) { message = friendly(error); messageKind = 'error'; return; }
        if (callbackSession) {
          session = callbackSession;
          ['code', 'state', 'provider'].forEach((key) => url.searchParams.delete(key));
          history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
        }
      } else if (provider && provider !== 'workbuddy') {
        message = 'That sign-in method is not available here. Please try again.';
        messageKind = 'error';
      }
    }
    const { data, error } = await cloud.auth.getSession();
    if (!error) session = data || null;
    updateHeader();
    if (session) await syncFromCloud();
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || !target.closest) return;
      if (target.closest('#account-button') || target.closest('[data-account-open]')) { openModal(); return; }
      if (target.closest('#account-close') || target.closest('#account-close-bottom')) { closeModal(); return; }
      if (target.closest('#workbuddy-login')) { workbuddyLogin(); return; }
      if (target.closest('#account-send-code')) { sendCode(); return; }
      if (target.closest('#account-sync-now')) { api.refresh(); return; }
      if (target.closest('#account-sign-out')) { signOut(); return; }
    });

    document.addEventListener('submit', (event) => {
      if (event.target && event.target.id === 'account-email-form') {
        event.preventDefault();
        verifyCode();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && overlay && !overlay.hidden) closeModal();
      if (event.key === 'Enter' && event.target && event.target.id === 'account-email') {
        event.preventDefault();
        sendCode();
      }
      if (event.key === 'Enter' && event.target && event.target.id === 'account-code') {
        event.preventDefault();
        verifyCode();
      }
    });
  }

  async function init() {
    createOverlay();
    bindEvents();
    updateHeader();
    if (typeof WorkBuddyCloud === 'undefined' || !WorkBuddyCloud.createWorkBuddyCloud) {
      setSync('error', 'Sign-in is unavailable right now — progress stays on this device');
      renderModal();
      return;
    }
    cloud = WorkBuddyCloud.createWorkBuddyCloud({
      endpoint: publicConfig.endpoint,
      oauthRelayBaseUrl: publicConfig.oauthRelayBaseUrl,
      publishableKey: publicConfig.publishableKey
    });
    cloud.auth.onAuthStateChange((event, next) => {
      const hadSession = Boolean(session);
      session = next || null;
      updateHeader();
      if (overlay && !overlay.hidden) renderModal();
      if (event === 'SIGNED_IN' && session) syncFromCloud();
      if (event === 'SIGNED_OUT' && hadSession) setSync('idle', 'Progress is stored on this device');
    });
    try { await restoreAuth(); } catch (error) { setSync('error', friendly(error)); }
    renderModal();
  }

  init();
})();
