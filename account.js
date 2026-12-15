/* Student accounts: optional sign-in plus cloud progress sync.
   Plain HTML project, so the SDK is loaded from its CDN global build. */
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
  let pendingOtp = null;
  let pendingKeys = [];
  let pushTimer = null;
  let overlay = null;
  let busy = false;
  let message = '';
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

  function userLabel() {
    const user = session && session.user ? session.user : {};
    return user.name || user.email || 'Student';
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
    const notice = official ? '' : `<div class="account-notice">Student sign-in works on the official site. <a href="${esc(OFFICIAL_ORIGIN + '/')}">Open it here</a> to sign in and keep your progress.</div>`;
    const messageHtml = message ? `<p class="account-message" id="account-message" role="status">${esc(message)}</p>` : '<p class="account-message" id="account-message" role="status"></p>';

    if (session) {
      const user = session.user || {};
      const named = user.name || user.email;
      body.innerHTML = `
        <span class="account-eyebrow">Student account</span>
        <h2 id="account-title">Your progress</h2>
        <p class="account-lead">${named ? `Signed in as <strong>${esc(named)}</strong>.` : 'You are signed in.'} Your scores, points and rank follow you to any device you sign in on.</p>
        <div class="account-state"><span class="account-state-icon" aria-hidden="true">☁</span><span id="account-sync-status" class="account-sync ${syncState}">${esc(syncText)}</span></div>
        <div class="account-actions">
          <button class="primary-button" id="account-sync-now" type="button">Sync now</button>
          <button class="secondary-button" id="account-sign-out" type="button">Sign out</button>
        </div>
        <p class="account-fine">Signing out keeps the progress on this device; it stops syncing until you sign in again.</p>
        ${messageHtml}
        <button class="account-later" id="account-close-bottom" type="button">Back to practice</button>`;
      return;
    }

    body.innerHTML = `
      <span class="account-eyebrow">Student account</span>
      <h2 id="account-title">Save your progress</h2>
      <p class="account-lead">Sign in to keep your scores, points and rank on any device. You can also keep practising without an account — your progress then stays on this browser.</p>
      ${notice}
      ${official ? `<div class="account-actions">
        <button class="primary-button" id="workbuddy-login" type="button">Sign in with WorkBuddy</button>
      </div>
      <div class="account-divider"><span>or use your email</span></div>
      <form id="account-email-form" novalidate>
        <label class="account-field-label" for="account-email">Email address</label>
        <input class="account-input" id="account-email" type="email" autocomplete="email" placeholder="you@example.com">
        <button class="secondary-button account-wide" id="account-send-code" type="button">Send code</button>
        <label class="account-field-label" for="account-code">Code from your email</label>
        <input class="account-input" id="account-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="6-digit code">
        <button class="primary-button account-wide" id="account-verify" type="submit">Sign in</button>
      </form>` : ''}
      ${messageHtml}
      <button class="account-later" id="account-close-bottom" type="button">Maybe later</button>`;
  }

  function setMessage(text) {
    message = text || '';
    const element = document.getElementById('account-message');
    if (element) element.textContent = message;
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
    renderModal();
    overlay.hidden = false;
    document.body.classList.add('account-open');
    const first = document.getElementById('account-email') || document.getElementById('workbuddy-login');
    if (first) first.focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('account-open');
  }

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'account-overlay';
    overlay.id = 'account-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `<div class="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title">
      <button class="account-close" id="account-close" type="button" aria-label="Close">×</button>
      <div id="account-body"></div>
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
      setMessage(friendly(error));
      return;
    }
    location.assign(data.url);
  }

  async function sendCode() {
    if (!cloud) return;
    const input = document.getElementById('account-email');
    const email = (input && input.value ? input.value : '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email address.'); return; }
    setBusy(true);
    setMessage('Sending a code…');
    const { data, error } = await cloud.auth.sendOtp({ email });
    setBusy(false);
    if (error) { setMessage(friendly(error)); return; }
    pendingOtp = { email, verificationId: data.verificationId, isExistingUser: data.isExistingUser };
    setMessage(`Code sent to ${email}. Enter it below to sign in.`);
    const code = document.getElementById('account-code');
    if (code) code.focus();
  }

  async function verifyCode() {
    if (!cloud) return;
    const emailInput = document.getElementById('account-email');
    const codeInput = document.getElementById('account-code');
    const email = (emailInput && emailInput.value ? emailInput.value : '').trim();
    const token = (codeInput && codeInput.value ? codeInput.value : '').trim();
    if (!pendingOtp) { setMessage('Get a code for your email first.'); return; }
    if (pendingOtp.email !== email) { setMessage('The email changed — please get a new code.'); return; }
    if (!token) { setMessage('Enter the code from your email.'); return; }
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
    if (error) { setMessage(friendly(error)); return; }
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
    if (error) { setMessage(friendly(error)); return; }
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
        if (error) { message = friendly(error); return; }
        if (callbackSession) {
          session = callbackSession;
          ['code', 'state', 'provider'].forEach((key) => url.searchParams.delete(key));
          history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
        }
      } else if (provider && provider !== 'workbuddy') {
        message = 'That sign-in method is not available here. Please try again.';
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
