/* Student accounts: optional sign-in plus cloud progress sync.
   Plain HTML project, so the SDK is loaded from its CDN global build.
   Three ways in: one tap with a WorkBuddy account, an email one-time code
   (first visit), or the student's own password (no code needed).
   Signed-in students get a profile page to choose a display name and to
   set or reset their password. Passwords are never kept in this app — they
   live only in the cloud auth provider. The address is kept locally just
   to prefill the sign-in form on the same device. */
(function () {
  'use strict';

  /* Values returned by workbuddy_cloud_service as publicConfig. Safe for front-end code. */
  const publicConfig = {
    endpoint: 'https://cambridge-exam-practice.app.workbuddy.host',
    oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
    publishableKey: 'wbpk_LrL3eJ1UjKH1KgwEnA2vQZ_Sg77Z8M7TNGJzQhpdWtxShaILxZ191QO'
  };

  const TABLE = 'student_progress';
  const LANG_KEY = 'exam-practice-lang-v1';
  const POINTS_KEY = 'exam-practice-points-v1';
  const PROFILE_KEY = 'exam-practice-profile-v1';
  const FARM_KEY = 'exam-practice-farm-v1';
  const PROGRESS_KEY_PATTERN = /-practice-progress-v1:/;
  const OFFICIAL_ORIGIN = new URL(publicConfig.endpoint).origin;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let cloud = null;
  let session = null;
  let lang = 'en';
  let syncState = 'idle';
  let syncSource = 'Progress is stored on this device';
  let syncVars = null;
  let pendingKeys = [];
  let pushTimer = null;
  let overlay = null;
  let busy = false;
  let messageSource = '';
  let messageVars = null;
  let messageKind = 'info';
  let pendingOtp = null;
  let passwordReset = null;
  let view = 'account';          /* signed in: 'account' | 'profile' */
  let emailMode = 'code';        /* signed out: 'password' | 'code' */
  let showEmailField = false;
  let formValues = {};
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
    statusText: () => syncTextValue(),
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

  /* ---------- Bilingual account UI ----------
     English is the source string; Chinese is display-only. Keeping English as
     the key means IDs, form values and stored data never change with language. */
  const ZH = {
    'Sign in': '登录',
    'Sign in to save your progress': '登录以保存学习进度',
    'Sign in to keep your progress on any device': '登录后可在任何设备继续学习',
    'Account: {name}': '账号：{name}',
    'Account — {text}': '账号 — {text}',
    'Close': '关闭',
    'Progress is stored on this device': '进度保存在本设备',
    'Saving your progress…': '正在保存进度…',
    'Progress saved to your account': '进度已保存到账号',
    'Loading your saved progress…': '正在读取已保存的进度…',
    'Sign-in is unavailable right now — progress stays on this device': '登录暂时不可用 — 进度会保存在本设备',
    'Something went wrong. Please try again.': '出了点问题，请再试一次。',
    'Connection problem — check your internet and try again.': '网络连接异常，请检查网络后重试。',
    'Your session expired. Please sign in again.': '登录已过期，请重新登录。',
    'You do not have permission to save this progress.': '没有权限保存这份进度。',
    'Saving is not set up yet. Please tell your teacher.': '保存功能尚未设置好，请告诉老师。',
    'That email or password is not right. Try again, or switch to Email code.': '邮箱或密码不正确。请重试，或改用邮箱验证码。',
    'Sign-in is not switched on yet — please tell your teacher.': '登录功能尚未开启，请告诉老师。',
    'Sign-in is not available here. Please open the official site.': '此处无法登录，请打开官方网站。',
    'That sign-in method is not available here. Please try again.': '此处不支持这种登录方式，请重试。',
    'Opening WorkBuddy sign-in…': '正在打开 WorkBuddy 登录…',
    'Please enter a valid email address.': '请输入有效的邮箱地址。',
    'Sending a code…': '正在发送验证码…',
    'Code sent to {email}. Enter it below to sign in.': '验证码已发送到 {email}。请在下方输入后登录。',
    'Get a code for your email first.': '请先获取邮箱验证码。',
    'The email changed — please get a new code.': '邮箱已更改，请重新获取验证码。',
    'Enter the code from your email.': '请输入邮箱里的验证码。',
    'Choose a password with at least 6 characters.': '密码至少需要 6 个字符。',
    'Checking your code…': '正在验证验证码…',
    'Signing you in…': '正在登录…',
    'Enter your password.': '请输入密码。',
    'Please enter a name.': '请输入名字。',
    "Saved — we'll call you {name}.": '已保存 — 我们叫你 {name}。',
    'Password setup is unavailable — please tell your teacher.': '密码设置暂时不可用，请告诉老师。',
    'Code sent to {email}. Enter it with your new password.': '验证码已发送到 {email}。请连同新密码一起输入。',
    'Saving your password…': '正在保存密码…',
    'Password saved! Next time, sign in with your password — no email code needed.': '密码已保存！下次直接用密码登录，无需邮箱验证码。',
    'Student account': '学生账号',
    'Student profile': '学生资料',
    'Any device': '任意设备',
    'Points & rank': '积分与等级',
    'No codes later': '以后无需验证码',
    'Sign in on the official site': '请在官方网站登录',
    'Sign-in works on our official link. Practice still works here — your progress just stays on this device.': '请通过官方链接登录。这里仍可练习 — 进度仅保存在本设备。',
    'Open the official site': '打开官方网站',
    'Email sign-in method': '邮箱登录方式',
    'Keep your progress': '保存学习进度',
    'Sign in to keep your scores, points and rank on every device.': '登录后，成绩、积分和等级会同步到所有设备。',
    'One tap, an email code, or your own password.': '一键登录、邮箱验证码或使用密码。',
    'Sign in to keep your scores, points and rank on every device. One tap, an email code, or your own password.': '登录后，成绩、积分和等级会同步到所有设备。可一键登录、邮箱验证码或使用密码。',
    "Almost there! Enter the code, then choose a name and a password so you won't need codes again.": '快完成了！输入验证码，然后设置名字和密码，以后就不需要验证码了。',
    'Fastest option — one tap, nothing to type.': '最快捷 — 一键登录，无需输入。',
    'or use your email (optional)': '或使用邮箱（可选）',
    'Continue with WorkBuddy': '使用 WorkBuddy 继续',
    'Password': '密码',
    'Email code': '邮箱验证码',
    'Email address': '邮箱地址',
    'Your password': '密码',
    'Code from your email': '邮箱验证码',
    'Your name (optional)': '你的名字（可选）',
    'Create a password (optional)': '设置密码（可选）',
    'Display name': '显示名字',
    'New password': '新密码',
    'you@example.com': 'you@example.com',
    'Enter your password': '请输入密码',
    '6-digit code': '6 位验证码',
    'e.g. Maya': '例如：小明',
    '6 or more characters': '至少 6 个字符',
    'Your name': '你的名字',
    'Sign in with password': '用密码登录',
    'Sign in with email': '用邮箱登录',
    'Send code': '发送验证码',
    'Get an email code': '获取邮箱验证码',
    'Use your password': '使用密码',
    '← Use another sign-in method': '← 使用其他登录方式',
    'First time here?': '第一次来？',
    'Already have a password?': '已经有密码？',
    'Signing in as': '正在登录：',
    'Change': '更改',
    "We email a one-time code. First time? Add a name and password here too, so you won't need codes again.": '我们会发送一次性验证码。第一次使用？可同时设置名字和密码，以后就不用验证码了。',
    'Set a password now and next time you can sign in without a code.': '现在设置密码，下次无需验证码即可登录。',
    'No account needed.': '无需账号。',
    'Maybe later': '稍后再说',
    'Your progress': '你的进度',
    'Welcome back, {name}': '欢迎回来，{name}',
    'Your scores, points and rank follow you to any device you sign in on.': '登录后，成绩、积分和等级会跟随你到任何设备。',
    'Edit profile': '编辑资料',
    'Sync now': '立即同步',
    'Sign out': '退出登录',
    'Signing out keeps the progress on this device; it stops syncing until you sign in again.': '退出后进度仍保留在本设备，但会停止同步，直到再次登录。',
    'Your progress is safe with us.': '你的进度已妥善保存。',
    'Back to practice': '返回练习',
    'Your profile': '你的资料',
    'Choose the name we show you{signed}. Set a password and next time you can sign in without an email code.': '选择我们显示给你的名字{signed}。设置密码后，下次无需邮箱验证码即可登录。',
    ' — signed in with {email}': ' — 已用 {email} 登录',
    'Save': '保存',
    'We sent a code to {email}. Enter it with your new password.': '验证码已发送到 {email}。请连同新密码一起输入。',
    'Save password': '保存密码',
    'Cancel': '取消',
    'A one-time code is sent to your email. After that, just your password — no more codes.': '我们会向你的邮箱发送一次性验证码。之后只需密码，无需验证码。',
    'Email me a code to set my password': '发邮件给我以设置密码',
    '← Back to account': '← 返回账号'
  };

  function initLang() {
    let saved = '';
    try { saved = localStorage.getItem(LANG_KEY) || ''; } catch (error) { /* storage may be blocked */ }
    lang = (saved === 'zh' || saved === 'en')
      ? saved
      : (/^zh/i.test(String(navigator.language || '')) ? 'zh' : 'en');
  }

  function T(source, vars) {
    let out = (lang === 'zh' && ZH[source]) ? ZH[source] : source;
    if (vars) Object.keys(vars).forEach((key) => {
      out = out.split(`{${key}}`).join(String(vars[key] == null ? '' : vars[key]));
    });
    return out;
  }

  function syncTextValue() { return T(syncSource, syncVars); }

  function updateLangButtons() {
    document.querySelectorAll('.account-lang [data-lang]').forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function setLang(next) {
    if (next !== 'en' && next !== 'zh') return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch (error) { /* storage may be blocked */ }
    updateLangButtons();
    updateHeader();
    updateSyncUI();
    notifyChange();
    if (overlay && !overlay.hidden) {
      captureForm(); /* switching language must never erase what is typed */
      renderModal();
    }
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

  /* A wrong password is a student mistake, not an expired session. */
  function passwordError(error) {
    const text = `${(error && error.kind) || ''} ${(error && error.message) || ''}`;
    if (/password|credential|invalid_grant|wrong|incorrect|not found/i.test(text)) {
      return 'That email or password is not right. Try again, or switch to Email code.';
    }
    return friendly(error);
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
        if (key && (PROGRESS_KEY_PATTERN.test(key) || key === FARM_KEY)) keys.push(key);
      }
    } catch (error) { /* storage may be blocked */ }
    return keys;
  }

  /* ---------- Student profile (name + remembered sign-in address) ---------- */

  function normalizeProfile(value) {
    const p = (value && typeof value === 'object') ? value : {};
    return {
      name: String(p.name || '').trim().slice(0, 40),
      email: String(p.email || '').trim(),
      updatedAt: Math.max(0, Number(p.updatedAt) || 0)
    };
  }

  function profileData() {
    return normalizeProfile(readLocal(PROFILE_KEY));
  }

  function saveProfile(patch) {
    const next = Object.assign(profileData(), patch || {}, { updatedAt: Date.now() });
    writeLocal(PROFILE_KEY, next);
    updateHeader();
    refreshAvatar();
    queuePush([PROFILE_KEY]);
    return next;
  }

  function savedEmail() {
    return profileData().email;
  }

  function sessionEmail() {
    const own = savedEmail();
    if (own) return own;
    const user = session && session.user ? session.user : {};
    const raw = (user.raw && typeof user.raw === 'object') ? user.raw : {};
    return String(user.email || raw.email || '').trim();
  }

  function initialsOf(name) {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  }

  function displayName() {
    const own = profileData().name;
    if (own) return own;
    const user = session && session.user ? session.user : {};
    return (String(user.name || user.email || '').trim()) || 'Student';
  }

  function accountInitials() {
    const own = profileData().name;
    if (own) return initialsOf(own);
    const user = session && session.user ? session.user : {};
    const fromUser = String(user.name || '').trim();
    if (fromUser) return initialsOf(fromUser);
    const email = String(user.email || '').trim();
    return email ? email.charAt(0).toUpperCase() : '★';
  }

  function refreshAvatar() {
    const initials = document.querySelector('.account-avatar-initials');
    if (initials) initials.textContent = accountInitials();
  }

  /* Keep the remembered address up to date when a session appears (e.g. OAuth callback). */
  function rememberSessionIdentity() {
    if (!session) return;
    const email = sessionEmail();
    if (email && email !== profileData().email) saveProfile({ email });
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

  /* The farm is a collection of animal counts, not per-part scores. Keep every
     animal from both devices. Spending is derived from those counts in farm.js,
     so a merge can never refund points or duplicate a purchase for free. */
  function mergeFarmStates(local, remote) {
    if (window.ExamFarm && typeof window.ExamFarm.mergeStates === 'function') {
      return window.ExamFarm.mergeStates(local, remote);
    }
    const a = (local && typeof local === 'object') ? local : {};
    const b = (remote && typeof remote === 'object') ? remote : {};
    const animals = Object.assign({}, a.animals || {});
    Object.keys(b.animals || {}).forEach((id) => {
      animals[id] = Math.max(Number(animals[id]) || 0, Number(b.animals[id]) || 0);
    });
    return { animals, updatedAt: Math.max(Number(a.updatedAt) || 0, Number(b.updatedAt) || 0) };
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

  function setSync(state, source, vars) {
    syncState = state;
    syncSource = source || '';
    syncVars = vars || null;
    updateSyncUI();
    notifyChange();
  }

  function updateSyncUI() {
    const text = syncTextValue();
    const status = document.getElementById('account-sync-status');
    if (status) {
      status.textContent = text;
      status.className = `account-sync ${syncState}`;
    }
    const button = document.getElementById('account-button');
    if (button && session) button.title = T('Account — {text}', { text });
  }

  function notifyChange() {
    if (typeof updatePointsChip === 'function') updatePointsChip();
    if (api.onChange) { try { api.onChange(); } catch (error) { /* app may be mid-render */ } }
    else if (typeof refreshCurrentView === 'function') refreshCurrentView();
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

    /* Profile is a name/email document, not a progress snapshot — never mergeProgress it. */
    const localProfile = profileData();
    const remoteProfile = normalizeProfile(remote[PROFILE_KEY]);
    const mergedProfile = remoteProfile.updatedAt > localProfile.updatedAt ? remoteProfile : localProfile;
    if (JSON.stringify(mergedProfile) !== JSON.stringify(localProfile)) {
      writeLocal(PROFILE_KEY, mergedProfile);
      updateHeader();
      refreshAvatar();
    }

    const keys = localScopeKeys().filter((key) => key !== POINTS_KEY);
    /* Always pull the farm scope, even when this device has never bought an egg. */
    if (keys.indexOf(FARM_KEY) < 0) keys.push(FARM_KEY);
    Object.keys(remote).forEach((key) => {
      if (key !== POINTS_KEY && key !== PROFILE_KEY && keys.indexOf(key) < 0) keys.push(key);
    });

    const toPush = [];
    let localChanged = false;
    keys.forEach((key) => {
      const local = readLocal(key);
      const merged = key === FARM_KEY
        ? mergeFarmStates(local, remote[key] || {})
        : mergeProgress(local, remote[key] || {});
      if (JSON.stringify(merged) !== JSON.stringify(local)) {
        writeLocal(key, merged);
        localChanged = true;
      }
      if (JSON.stringify(merged) !== JSON.stringify(remote[key] || {})) toPush.push([key, merged]);
    });

    if (JSON.stringify(mergedProfile) !== JSON.stringify(remoteProfile)) toPush.push([PROFILE_KEY, mergedProfile]);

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

  /* Tiny inline icons keep the sheet self-contained — no icon font or extra request. */
  const ICONS = {
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16 9.5"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.4-8A6 6 0 0 1 18 9.5a3.5 3.5 0 0 1 .5 7"/><path d="M12 12v6M9.5 15.5 12 18l2.5-2.5"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 4.6 4.6 1.9-4.6 1.9L12 16l-1.9-4.6-4.6-1.9 4.6-1.9z"/><path d="m18.5 15.5.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v4M20 12v3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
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
      <li class="account-perk">${ICONS.device}<span>${esc(T('Any device'))}</span></li>
      <li class="account-perk">${ICONS.star}<span>${esc(T('Points & rank'))}</span></li>
      <li class="account-perk">${ICONS.check}<span>${esc(T('No codes later'))}</span></li>
    </ul>`;
  }

  function messageHtml() {
    const text = T(messageSource, messageVars);
    return `<div class="account-message${text ? ' is-visible' : ''} account-message-${messageKind}" id="account-message" role="status" aria-live="polite">
      <span class="account-message-icon" aria-hidden="true">✦</span>
      <span class="account-message-text" id="account-message-text">${esc(text)}</span>
    </div>`;
  }

  function field(label, id, icon, input, inline) {
    return `<div class="account-field">
      <label class="account-field-label" for="${id}">${label}</label>
      <div class="account-field-row">
        <span class="account-field-icon" aria-hidden="true">${icon}</span>
        ${input}${inline || ''}
      </div>
    </div>`;
  }

  function updateHeader() {
    const button = document.getElementById('account-button');
    if (!button) return;
    const label = document.getElementById('account-button-label');
    if (session) {
      const name = displayName();
      button.classList.add('signed-in');
      if (label) label.textContent = name.length > 13 ? `${name.slice(0, 12)}…` : name;
      button.setAttribute('aria-label', T('Account: {name}', { name }));
      button.title = T('Account — {text}', { text: syncTextValue() });
    } else {
      button.classList.remove('signed-in');
      if (label) label.textContent = T('Sign in');
      button.setAttribute('aria-label', T('Sign in to save your progress'));
      button.title = T('Sign in to keep your progress on any device');
    }
  }

  function signinHtml() {
    const official = onOfficialOrigin();
    const notice = official ? '' : `<div class="account-notice">
        <span class="account-notice-icon" aria-hidden="true">i</span>
        <div>
          <strong>${esc(T('Sign in on the official site'))}</strong>
          <p>${esc(T('Sign-in works on our official link. Practice still works here — your progress just stays on this device.'))}</p>
          <a class="account-notice-link" href="${esc(OFFICIAL_ORIGIN + '/')}">${esc(T('Open the official site'))} ${ICONS.arrow}</a>
        </div>
      </div>`;
    const saved = savedEmail();
    const newUser = Boolean(pendingOtp && !pendingOtp.isExistingUser);

    const tabs = `<div class="account-tabs" role="tablist" aria-label="${esc(T('Email sign-in method'))}">
      <button class="account-tab ${emailMode === 'password' ? 'is-active' : ''}" data-email-mode="password" type="button" role="tab" aria-selected="${emailMode === 'password'}">${esc(T('Password'))}</button>
      <button class="account-tab ${emailMode === 'code' ? 'is-active' : ''}" data-email-mode="code" type="button" role="tab" aria-selected="${emailMode === 'code'}">${esc(T('Email code'))}</button>
    </div>`;

    const passwordForm = `<form id="account-password-form" novalidate>
      ${saved && !showEmailField
        ? `<div class="account-saved-email">${esc(T('Signing in as'))} <strong>${esc(saved)}</strong><button id="account-change-email" type="button">${esc(T('Change'))}</button></div>`
        : field(T('Email address'), 'account-email', ICONS.mail,
            `<input class="account-input" id="account-email" type="email" autocomplete="username" placeholder="${esc(T('you@example.com'))}" spellcheck="false">`)}
      ${field(T('Your password'), 'account-password', ICONS.lock,
        `<input class="account-input" id="account-password" type="password" autocomplete="current-password" placeholder="${esc(T('Enter your password'))}">`)}
      <button class="account-submit account-submit-primary" id="account-signin-password" type="submit"><span>${esc(T('Sign in with password'))}</span><span aria-hidden="true">${ICONS.arrow}</span></button>
    </form>
    <p class="account-switch">${esc(T('First time here?'))} <button data-email-mode="code" type="button">${esc(T('Get an email code'))}</button></p>`;

    const codeForm = `<p class="account-email-note">${esc(T("We email a one-time code. First time? Add a name and password here too, so you won't need codes again."))}</p>
      <form id="account-email-form" novalidate>
        ${field(T('Email address'), 'account-email', ICONS.mail,
          `<input class="account-input" id="account-email" type="email" autocomplete="email" placeholder="${esc(T('you@example.com'))}" spellcheck="false">`,
          `<button class="account-inline-button" id="account-send-code" type="button">${esc(T('Send code'))}</button>`)}
        ${field(T('Code from your email'), 'account-code', ICONS.key,
          `<input class="account-input account-code-input" id="account-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="${esc(T('6-digit code'))}" spellcheck="false">`)}
        <div class="account-new-user" id="account-new-user"${newUser ? '' : ' hidden'}>
          ${field(T('Your name (optional)'), 'account-new-name', ICONS.user,
            `<input class="account-input" id="account-new-name" type="text" maxlength="40" placeholder="${esc(T('e.g. Maya'))}" autocomplete="nickname" spellcheck="false">`)}
          ${field(T('Create a password (optional)'), 'account-new-password', ICONS.lock,
            `<input class="account-input" id="account-new-password" type="password" autocomplete="new-password" placeholder="${esc(T('6 or more characters'))}">`)}
          <p class="account-hint">${esc(T('Set a password now and next time you can sign in without a code.'))}</p>
        </div>
        <button class="account-submit" id="account-verify" type="submit"><span>${esc(T('Sign in with email'))}</span><span aria-hidden="true">${ICONS.arrow}</span></button>
      </form>
      <p class="account-switch">${esc(T('Already have a password?'))} <button data-email-mode="password" type="button">${esc(T('Use your password'))}</button></p>
      <p class="account-compact-back"><button id="account-reset-otp" type="button">${esc(T('← Use another sign-in method'))}</button></p>`;

    return `
      ${coverHtml(null)}
      <div class="account-content">
        <span class="account-eyebrow"><span class="account-eyebrow-dot"></span>${esc(T('Student account'))}</span>
        <h2 id="account-title">${esc(T('Keep your progress'))}</h2>
        <p class="account-lead">${esc(T('Sign in to keep your scores, points and rank on every device.'))} <strong>${esc(T('One tap, an email code, or your own password.'))}</strong></p>
        <p class="account-compact-lead">${esc(T("Almost there! Enter the code, then choose a name and a password so you won't need codes again."))}</p>
        ${perksHtml()}
        ${notice}
        ${official ? `<button class="account-provider account-provider-primary" id="workbuddy-login" type="button">
            <span class="account-provider-mark" aria-hidden="true">${ICONS.sparkle}</span>
            <span class="account-provider-text">${esc(T('Continue with WorkBuddy'))}</span>
            <span class="account-provider-arrow" aria-hidden="true">${ICONS.arrow}</span>
          </button>
          <p class="account-onetap">${esc(T('Fastest option — one tap, nothing to type.'))}</p>
          <div class="account-divider"><span>${esc(T('or use your email (optional)'))}</span></div>
          ${tabs}
          ${emailMode === 'password' ? passwordForm : codeForm}` : ''}
        ${messageHtml()}
        <div class="account-footer">
          <span class="account-guest">${esc(T('No account needed.'))}</span>
          <button class="account-later" id="account-close-bottom" type="button">${esc(T('Maybe later'))}</button>
        </div>
      </div>`;
  }

  function accountHtml() {
    const name = displayName();
    const firstName = name.split(/\s+/)[0];
    return `
      ${coverHtml(accountInitials())}
      <div class="account-content">
        <span class="account-eyebrow"><span class="account-eyebrow-dot"></span>${esc(T('Student account'))}</span>
        <h2 id="account-title">${esc(name !== 'Student' ? T('Welcome back, {name}', { name: firstName }) : T('Your progress'))}</h2>
        <p class="account-lead">${esc(T('Your scores, points and rank follow you to any device you sign in on.'))}</p>
        <div class="account-state">
          <span class="account-state-icon" aria-hidden="true">${ICONS.cloud}</span>
          <span id="account-sync-status" class="account-sync ${syncState}">${esc(syncTextValue())}</span>
          <span class="account-state-dot ${syncState}" aria-hidden="true"></span>
        </div>
        <div class="account-actions">
          <button class="primary-button" id="account-edit-profile" type="button">${esc(T('Edit profile'))}</button>
          <button class="secondary-button" id="account-sync-now" type="button">${esc(T('Sync now'))}</button>
          <button class="secondary-button" id="account-sign-out" type="button">${esc(T('Sign out'))}</button>
        </div>
        <p class="account-fine">${esc(T('Signing out keeps the progress on this device; it stops syncing until you sign in again.'))}</p>
        ${messageHtml()}
        <div class="account-footer"><span class="account-guest">${esc(T('Your progress is safe with us.'))}</span><button class="account-later" id="account-close-bottom" type="button">${esc(T('Back to practice'))}</button></div>
      </div>`;
  }

  function profileHtml() {
    const email = sessionEmail();
    const reset = passwordReset;
    const signed = email ? T(' — signed in with {email}', { email }) : '';
    return `
      ${coverHtml(accountInitials())}
      <div class="account-content">
        <span class="account-eyebrow"><span class="account-eyebrow-dot"></span>${esc(T('Student profile'))}</span>
        <h2 id="account-title">${esc(T('Your profile'))}</h2>
        <p class="account-lead">${esc(T('Choose the name we show you{signed}. Set a password and next time you can sign in without an email code.', { signed }))}</p>
        <form id="account-profile-form" novalidate>
          ${field(T('Display name'), 'profile-name', ICONS.user,
            `<input class="account-input" id="profile-name" type="text" maxlength="40" placeholder="${esc(T('Your name'))}" autocomplete="nickname" spellcheck="false">`,
            `<button class="account-inline-button" id="account-save-name" type="submit">${esc(T('Save'))}</button>`)}
        </form>
        <div class="account-divider"><span>${esc(T('Password'))}</span></div>
        ${reset
          ? `<p class="account-email-note">${esc(T('Code sent to {email}. Enter it with your new password.', { email: reset.email }))}</p>
             <form id="account-reset-form" novalidate>
               ${field(T('Code from your email'), 'profile-reset-code', ICONS.key,
                 `<input class="account-input account-code-input" id="profile-reset-code" type="text" inputmode="numeric" maxlength="8" placeholder="${esc(T('6-digit code'))}" spellcheck="false">`)}
               ${field(T('New password'), 'profile-new-password', ICONS.lock,
                 `<input class="account-input" id="profile-new-password" type="password" autocomplete="new-password" placeholder="${esc(T('6 or more characters'))}">`)}
               <button class="account-submit account-submit-primary" id="account-set-password" type="submit"><span>${esc(T('Save password'))}</span><span aria-hidden="true">${ICONS.arrow}</span></button>
             </form>
             <p class="account-switch"><button id="account-reset-cancel" type="button">${esc(T('Cancel'))}</button></p>`
          : `<p class="account-email-note">${esc(T('A one-time code is sent to your email. After that, just your password — no more codes.'))}</p>
             ${email ? '' : field(T('Email address'), 'profile-email', ICONS.mail,
               `<input class="account-input" id="profile-email" type="email" autocomplete="email" placeholder="${esc(T('you@example.com'))}" spellcheck="false">`)}
             <button class="account-submit" id="account-send-reset" type="button"><span>${esc(T('Email me a code to set my password'))}</span><span aria-hidden="true">${ICONS.arrow}</span></button>`}
        ${messageHtml()}
        <div class="account-footer account-footer-split">
          <button class="account-later" id="account-back" type="button">${esc(T('← Back to account'))}</button>
          <button class="account-later" id="account-close-bottom" type="button">${esc(T('Back to practice'))}</button>
        </div>
      </div>`;
  }

  const FORM_IDS = [
    'account-email', 'account-code', 'account-new-name', 'account-new-password',
    'account-password', 'profile-name', 'profile-email', 'profile-reset-code', 'profile-new-password'
  ];

  function valueOf(id) {
    const element = document.getElementById(id);
    return element ? String(element.value || '') : '';
  }

  function captureForm() {
    FORM_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) formValues[id] = element.value;
    });
  }

  function restoreForm() {
    FORM_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;
      if (id === 'profile-name' && !formValues[id]) { element.value = profileData().name; return; }
      if (typeof formValues[id] === 'string') element.value = formValues[id];
    });
  }

  /* Once a code has been sent to a new account, the extra name/password fields
     need room. Drop the marketing chrome so the form fits on a phone. */
  function updateCompact() {
    if (!overlay) return;
    const modal = overlay.querySelector('.account-modal');
    if (!modal) return;
    modal.classList.toggle('account-compact',
      Boolean(!session && pendingOtp && !pendingOtp.isExistingUser && emailMode === 'code'));
  }

  function renderModal() {
    if (!overlay) return;
    const body = document.getElementById('account-body');
    if (!body) return;
    body.innerHTML = session ? (view === 'profile' ? profileHtml() : accountHtml()) : signinHtml();
    restoreForm();
    updateCompact();
  }

  function setMessage(source, kind, vars) {
    messageSource = source || '';
    messageVars = vars || null;
    messageKind = kind || 'info';
    renderMessage();
  }

  function renderMessage() {
    const text = T(messageSource, messageVars);
    const box = document.getElementById('account-message');
    const target = document.getElementById('account-message-text');
    if (target) target.textContent = text;
    if (box) {
      box.className = `account-message${text ? ' is-visible' : ''} account-message-${messageKind}`;
      box.setAttribute('aria-live', 'polite');
    }
  }

  function setBusy(value) {
    busy = value;
    ['workbuddy-login', 'account-send-code', 'account-verify', 'account-signin-password',
      'account-save-name', 'account-send-reset', 'account-set-password',
      'account-sync-now', 'account-sign-out'].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.disabled = value;
    });
  }

  function openModal() {
    if (!overlay) return;
    messageSource = '';
    messageVars = null;
    messageKind = 'info';
    formValues = {};
    view = 'account';
    pendingOtp = null;
    passwordReset = null;
    showEmailField = false;
    emailMode = savedEmail() ? 'password' : 'code';
    renderModal();
    overlay.hidden = false;
    document.body.classList.add('account-open');
    void overlay.offsetWidth; /* commit the hidden state before the entrance transition */
    overlay.classList.add('is-open');
    const first = document.getElementById('workbuddy-login')
      || document.getElementById('account-password')
      || document.getElementById('account-email')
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

  function openProfile() {
    captureForm();
    formValues['profile-name'] = profileData().name;
    view = 'profile';
    passwordReset = null;
    messageSource = '';
    messageVars = null;
    messageKind = 'info';
    renderModal();
  }

  function backToAccount() {
    view = 'account';
    passwordReset = null;
    messageSource = '';
    messageVars = null;
    messageKind = 'info';
    renderModal();
  }

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'account-overlay';
    overlay.id = 'account-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `<div class="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title">
      <button class="account-close" id="account-close" type="button" aria-label="${esc(T('Close'))}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="account-lang" role="group" aria-label="Language / 语言">
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
        <button type="button" data-lang="zh" aria-pressed="false">中文</button>
      </div>
      <div class="account-body" id="account-body"></div>
    </div>`;
    document.body.appendChild(overlay);
    updateLangButtons();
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
    const email = valueOf('account-email').trim();
    if (!EMAIL_RE.test(email)) { setMessage('Please enter a valid email address.', 'error'); return; }
    setBusy(true);
    setMessage('Sending a code…');
    const { data, error } = await cloud.auth.sendOtp({ email });
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    pendingOtp = { email, verificationId: data.verificationId, isExistingUser: data.isExistingUser };
    /* Reveal the name/password fields only for a brand-new account. */
    const box = document.getElementById('account-new-user');
    if (box) box.hidden = Boolean(pendingOtp.isExistingUser);
    updateCompact();
    setMessage('Code sent to {email}. Enter it below to sign in.', 'success', { email });
    const code = document.getElementById('account-code');
    if (code) code.focus();
  }

  async function verifyCode() {
    if (!cloud) return;
    const email = valueOf('account-email').trim();
    const token = valueOf('account-code').trim();
    if (!pendingOtp) { setMessage('Get a code for your email first.', 'error'); return; }
    if (pendingOtp.email !== email) { setMessage('The email changed — please get a new code.', 'error'); return; }
    if (!token) { setMessage('Enter the code from your email.', 'error'); return; }
    const newUser = !pendingOtp.isExistingUser;
    const name = newUser ? valueOf('account-new-name').trim().slice(0, 40) : '';
    const password = newUser ? valueOf('account-new-password') : '';
    if (password && password.length < 6) { setMessage('Choose a password with at least 6 characters.', 'error'); return; }
    setBusy(true);
    setMessage('Checking your code…');
    /* Reuse the saved challenge: never send a new code in the submit handler.
       A password on a new account is created here, so no extra code is needed later. */
    const args = {
      email: pendingOtp.email,
      verificationId: pendingOtp.verificationId,
      isExistingUser: pendingOtp.isExistingUser,
      token
    };
    if (newUser && password) args.password = password;
    const { data: signedIn, error } = await cloud.auth.verifyOtp(args);
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    if (signedIn) { session = signedIn; updateHeader(); }
    pendingOtp = null;
    formValues = {};
    saveProfile(Object.assign({ email }, name ? { name } : {}));
    messageSource = '';
    messageVars = null;
    closeModal();
    syncFromCloud();
  }

  async function signInWithPassword() {
    if (!cloud) return;
    const email = (valueOf('account-email').trim() || savedEmail()).trim();
    const password = valueOf('account-password');
    if (!EMAIL_RE.test(email)) { setMessage('Please enter a valid email address.', 'error'); return; }
    if (!password) { setMessage('Enter your password.', 'error'); return; }
    setBusy(true);
    setMessage('Signing you in…');
    const { data: signedIn, error } = await cloud.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { setMessage(passwordError(error), 'error'); return; }
    if (signedIn) { session = signedIn; updateHeader(); }
    saveProfile({ email });
    formValues = {};
    messageSource = '';
    messageVars = null;
    closeModal();
    syncFromCloud();
  }

  function saveName() {
    const name = valueOf('profile-name').trim().slice(0, 40);
    if (!name) { setMessage('Please enter a name.', 'error'); return; }
    formValues['profile-name'] = name;
    saveProfile({ name });
    setMessage("Saved — we'll call you {name}.", 'success', { name });
  }

  async function sendResetCode() {
    if (!cloud) return;
    if (typeof cloud.auth.resetPasswordForEmail !== 'function') {
      setMessage('Password setup is unavailable — please tell your teacher.', 'error');
      return;
    }
    const email = (valueOf('profile-email').trim() || sessionEmail()).trim();
    if (!EMAIL_RE.test(email)) { setMessage('Please enter a valid email address.', 'error'); return; }
    setBusy(true);
    setMessage('Sending a code…');
    const { data, error } = await cloud.auth.resetPasswordForEmail(email);
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    if (!data || typeof data.updateUser !== 'function') {
      setMessage('Password setup is unavailable — please tell your teacher.', 'error');
      return;
    }
    captureForm();
    passwordReset = { email, updateUser: data.updateUser };
    saveProfile({ email });
    renderModal();
    setMessage('Code sent to {email}. Enter it with your new password.', 'success', { email });
  }

  async function setNewPassword() {
    if (!cloud || !passwordReset) return;
    const code = valueOf('profile-reset-code').trim();
    const password = valueOf('profile-new-password');
    if (!code) { setMessage('Enter the code from your email.', 'error'); return; }
    if (password.length < 6) { setMessage('Choose a password with at least 6 characters.', 'error'); return; }
    setBusy(true);
    setMessage('Saving your password…');
    const { data: signedIn, error } = await passwordReset.updateUser({ nonce: code, password });
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    if (signedIn) { session = signedIn; updateHeader(); }
    passwordReset = null;
    formValues['profile-reset-code'] = '';
    formValues['profile-new-password'] = '';
    renderModal();
    setMessage('Password saved! Next time, sign in with your password — no email code needed.', 'success');
  }

  async function signOut() {
    if (!cloud) return;
    setBusy(true);
    /* Flush any queued profile/progress edits before the session disappears,
       otherwise a name saved moments ago could be lost from the cloud. */
    if (pendingKeys.length) {
      clearTimeout(pushTimer);
      await flushPending();
    }
    const { error } = await cloud.auth.signOut();
    setBusy(false);
    if (error) { setMessage(friendly(error), 'error'); return; }
    session = null;
    clearTimeout(pushTimer);
    pendingKeys = [];
    pendingOtp = null;
    passwordReset = null;
    view = 'account';
    /* Keep the address for the prefill, but drop the name so a shared device
       never shows the previous student's name. Cloud restores it on sign-in. */
    writeLocal(PROFILE_KEY, { email: savedEmail(), name: '', updatedAt: 0 });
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
        if (error) { messageSource = friendly(error); messageKind = 'error'; return; }
        if (callbackSession) {
          session = callbackSession;
          ['code', 'state', 'provider'].forEach((key) => url.searchParams.delete(key));
          history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
        }
      } else if (provider && provider !== 'workbuddy') {
        messageSource = 'That sign-in method is not available here. Please try again.';
        messageKind = 'error';
      }
    }
    const { data, error } = await cloud.auth.getSession();
    if (!error) session = data || null;
    updateHeader();
    if (session) { rememberSessionIdentity(); await syncFromCloud(); }
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!target || !target.closest) return;
      const langButton = target.closest('[data-lang]');
      if (langButton) { setLang(langButton.dataset.lang); return; }
      if (target.closest('#account-button') || target.closest('[data-account-open]')) { openModal(); return; }
      if (target.closest('#account-close') || target.closest('#account-close-bottom')) { closeModal(); return; }
      const mode = target.closest('[data-email-mode]');
      if (mode) {
        captureForm();
        emailMode = mode.dataset.emailMode;
        pendingOtp = null;
        renderModal();
        return;
      }
      if (target.closest('#account-change-email')) {
        captureForm();
        showEmailField = true;
        renderModal();
        return;
      }
      if (target.closest('#account-edit-profile')) { openProfile(); return; }
      if (target.closest('#account-back')) { backToAccount(); return; }
      if (target.closest('#account-reset-cancel')) { passwordReset = null; renderModal(); return; }
      if (target.closest('#account-reset-otp')) { pendingOtp = null; renderModal(); return; }
      if (target.closest('#workbuddy-login')) { workbuddyLogin(); return; }
      if (target.closest('#account-send-code')) { sendCode(); return; }
      if (target.closest('#account-send-reset')) { sendResetCode(); return; }
      if (target.closest('#account-sync-now')) { api.refresh(); return; }
      if (target.closest('#account-sign-out')) { signOut(); return; }
    });

    document.addEventListener('submit', (event) => {
      const id = event.target && event.target.id;
      if (!id) return;
      if (id === 'account-email-form') { event.preventDefault(); verifyCode(); }
      else if (id === 'account-password-form') { event.preventDefault(); signInWithPassword(); }
      else if (id === 'account-profile-form') { event.preventDefault(); saveName(); }
      else if (id === 'account-reset-form') { event.preventDefault(); setNewPassword(); }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && overlay && !overlay.hidden) closeModal();
      if (event.key === 'Enter' && event.target && event.target.id === 'account-email' && emailMode === 'code') {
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
    initLang();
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
      if (session) rememberSessionIdentity();
      if (overlay && !overlay.hidden) renderModal();
      if (event === 'SIGNED_IN' && session) syncFromCloud();
      if (event === 'SIGNED_OUT' && hadSession) setSync('idle', 'Progress is stored on this device');
    });
    try { await restoreAuth(); } catch (error) { setSync('error', friendly(error)); }
    renderModal();
  }

  init();
})();
