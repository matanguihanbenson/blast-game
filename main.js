const SCREENS = {
  splash: document.getElementById('splash'),
  welcome: document.getElementById('welcome'),
  levelSelect: document.getElementById('levelSelect'),
  gameplay: document.getElementById('gameplay'),
  quizClash: document.getElementById('quizClash'),
};

const loadingFill = document.getElementById('loadingFill');
const loadingText = document.getElementById('loadingText');
const bgmAudio = document.getElementById('bgmAudio');
const playBtn = document.getElementById('playBtn');
const quizClashBtn = document.getElementById('quizClashBtn');
const backBtn = document.getElementById('backBtn');
const backToLevelBtn = document.getElementById('backToLevelBtn');
const levelNodes = document.getElementById('levelNodes');
const levelLinks = document.getElementById('levelLinks');
const levelMapScroller = document.getElementById('levelMapScroller');
const levelSvg = document.getElementById('levelSvg');
const pathLine = document.getElementById('pathLine');
const levelInfo = document.getElementById('levelInfo');
const elfSprite = document.getElementById('elfSprite');
const elfCharacter = document.getElementById('elfCharacter');
const appEl = document.getElementById('app');
const joystick = document.getElementById('joystick');
const joystickStick = document.getElementById('joystickStick');
const attackBtn = document.getElementById('attackBtn');
const waveAnnouncement = document.getElementById('waveAnnouncement');
const waveAnnouncementText = document.getElementById('waveAnnouncementText');
const waveNumber = document.getElementById('waveNumber');
const enemiesContainer = document.getElementById('enemiesContainer');
const projectilesContainer = document.getElementById('projectilesContainer');
const waveProgressHud = document.getElementById('waveProgressHud');
const waveProgressLabel = document.getElementById('waveProgressLabel');
const waveProgressBar = document.getElementById('waveProgressBar');
const waveProgressFill = document.getElementById('waveProgressFill');
const powerupsContainer = document.getElementById('powerupsContainer');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalActions = document.getElementById('modalActions');
const castleEl = document.getElementById('castle');
const playerHpFill = document.getElementById('playerHpFill');
const castleHpFill = document.getElementById('castleHpFill');
const livesLabel = document.getElementById('livesLabel');
const gameplayBgMain = document.getElementById('gameplayBgMain');
const gameplayBgFade = document.getElementById('gameplayBgFade');
const waveFx = document.getElementById('waveFx');

// Quiz Clash (online multiplayer) elements
const qcBackBtn = document.getElementById('qcBackBtn');
const qcNet = document.getElementById('qcNet');
const qcSetup = document.getElementById('qcSetup');
const qcLobby = document.getElementById('qcLobby');
const qcBattle = document.getElementById('qcBattleStage');
const qcFirebaseConfig = document.getElementById('qcFirebaseConfig');
const qcSaveFirebaseBtn = document.getElementById('qcSaveFirebaseBtn');
const qcClearFirebaseBtn = document.getElementById('qcClearFirebaseBtn');
const qcFirebaseStatus = document.getElementById('qcFirebaseStatus');
const qcCreateBtn = document.getElementById('qcCreateBtn');
const qcJoinBtn = document.getElementById('qcJoinBtn');
const qcRoomCodeInput = document.getElementById('qcRoomCodeInput');
const qcSetupStatus = document.getElementById('qcSetupStatus');
const qcRoomCode = document.getElementById('qcRoomCode');
const qcCopyCodeBtn = document.getElementById('qcCopyCodeBtn');
const qcLobbyStatus = document.getElementById('qcLobbyStatus');
const qcNameInput = document.getElementById('qcNameInput');
const qcNameSaveBtn = document.getElementById('qcNameSaveBtn');
const qcNameHint = document.getElementById('qcNameHint');
const qcStepper = document.getElementById('qcStepper');
const qcStepName = document.getElementById('qcStepName');
const qcStepCategory = document.getElementById('qcStepCategory');
const qcStepBattle = document.getElementById('qcStepBattle');
const qcPrevStepBtn = document.getElementById('qcPrevStepBtn');
const qcNextStepBtn = document.getElementById('qcNextStepBtn');
const qcCategorySelect = document.getElementById('qcCategorySelect');
const qcStage = document.getElementById('qcStage');
const qcReadyStatus = document.getElementById('qcReadyStatus');
const qcReadyBtn = document.getElementById('qcReadyBtn');
const qcCountdown = document.getElementById('qcCountdown');
const qcToss = document.getElementById('qcToss');
const qcPickHeads = document.getElementById('qcPickHeads');
const qcPickTails = document.getElementById('qcPickTails');
const qcLeftHp = document.getElementById('qcLeftHp');
const qcRightHp = document.getElementById('qcRightHp');
const qcLeftName = document.getElementById('qcLeftName');
const qcRightName = document.getElementById('qcRightName');
const qcLeftOutcome = document.getElementById('qcLeftOutcome');
const qcRightOutcome = document.getElementById('qcRightOutcome');
const qcRound = document.getElementById('qcRound');
const qcTimer = document.getElementById('qcTimer');
const qcPrompt = document.getElementById('qcPrompt');
const qcChoices = document.getElementById('qcChoices');
const qcResult = document.getElementById('qcResult');
const qcArena = document.getElementById('qcArena');
const qcQuestionModal = document.getElementById('qcQuestionModal');
const qcCutscene = document.getElementById('qcCutscene');
const qcCutsceneTitle = document.getElementById('qcCutsceneTitle');
const qcCutsceneSub = document.getElementById('qcCutsceneSub');
let qcCutsceneTimer = 0;

// Firebase config is embedded; no user setup UI.
const QUIZ_CLASH_ROOMS_PATH = 'quizClashRooms';

// Default Firebase config for Quiz Clash. This is safe to ship in client code (Firebase apiKey is not a secret),
// but you still must enable Realtime Database + Anonymous Auth in the Firebase console.
const QUIZ_CLASH_DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBBh6T4CfMtD4X2yyG7KZquDVRu6o_CJvI',
  authDomain: 'blast-1f431.firebaseapp.com',
  projectId: 'blast-1f431',
  storageBucket: 'blast-1f431.firebasestorage.app',
  messagingSenderId: '54727007067',
  appId: '1:54727007067:web:3b12c3e90c36c5977fd87e',
  measurementId: 'G-DKWXVFHD9K',
  // If you created a custom RTDB instance, paste the real databaseURL in the UI.
  databaseURL: 'https://blast-1f431-default-rtdb.asia-southeast1.firebasedatabase.app',
};

// If true, the client will attempt Firebase Anonymous Auth.
// Leave false to avoid identitytoolkit errors when Auth isn't configured.
const QUIZ_CLASH_USE_ANON_AUTH = false;

const qcRuntime = {
  fb: {
    app: null,
    db: null,
    auth: null,
    uid: null,
    offsetMs: 0,
    api: null,
  },
  roomCode: null,
  roomRef: null,
  roomCb: null,
  roomUnsub: null,
  roomPollTimer: 0,
  roomLastSig: '',
  lastRoom: null,
  localCategory: null,
  lastRenderedRound: -1,
  answeredRound: -1,
  nextRoundScheduledFor: -1,
  lastAttackId: null,
  timerRaf: 0,
  resolveTimer: 0,
  isReady: false,
  modalRound: -1,
  closedRound: -1,
  resultTimer: 0,
  lastChoiceTapAt: 0,
  lastChoiceTapRound: -1,
  lastChoiceTapIndex: -1,
  localName: '',
  onboardingStep: 1,
  finishedShownFor: null,
  resolveLockUntil: 0,
};

let bgTransitionTimer = 0;
let waveFxInitialized = false;
let cachedUiScale = 1;
let bgmStarted = false;
let bgmUnlockListenersBound = false;
let bgmUnlockHandler = null;

function unbindBgmUnlockListeners() {
  if (!bgmUnlockListenersBound || !bgmUnlockHandler) return;
  window.removeEventListener('pointerdown', bgmUnlockHandler, true);
  window.removeEventListener('touchstart', bgmUnlockHandler, true);
  window.removeEventListener('keydown', bgmUnlockHandler, true);
  bgmUnlockListenersBound = false;
  bgmUnlockHandler = null;
}

function bindBgmUnlockListeners() {
  if (bgmUnlockListenersBound || bgmStarted || !bgmAudio) return;
  bgmUnlockHandler = () => {
    startBgmIfPossible();
  };
  bgmUnlockListenersBound = true;
  window.addEventListener('pointerdown', bgmUnlockHandler, { capture: true });
  window.addEventListener('touchstart', bgmUnlockHandler, { capture: true });
  window.addEventListener('keydown', bgmUnlockHandler, { capture: true });
}

function startBgmIfPossible() {
  if (!bgmAudio || bgmStarted) return;
  bgmAudio.volume = 0.4;
  const playPromise = bgmAudio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        bgmStarted = true;
        unbindBgmUnlockListeners();
      })
      .catch(() => {
        bindBgmUnlockListeners();
      });
    return;
  }
  bgmStarted = true;
  unbindBgmUnlockListeners();
}

const QC_NAME_STORAGE_KEY = 'blast.qc.name';
const QC_NAME_MIN_LEN = 2;
const QC_TOTAL_QUESTIONS = 10;

async function qcResetRoomToLobby() {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const code = qcRuntime.roomCode;
  if (!api || !db || !code) return;

  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/phase`] = 'lobby';
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/winnerUid`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/finishedAt`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/currentRound`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/result`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/answers`] = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/attack`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/ready`] = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftHp`] = 100;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightHp`] = 100;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftScore`] = 0;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightScore`] = 0;
  await api.update(api.ref(db), updates);
}

function qcRenderBattleOutcomeLabels({ leftText = '', rightText = '', leftWin = false, rightWin = false }) {
  if (qcLeftOutcome) {
    qcLeftOutcome.textContent = leftText;
    qcLeftOutcome.classList.toggle('isVisible', !!leftText);
    qcLeftOutcome.classList.toggle('isWin', !!leftText && leftWin);
    qcLeftOutcome.classList.toggle('isLose', !!leftText && !leftWin);
  }
  if (qcRightOutcome) {
    qcRightOutcome.textContent = rightText;
    qcRightOutcome.classList.toggle('isVisible', !!rightText);
    qcRightOutcome.classList.toggle('isWin', !!rightText && rightWin);
    qcRightOutcome.classList.toggle('isLose', !!rightText && !rightWin);
  }
}

function qcOpenFinalResultModal(room, uid, view) {
  const battle = room && room.battle ? room.battle : {};
  const leftScore = typeof battle.leftScore === 'number' ? battle.leftScore : 0;
  const rightScore = typeof battle.rightScore === 'number' ? battle.rightScore : 0;
  const leftName = (view.leftUid && room.players && room.players[view.leftUid] && room.players[view.leftUid].name) ? room.players[view.leftUid].name : 'Player';
  const rightName = (view.rightUid && room.players && room.players[view.rightUid] && room.players[view.rightUid].name) ? room.players[view.rightUid].name : 'Opponent';
  const winnerUid = room.winnerUid || null;
  let verdict = 'Match Result: Draw';
  if (winnerUid) verdict = winnerUid === uid ? 'Match Result: Win 🎉' : 'Match Result: Lose';

  openModal({
    type: 'completion',
    title: 'Quiz Clash Result',
    bodyHtml:
      `<div class="completionSummary">${verdict}</div>` +
      `<div class="completionMeta" style="margin-bottom:6px;">${leftName}: <strong>${leftScore} pt(s)</strong></div>` +
      `<div class="completionMeta">${rightName}: <strong>${rightScore} pt(s)</strong></div>`,
    actions: [
      {
        label: 'Main Menu',
        secondary: true,
        onClick: async () => {
          closeModal();
          await qcLeaveRoom();
          setScreen('welcome');
        },
      },
      {
        label: 'Quiz Clash Lobby',
        onClick: async () => {
          closeModal();
          await qcResetRoomToLobby();
          qcShowSection('lobby');
          qcSetLobbyStatus('Back in lobby. Ready up to start again.');
        },
      },
    ],
  });
}

function qcNormalizeName(name) {
  return String(name || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 16);
}

function qcIsNameValid(name) {
  const n = qcNormalizeName(name);
  return n.length >= QC_NAME_MIN_LEN;
}

function qcGetLocalName() {
  if (qcRuntime.localName) return qcRuntime.localName;
  try {
    const v = localStorage.getItem(QC_NAME_STORAGE_KEY);
    if (v) qcRuntime.localName = qcNormalizeName(v);
  } catch {
    // ignore
  }
  return qcRuntime.localName;
}

function qcSetLocalName(name) {
  const n = qcNormalizeName(name);
  qcRuntime.localName = n;
  try {
    if (n) localStorage.setItem(QC_NAME_STORAGE_KEY, n);
  } catch {
    // ignore
  }
  return n;
}

function qcSetFirebaseStatus(msg) {
  // We removed the Firebase setup card; reuse lobby status if needed.
  const text = msg || '';
  if (qcFirebaseStatus) qcFirebaseStatus.textContent = text;
  if (qcSetupStatus) qcSetupStatus.textContent = text;
  qcSetLobbyStatus(text);
}

function qcSetLobbyStatus(msg) {
  if (!qcLobbyStatus) return;
  qcLobbyStatus.textContent = msg || '';
}

function qcIsOnline() {
  return !!navigator.onLine;
}

function qcUpdateNetBadge() {
  if (!qcNet) return;
  const online = qcIsOnline();
  qcNet.textContent = online ? 'Online' : 'Offline';
  qcNet.classList.toggle('isOnline', online);
}

window.addEventListener('online', qcUpdateNetBadge);
window.addEventListener('offline', qcUpdateNetBadge);

function qcSafeParseJson(str) {
  try {
    return JSON.parse(str);
  } catch {
    // Allow pasting a code snippet like: const firebaseConfig = { ... };
    // We just extract the object and attempt JSON.parse.
    try {
      const m = String(str || '').match(/\{[\s\S]*\}/);
      if (!m) return null;
      return JSON.parse(m[0]);
    } catch {
      return null;
    }
  }
}

function qcGetEmbeddedFirebaseConfig() {
  // Ensure RTDB has a databaseURL.
  const cfg = { ...QUIZ_CLASH_DEFAULT_FIREBASE_CONFIG };
  if (!cfg.databaseURL && cfg.projectId) {
    cfg.databaseURL = `https://${cfg.projectId}-default-rtdb.firebaseio.com`;
  }
  return cfg;
}

function qcServerNowMs() {
  return Date.now() + (qcRuntime.fb.offsetMs || 0);
}

function qcHashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function qcMulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6D2B79F5;
    let x = t;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function qcGetQuestionBank() {
  const bank = window.PHYSICS_QUESTION_BANK;
  return Array.isArray(bank) ? bank : [];
}

function qcGetDifficulties() {
  const bank = qcGetQuestionBank();
  const set = new Set();
  for (const q of bank) {
    const diff = (q && q.difficulty) ? String(q.difficulty) : 'Easy';
    set.add(diff);
  }
  const order = ['Easy', 'Medium', 'Hard'];
  return [...set].sort((a, b) => {
    const ia = order.indexOf(a);
    const ib = order.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return a.localeCompare(b);
  });
}

function qcPopulateDifficultySelect() {
  if (!qcCategorySelect) return;
  const diffs = qcGetDifficulties();
  qcCategorySelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Select difficulty';
  placeholder.disabled = true;
  placeholder.selected = true;
  qcCategorySelect.appendChild(placeholder);
  for (const diff of diffs) {
    const opt = document.createElement('option');
    opt.value = diff;
    opt.textContent = diff;
    qcCategorySelect.appendChild(opt);
  }
  qcCategorySelect.value = '';
}

function qcPickQuestionIndex(difficulty, roomCode, roundN) {
  const bank = qcGetQuestionBank();
  const indices = [];
  for (let i = 0; i < bank.length; i++) {
    const q = bank[i];
    const diff = (q && q.difficulty) ? String(q.difficulty) : 'Easy';
    if (diff === difficulty) indices.push(i);
  }
  const pool = indices.length ? indices : bank.map((_, i) => i);
  if (!pool.length) return 0;
  const seed = qcHashString(`${roomCode}|${difficulty}|${roundN}`);
  const rng = qcMulberry32(seed);
  const idx = Math.floor(rng() * pool.length);
  return pool[idx] || 0;
}

async function qcEnsureFirebaseReady() {
  qcUpdateNetBadge();
  if (qcRuntime.fb.db && qcRuntime.fb.uid) return true;

  if (!qcIsOnline()) {
    qcSetFirebaseStatus('Offline. Connect to the internet to play online.');
    return false;
  }
  const cfgNorm = qcGetEmbeddedFirebaseConfig();

  try {
    const [{ initializeApp }, dbMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js'),
    ]);

    const app = initializeApp(cfgNorm, 'blast-quiz-clash');
    const db = dbMod.getDatabase(app);

    qcRuntime.fb.app = app;
    qcRuntime.fb.db = db;
    qcRuntime.fb.uid = `guest_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
    qcRuntime.fb.api = { authMod: null, dbMod };

    if (QUIZ_CLASH_USE_ANON_AUTH) {
      try {
        const authMod = await import('https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js');
        const auth = authMod.getAuth(app);
        await authMod.signInAnonymously(auth);
        qcRuntime.fb.auth = auth;
        if (auth.currentUser && auth.currentUser.uid) qcRuntime.fb.uid = auth.currentUser.uid;
        qcRuntime.fb.api.authMod = authMod;
      } catch (authErr) {
        const authMsg = authErr && authErr.message ? authErr.message : String(authErr);
        qcSetFirebaseStatus(`Auth disabled for now (${authMsg}). Using guest UID.`);
      }
    }

    // Track server time offset.
    const offRef = dbMod.ref(db, '.info/serverTimeOffset');
    dbMod.onValue(offRef, (snap) => {
      const v = snap.val();
      qcRuntime.fb.offsetMs = typeof v === 'number' ? v : 0;
    });

    qcSetFirebaseStatus('Firebase connected.');
    return true;
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    const hint = (String(msg).includes('CONFIGURATION_NOT_FOUND') || String(msg).includes('identitytoolkit'))
      ? ' (Fix: Firebase Console → Authentication → enable Anonymous; also check API key restrictions in Google Cloud.)'
      : '';
    qcSetFirebaseStatus(`Firebase init failed: ${msg}${hint}`);
    return false;
  }
}

function qcShowSection(which) {
  if (qcSetup) qcSetup.style.display = which === 'setup' ? '' : 'none';
  if (qcLobby) qcLobby.style.display = which === 'lobby' ? '' : 'none';
  if (qcBattle) qcBattle.style.display = which === 'battle' ? '' : 'none';
}

function qcNormalizeRoomCode(code) {
  return String(code || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8);
}

function qcIsJoinableRoom(room) {
  if (!room || typeof room !== 'object') return false;
  if (!room.creatorUid) return false;
  if (!room.players || typeof room.players !== 'object') return false;
  return true;
}

function qcGenerateRoomCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const bytes = new Uint8Array(6);
  if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  for (let i = 0; i < bytes.length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

function qcUnsubscribeRoom() {
  const { db } = qcRuntime.fb;
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  if (qcRuntime.roomUnsub) {
    try {
      qcRuntime.roomUnsub();
    } catch {
      // ignore
    }
    qcRuntime.roomUnsub = null;
  } else if (db && api && qcRuntime.roomRef && qcRuntime.roomCb) {
    try {
      api.off(qcRuntime.roomRef, 'value', qcRuntime.roomCb);
    } catch {
      // ignore
    }
  }
  if (qcRuntime.roomPollTimer) {
    clearInterval(qcRuntime.roomPollTimer);
    qcRuntime.roomPollTimer = 0;
  }
  qcRuntime.roomCb = null;
  qcRuntime.roomRef = null;
  qcRuntime.lastRoom = null;
  qcRuntime.roomLastSig = '';
  qcRuntime.roomCode = null;
  qcRuntime.lastRenderedRound = -1;
  qcRuntime.answeredRound = -1;
  qcRuntime.nextRoundScheduledFor = -1;
  qcRuntime.lastAttackId = null;
  qcRuntime.finishedShownFor = null;
  qcRuntime.isReady = false;
  qcRuntime.onboardingStep = 1;
}

function qcBuildRoomSig(room) {
  if (!room || typeof room !== 'object') return '';
  const roundN = room.currentRound && room.currentRound.n ? room.currentRound.n : 0;
  const roundAnswers = room.answers && room.answers[roundN] ? room.answers[roundN] : null;
  return JSON.stringify({
    phase: room.phase || '',
    difficulty: room.difficulty || '',
    currentRound: room.currentRound || null,
    result: room.result || null,
    attack: room.attack || null,
    battle: room.battle || null,
    winnerUid: room.winnerUid || null,
    finishedAt: room.finishedAt || null,
    ready: room.ready || null,
    roundAnswers,
  });
}

async function qcLeaveRoom() {
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;

  if (qcRuntime.timerRaf) {
    cancelAnimationFrame(qcRuntime.timerRaf);
    qcRuntime.timerRaf = 0;
  }
  if (qcRuntime.resolveTimer) {
    clearInterval(qcRuntime.resolveTimer);
    qcRuntime.resolveTimer = 0;
  }

  qcUnsubscribeRoom();

  if (uid && code && api && db) {
    const updates = {};
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/presence/${uid}`] = null;
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/players/${uid}/leftAt`] = qcServerNowMs();
    try {
      await api.update(api.ref(db), updates);
    } catch {
      // ignore
    }
  }

  qcShowSection('setup');
  qcRenderBattleOutcomeLabels({ leftText: '', rightText: '' });
  qcCloseQuestionModal();
  qcClearChoices();
}

function qcSubscribeToRoom(code) {
  const api = qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const roomRef = api.ref(db, `${QUIZ_CLASH_ROOMS_PATH}/${code}`);

  qcUnsubscribeRoom();
  qcRuntime.roomCode = code;
  qcRuntime.roomRef = roomRef;
  qcRuntime.finishedShownFor = null;
  qcRuntime.roomLastSig = '';

  const cb = (snap) => {
    const room = snap.val();
    qcRuntime.lastRoom = room;
    if (!room) {
      qcSetLobbyStatus('Room does not exist.');
      qcShowSection('setup');
      return;
    }
    qcRuntime.roomLastSig = qcBuildRoomSig(room);
    qcRenderRoom(room);
  };

  qcRuntime.roomCb = cb;
  const unsub = api.onValue(roomRef, cb);
  qcRuntime.roomUnsub = typeof unsub === 'function' ? unsub : null;

  qcRuntime.roomPollTimer = setInterval(async () => {
    if (qcRuntime.roomCode !== code) return;
    try {
      const snap = await api.get(roomRef);
      const room = snap ? snap.val() : null;
      if (!room) return;
      const sig = qcBuildRoomSig(room);
      if (sig === qcRuntime.roomLastSig) return;
      qcRuntime.roomLastSig = sig;
      qcRuntime.lastRoom = room;
      qcRenderRoom(room);
    } catch {
      // ignore polling errors; onValue remains primary realtime path
    }
  }, 800);
}

async function qcCreateRoom() {
  const ok = await qcEnsureFirebaseReady();
  if (!ok) return;

  const api = qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;

  const code = qcGenerateRoomCode();
  const roomRef = api.ref(db, `${QUIZ_CLASH_ROOMS_PATH}/${code}`);

  const now = qcServerNowMs();
  const localName = qcGetLocalName();
  const room = {
    createdAt: now,
    creatorUid: uid,
    phase: 'lobby',
    ready: {},
    difficulty: null,
    battle: { leftHp: 100, rightHp: 100 },
    currentRound: null,
    answers: {},
    result: null,
    attack: null,
    players: {},
    presence: {},
  };
  room.players[uid] = { name: localName || '', joinedAt: now };
  room.presence[uid] = true;

  try {
    await api.set(roomRef, room);
  } catch (err) {
    qcSetFirebaseStatus(`Create failed: ${err && err.message ? err.message : String(err)}`);
    return;
  }

  await qcJoinRoom(code);
}

async function qcJoinRoom(codeRaw) {
  const ok = await qcEnsureFirebaseReady();
  if (!ok) return;

  const api = qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcNormalizeRoomCode(codeRaw);
  if (!code) {
    qcSetFirebaseStatus('Enter a room code.');
    return;
  }

  if (qcRuntime.roomCode && qcRuntime.roomCode !== code) {
    await qcLeaveRoom();
  }

  const roomRef = api.ref(db, `${QUIZ_CLASH_ROOMS_PATH}/${code}`);
  let room = null;
  try {
    const roomSnap = await api.get(roomRef);
    room = roomSnap ? roomSnap.val() : null;
  } catch (err) {
    qcSetFirebaseStatus(`Join failed: ${err && err.message ? err.message : String(err)}`);
    return;
  }

  if (!room) {
    qcSetFirebaseStatus('Room does not exist.');
    return;
  }

  if (!qcIsJoinableRoom(room)) {
    qcSetFirebaseStatus('Room does not exist.');
    return;
  }

  const playerIds = Object.keys(room.players || {});
  const isAlreadyInRoom = !!(uid && room.players && room.players[uid]);
  const isLobbyRoom = room.phase === 'lobby';
  if (!isLobbyRoom && !isAlreadyInRoom) {
    qcSetFirebaseStatus('Room does not exist.');
    return;
  }
  if (!isAlreadyInRoom && playerIds.length >= 2) {
    qcSetFirebaseStatus('Room is full.');
    return;
  }

  const baseRef = api.ref(db);
  const now = qcServerNowMs();
  const localName = qcGetLocalName();
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/players/${uid}/name`] = localName || '';
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/players/${uid}/joinedAt`] = now;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/presence/${uid}`] = true;
  try {
    await api.update(baseRef, updates);
  } catch (err) {
    qcSetFirebaseStatus(`Join failed: ${err && err.message ? err.message : String(err)}`);
    return;
  }

  // Auto-remove presence on disconnect.
  try {
    const presenceRef = api.ref(db, `${QUIZ_CLASH_ROOMS_PATH}/${code}/presence/${uid}`);
    api.onDisconnect(presenceRef).remove();
  } catch {
    // ignore
  }

  qcSubscribeToRoom(code);
  qcShowSection('lobby');
  if (qcRoomCode) qcRoomCode.textContent = code;
}

async function qcUpdateRoomDifficulty(difficulty) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const code = qcRuntime.roomCode;
  if (!api || !db || !code) return;
  const diff = String(difficulty || '').trim();
  if (!diff) return;
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/difficulty`] = diff;
  await api.update(api.ref(db), updates);
}

async function qcUpdateMyName(name) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!api || !db || !uid || !code) return false;
  const n = qcNormalizeName(name);
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/players/${uid}/name`] = n;
  await api.update(api.ref(db), updates);
  return true;
}

function qcUpdateStepper(nameOk, difficultyOk, readyOk) {
  if (!qcStepper) return;
  const steps = qcStepper.querySelectorAll('.qcStep[data-step]');
  const currentStep = Math.max(1, Math.min(3, qcRuntime.onboardingStep || 1));
  steps.forEach((el) => {
    const step = parseInt(el.getAttribute('data-step') || '0', 10);
    el.classList.remove('isActive', 'isDone');
    if (step === 1 && nameOk) el.classList.add('isDone');
    if (step === 2 && difficultyOk) el.classList.add('isDone');
    if (step === 3 && readyOk) el.classList.add('isDone');
    if (step === currentStep) el.classList.add('isActive');
  });
}

function qcUpdateStepContent(nameOk, difficultyOk) {
  const step = Math.max(1, Math.min(3, qcRuntime.onboardingStep || 1));
  if (qcStepName) qcStepName.classList.toggle('isActive', step === 1);
  if (qcStepCategory) qcStepCategory.classList.toggle('isActive', step === 2);
  if (qcStepBattle) qcStepBattle.classList.toggle('isActive', step === 3);

  if (qcPrevStepBtn) qcPrevStepBtn.disabled = step <= 1;
  if (qcNextStepBtn) {
    const canNext = (step === 1 && nameOk) || (step === 2 && difficultyOk) || step >= 3;
    qcNextStepBtn.disabled = !canNext;
    qcNextStepBtn.textContent = step >= 3 ? 'Done' : 'Next';
  }
}

function qcSetOnboardingStep(step, nameOk, difficultyOk) {
  qcRuntime.onboardingStep = Math.max(1, Math.min(3, step));
  qcUpdateStepper(nameOk, difficultyOk, false);
  qcUpdateStepContent(nameOk, difficultyOk);
}

async function qcSetReady(ready) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!api || !db || !uid || !code) return;
  qcRuntime.isReady = !!ready;
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/ready/${uid}`] = !!ready;
  await api.update(api.ref(db), updates);
}

async function qcRunCoinToss(pick) {
  const room = qcRuntime.lastRoom;
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!room || !api || !db || !uid || !code) return;
  if (room.coinToss) return;
  if (uid !== room.creatorUid) return;
  const pickNorm = pick === 'tails' ? 'tails' : 'heads';

  const players = Object.keys(room.players || {});
  const otherUid = players.find((p) => p !== room.creatorUid) || null;
  if (!otherUid) {
    qcSetLobbyStatus('Waiting for opponent…');
    return;
  }

  const result = Math.random() < 0.5 ? 'heads' : 'tails';
  const chooserUid = (result === pickNorm) ? room.creatorUid : otherUid;
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/coinToss`] = {
    creatorPick: pickNorm,
    result,
    chooserUid,
    joinerPick: pickNorm === 'heads' ? 'tails' : 'heads',
    at: qcServerNowMs(),
  };
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/categoryChooserUid`] = chooserUid;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/resolvedCategory`] = null;
  await api.update(api.ref(db), updates);
}

async function qcResolveCategoryIfReady(room) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const code = qcRuntime.roomCode;
  if (!api || !db || !code) return;
  if (room.resolvedCategory || room.categoryChooserUid || room.coinToss) return;

  const uids = Object.keys(room.players || {});
  if (uids.length < 2) return;
  const c0 = room.playerCategory ? room.playerCategory[uids[0]] : null;
  const c1 = room.playerCategory ? room.playerCategory[uids[1]] : null;
  if (!c0 || !c1) return;

  if (c0 === c1) {
    const updates = {};
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/resolvedCategory`] = c0;
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/categoryChooserUid`] = null;
    await api.update(api.ref(db), updates);
  }
}

async function qcStartBattleIfReady(room) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const code = qcRuntime.roomCode;
  const uid = qcRuntime.fb.uid;
  if (!api || !db || !code || !uid) return;
  if (uid !== room.creatorUid) return;
  if (room.phase !== 'lobby') return;
  if (!room.difficulty) return;
  if (!qcAreBothReady(room)) return;
  if (room.currentRound) return;

  const roundN = 1;
  const qIndex = qcPickQuestionIndex(room.difficulty, code, roundN);
  const startAt = qcServerNowMs() + 800;
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/phase`] = 'battle';
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftHp`] = 100;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightHp`] = 100;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftScore`] = 0;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightScore`] = 0;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/winnerUid`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/finishedAt`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/currentRound`] = {
    n: roundN,
    qIndex,
    startedAt: startAt,
    durationMs: 15000,
    status: 'active',
  };
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/result`] = null;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/answers`] = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/ready`] = {};
  await api.update(api.ref(db), updates);
}

function qcSetHpFill(el, hp) {
  if (!el) return;
  const v = clamp(hp, 0, 100);
  el.style.width = `${v}%`;
}

function qcClearChoices() {
  if (!qcChoices) return;
  qcChoices.innerHTML = '';
  const bar = document.getElementById('qcLetterBar');
  if (bar) bar.innerHTML = '';
}

function qcShowCutscene(title, subtitle) {
  if (!qcCutscene) return;
  if (qcCutsceneTimer) clearTimeout(qcCutsceneTimer);
  if (qcCutsceneTitle) qcCutsceneTitle.textContent = title || 'Round Complete';
  if (qcCutsceneSub) qcCutsceneSub.textContent = subtitle || 'Get ready…';
  qcCutscene.classList.add('isOpen');
  qcCutscene.setAttribute('aria-hidden', 'false');
  qcCutsceneTimer = setTimeout(() => {
    qcHideCutscene();
  }, 900);
}

function qcHideCutscene() {
  if (!qcCutscene) return;
  qcCutscene.classList.remove('isOpen');
  qcCutscene.setAttribute('aria-hidden', 'true');
  if (qcCutsceneTimer) {
    clearTimeout(qcCutsceneTimer);
    qcCutsceneTimer = 0;
  }
}

function qcSetCountdownText(txt) {
  if (!qcCountdown) return;
  qcCountdown.textContent = txt || '—';
}

function qcCountPresent(room) {
  return Object.keys(room && room.presence ? room.presence : {}).filter((k) => room.presence && room.presence[k]).length;
}

function qcGetPlayerUids(room) {
  return Object.keys(room && room.players ? room.players : {});
}

function qcAreBothReady(room) {
  const uids = qcGetPlayerUids(room);
  if (uids.length < 2) return false;
  const r = room && room.ready ? room.ready : null;
  return !!(r && r[uids[0]] && r[uids[1]]);
}

function qcRenderQuestion(room) {
  const round = room.currentRound;
  if (!round || !qcPrompt || !qcChoices) return;
  const bank = qcGetQuestionBank();
  const q = bank[round.qIndex] || bank[0];
  if (!q) return;

  const letterForIndex = (idx) => {
    const base = 65;
    return (Number.isInteger(idx) && idx >= 0 && idx < 26) ? String.fromCharCode(base + idx) : '?';
  };

  const ensureLetterBar = () => {
    if (!qcChoices) return null;
    let bar = document.getElementById('qcLetterBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'qcLetterBar';
      bar.className = 'qcLetterBar';
      qcChoices.insertAdjacentElement('afterend', bar);
      bar.addEventListener('click', (e) => {
        const target = e.target;
        const btn = target && target.closest ? target.closest('button.qcLetterBtn') : null;
        if (!btn || btn.disabled) return;
        const idx = Number(btn.dataset.choiceIndex);
        if (!Number.isInteger(idx) || idx < 0) return;
        qcSubmitAnswer(idx);
      });
    }
    return bar;
  };

  qcPrompt.textContent = q.prompt || 'Question…';
  qcClearChoices();

  const n = round.n || 1;
  const isResolved = room.result && room.result.n === n;
  const notStartedYet = !!(round.startedAt && qcServerNowMs() < round.startedAt);
  const locked = isResolved || notStartedYet;
  const myUid = qcRuntime.fb.uid;
  const myAns = (room.answers && room.answers[n] && myUid) ? room.answers[n][myUid] : null;
  const selectedChoiceIndex = myAns && typeof myAns.choiceIndex === 'number' ? myAns.choiceIndex : -1;

  (q.choices || []).forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qcChoice';
    btn.dataset.choiceIndex = String(idx);
    const label = document.createElement('span');
    label.className = 'qcChoiceText';
    label.textContent = c && c.t ? c.t : `Choice ${idx + 1}`;
    const mark = document.createElement('span');
    mark.className = 'qcChoiceMark';
    mark.setAttribute('aria-hidden', 'true');
    btn.appendChild(label);
    btn.appendChild(mark);
    btn.disabled = locked;
    btn.classList.toggle('isSelected', idx === selectedChoiceIndex);
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      qcSubmitAnswer(idx);
    });
    qcChoices.appendChild(btn);
  });

  // Render letter buttons below choices (one line).
  const bar = ensureLetterBar();
  if (bar) {
    bar.innerHTML = '';
    const choicesCount = Array.isArray(q.choices) ? q.choices.length : 0;
    for (let idx = 0; idx < choicesCount; idx += 1) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'qcLetterBtn';
      b.dataset.choiceIndex = String(idx);
      b.textContent = letterForIndex(idx);
      b.disabled = locked;
      b.classList.toggle('isSelected', idx === selectedChoiceIndex);
      bar.appendChild(b);
    }
  }

  const submitFromTarget = (e) => {
    const target = e.target;
    if (!target || !qcChoices) return;
    const btn = target.closest ? target.closest('button.qcChoice') : null;
    if (!btn || btn.disabled) return;
    const idx = Number(btn.dataset.choiceIndex);
    if (!Number.isInteger(idx) || idx < 0) return;
    const nowPerf = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const roomNow = qcRuntime.lastRoom;
    const roundNow = roomNow && roomNow.currentRound ? (roomNow.currentRound.n || 1) : -1;
    if (
      qcRuntime.lastChoiceTapRound === roundNow &&
      qcRuntime.lastChoiceTapIndex === idx &&
      (nowPerf - qcRuntime.lastChoiceTapAt) < 140
    ) {
      return;
    }
    qcRuntime.lastChoiceTapAt = nowPerf;
    qcRuntime.lastChoiceTapRound = roundNow;
    qcRuntime.lastChoiceTapIndex = idx;
    e.preventDefault();
    e.stopPropagation();
    qcSubmitAnswer(idx);
  };
  const supportsPointer = typeof window !== 'undefined' && 'PointerEvent' in window;
  qcChoices.onpointerdown = supportsPointer ? submitFromTarget : null;
  qcChoices.onclick = supportsPointer ? null : submitFromTarget;

  qcOpenQuestionModal();
}

function qcOpenQuestionModal() {
  if (!qcQuestionModal) return;
  qcQuestionModal.classList.add('isOpen');
  qcQuestionModal.setAttribute('aria-hidden', 'false');
}

function qcCloseQuestionModal() {
  if (!qcQuestionModal) return;
  qcQuestionModal.classList.remove('isOpen');
  qcQuestionModal.setAttribute('aria-hidden', 'true');
}

function qcPlayAttackAfterQuestionHidden(fromSide) {
  const playWithWindup = (() => {
    let done = false;
    return () => {
      if (done) return;
      done = true;
      setTimeout(() => qcPlayAttack(fromSide), 120);
    };
  })();

  if (!qcQuestionModal || !qcQuestionModal.classList.contains('isOpen')) {
    playWithWindup();
    return;
  }

  qcQuestionModal.addEventListener('transitionend', (e) => {
    if (e && e.target !== qcQuestionModal) return;
    playWithWindup();
  }, { once: true });

  qcCloseQuestionModal();
  setTimeout(playWithWindup, 260);
}

function qcUpdateTimer(room) {
  if (!qcTimer) return;
  const round = room.currentRound;
  if (!round || !round.startedAt) {
    qcTimer.textContent = '—';
    qcSetCountdownText('—');
    return;
  }
  const dur = typeof round.durationMs === 'number' ? round.durationMs : 15000;
  const now = qcServerNowMs();
  const remMs = Math.max(0, (round.startedAt + dur) - now);
  qcTimer.textContent = (remMs / 1000).toFixed(1);

  if (round.startedAt && now < round.startedAt) {
    const pre = Math.max(0, round.startedAt - now);
    qcSetCountdownText(`${(pre / 1000).toFixed(1)}s`);
  } else {
    qcSetCountdownText('');
    if (qcChoices) {
      const n = round.n || 1;
      const isResolved = room.result && room.result.n === n;
      if (!isResolved) {
        qcChoices.querySelectorAll('button.qcChoice:disabled').forEach((btn) => {
          btn.disabled = false;
        });
        const bar = document.getElementById('qcLetterBar');
        if (bar) {
          bar.querySelectorAll('button.qcLetterBtn:disabled').forEach((btn) => {
            btn.disabled = false;
          });
        }
      }
    }
  }
}

function qcSetSelectedChoiceUI(choiceIndex) {
  if (qcChoices) {
    qcChoices.querySelectorAll('button.qcChoice').forEach((btn) => {
      const isSelected = Number(btn.dataset.choiceIndex) === choiceIndex;
      btn.classList.toggle('isSelected', isSelected);
    });
  }
  const bar = document.getElementById('qcLetterBar');
  if (bar) {
    bar.querySelectorAll('button.qcLetterBtn').forEach((btn) => {
      const isSelected = Number(btn.dataset.choiceIndex) === choiceIndex;
      btn.classList.toggle('isSelected', isSelected);
    });
  }
}

function qcStartTimerLoop() {
  if (qcRuntime.timerRaf) return;
  if (!qcRuntime.resolveTimer) {
    qcRuntime.resolveTimer = setInterval(() => {
      const room = qcRuntime.lastRoom;
      if (room && room.phase === 'battle') {
        qcCreatorResolveRoundIfNeeded(room).catch(() => {});
      }
    }, 250);
  }
  const tick = () => {
    const room = qcRuntime.lastRoom;
    if (room) {
      qcUpdateTimer(room);
      if (room.phase === 'battle') {
        qcCreatorResolveRoundIfNeeded(room).catch(() => {});
      }
    }
    qcRuntime.timerRaf = requestAnimationFrame(tick);
  };
  qcRuntime.timerRaf = requestAnimationFrame(tick);
}

function qcStopTimerLoop() {
  if (!qcRuntime.timerRaf) return;
  cancelAnimationFrame(qcRuntime.timerRaf);
  qcRuntime.timerRaf = 0;
  if (qcRuntime.resolveTimer) {
    clearInterval(qcRuntime.resolveTimer);
    qcRuntime.resolveTimer = 0;
  }
}

async function qcSubmitAnswer(choiceIndex) {
  const room = qcRuntime.lastRoom;
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!room || !api || !db || !uid || !code) return;
  if (!room.currentRound) return;
  const n = room.currentRound.n || 1;

  const isResolved = room.result && room.result.n === n;
  if (isResolved) return;

  const dur = typeof room.currentRound.durationMs === 'number' ? room.currentRound.durationMs : 15000;
  const roundEndsAt = (room.currentRound.startedAt || qcServerNowMs()) + dur;
  if (qcServerNowMs() >= roundEndsAt) return;

  const bank = qcGetQuestionBank();
  const q = bank[room.currentRound.qIndex] || bank[0];
  if (!q) return;
  const correctIndex = (q.choices || []).findIndex((c) => c && c.ok);
  const correct = choiceIndex === correctIndex;

  // Optimistic UI: reflect selection immediately (don't wait for network).
  qcSetSelectedChoiceUI(choiceIndex);

  const elapsedMs = Math.max(0, qcServerNowMs() - (room.currentRound.startedAt || qcServerNowMs()));
  const payload = {
    choiceIndex,
    correct,
    elapsedMs,
    at: qcServerNowMs(),
  };

  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/answers/${n}/${uid}`] = payload;
  await api.update(api.ref(db), updates);

  qcRuntime.answeredRound = n;
  qcSetSelectedChoiceUI(choiceIndex);
  if (qcResult) qcResult.textContent = '';
}

function qcApplyChoiceOutcome(room, uid) {
  if (!qcChoices || !room || !room.currentRound) return;
  const n = room.currentRound.n || 1;
  const ans = room.answers && room.answers[n] ? room.answers[n][uid] : null;
  qcChoices.querySelectorAll('button.qcChoice').forEach((btn) => {
    btn.classList.remove('isCorrect', 'isWrong');
  });
  if (!ans) return;
  const idx = ans.choiceIndex;
  const btn = qcChoices.querySelector(`button.qcChoice[data-choice-index="${idx}"]`);
  if (!btn) return;
  btn.classList.add(ans.correct ? 'isCorrect' : 'isWrong');
}

function qcPlayAttack(fromSide) {
  if (!qcArena) return;
  const orb = document.createElement('img');
  orb.className = 'qcAttack' + (fromSide === 'right' ? ' qcAttack--right' : '');
  orb.src = 'assets/fireball_high_speed_side_small.gif';
  orb.alt = '';
  orb.setAttribute('aria-hidden', 'true');
  orb.draggable = false;
  qcArena.appendChild(orb);
  const travelMs = 920;
  const impactMs = 760;
  const cleanupMs = 1320;
  orb.style.animation = `${fromSide === 'right' ? 'qcShootLeft' : 'qcShootRight'} ${travelMs}ms linear forwards`;

  const targetSide = fromSide === 'right' ? 'left' : 'right';
  setTimeout(() => qcTriggerCastleHit(targetSide), impactMs);

  setTimeout(() => {
    if (orb.parentNode) orb.parentNode.removeChild(orb);
  }, cleanupMs);
}

function qcTriggerCastleHit(side) {
  if (!qcArena) return;
  const cls = side === 'right' ? 'qcArena--hit-right' : 'qcArena--hit-left';
  qcArena.classList.remove('qcArena--hit-left', 'qcArena--hit-right');
  void qcArena.offsetWidth;
  qcArena.classList.add(cls);
  setTimeout(() => {
    if (!qcArena) return;
    qcArena.classList.remove(cls);
  }, 260);
}

function qcGetViewMapping(room, uid) {
  const uids = Object.keys(room && room.players ? room.players : {});
  const creatorUid = room.creatorUid;
  const joinerUid = uids.find((x) => x !== creatorUid) || null;
  const leftUid = creatorUid;
  const rightUid = joinerUid;
  const flip = uid && rightUid && uid === rightUid;
  return { leftUid, rightUid, flip };
}

async function qcCreatorResolveRoundIfNeeded(room) {
  const api = qcRuntime.fb.api && qcRuntime.fb.api.dbMod;
  const db = qcRuntime.fb.db;
  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!api || !db || !uid || !code) return;
  if (uid !== room.creatorUid) return;
  if (!room.currentRound || room.phase !== 'battle') return;

  const n = room.currentRound.n || 1;
  if (room.result && room.result.n === n) return;

  const dur = typeof room.currentRound.durationMs === 'number' ? room.currentRound.durationMs : 15000;
  const now = qcServerNowMs();
  const expired = now >= (room.currentRound.startedAt + dur);

  const answers = (room.answers && room.answers[n]) ? room.answers[n] : null;
  const uids = Object.keys(room.players || {});
  if (uids.length < 2) return;
  if (!expired) return;
  if (qcRuntime.resolveLockUntil > now) return;
  qcRuntime.resolveLockUntil = now + 1600;

  const creatorUid = room.creatorUid;
  const joinerUid = uids.find((x) => x !== creatorUid) || uids[1];
  const leftUid = creatorUid;
  const rightUid = joinerUid;

  const leftA = answers ? answers[leftUid] : null;
  const rightA = answers ? answers[rightUid] : null;

  let winnerUid = null;
  let reason = 'draw';
  let damage = 0;
  let fromSide = null;
  let leftScore = room.battle && typeof room.battle.leftScore === 'number' ? room.battle.leftScore : 0;
  let rightScore = room.battle && typeof room.battle.rightScore === 'number' ? room.battle.rightScore : 0;

  const leftCorrect = !!(leftA && leftA.correct);
  const rightCorrect = !!(rightA && rightA.correct);
  const sameAnswer = !!(leftA && rightA && leftA.choiceIndex === rightA.choiceIndex);

  if (sameAnswer) {
    leftScore += 1;
    rightScore += 1;
    winnerUid = null;
    reason = 'same-answer';
    damage = 0;
  } else if (leftCorrect && !rightCorrect) {
    leftScore += 1;
    winnerUid = leftUid;
    reason = 'correctness';
    damage = 25;
    fromSide = 'left';
  } else if (rightCorrect && !leftCorrect) {
    rightScore += 1;
    winnerUid = rightUid;
    reason = 'correctness';
    damage = 25;
    fromSide = 'right';
  } else {
    winnerUid = null;
    reason = expired ? 'timeout' : 'both-wrong';
    damage = 0;
  }

  let leftHp = room.battle && typeof room.battle.leftHp === 'number' ? room.battle.leftHp : 100;
  let rightHp = room.battle && typeof room.battle.rightHp === 'number' ? room.battle.rightHp : 100;
  if (winnerUid === leftUid) rightHp = Math.max(0, rightHp - damage);
  if (winnerUid === rightUid) leftHp = Math.max(0, leftHp - damage);

  const attackId = `${n}-${Math.floor(Math.random() * 1e9)}`;
  const updates = {};
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftHp`] = leftHp;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightHp`] = rightHp;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/leftScore`] = leftScore;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/battle/rightScore`] = rightScore;
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/result`] = {
    n,
    winnerUid,
    reason,
    damage,
    sameAnswer,
    pointsLeft: leftScore,
    pointsRight: rightScore,
    at: qcServerNowMs(),
  };
  updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/attack`] = fromSide ? {
    id: attackId,
    fromSide,
    at: qcServerNowMs(),
  } : null;

  if (n >= QC_TOTAL_QUESTIONS) {
    let finalWinner = null;
    if (leftScore > rightScore) finalWinner = leftUid;
    if (rightScore > leftScore) finalWinner = rightUid;
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/phase`] = 'finished';
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/winnerUid`] = finalWinner;
    updates[`${QUIZ_CLASH_ROOMS_PATH}/${code}/finishedAt`] = qcServerNowMs();
  }

  await api.update(api.ref(db), updates);

  // Schedule next round if still battling.
  if (n < QC_TOTAL_QUESTIONS && qcRuntime.nextRoundScheduledFor !== n) {
    qcRuntime.nextRoundScheduledFor = n;
    const hasAttackScene = !!fromSide;
    const nextRoundDelayMs = hasAttackScene ? 1900 : 1100;
    const nextRoundLeadMs = hasAttackScene ? 1400 : 900;
    setTimeout(async () => {
      const latest = qcRuntime.lastRoom;
      if (!latest || latest.phase !== 'battle') return;
      if (!latest.currentRound || (latest.currentRound.n || 1) !== n) return;
      if (!(latest.result && latest.result.n === n)) return;

      const nextN = n + 1;
      const qIndex = qcPickQuestionIndex(latest.difficulty || 'Easy', code, nextN);
      const startAt = qcServerNowMs() + nextRoundLeadMs;
      const next = {
        n: nextN,
        qIndex,
        startedAt: startAt,
        durationMs: 15000,
        status: 'active',
      };
      const u = {};
      u[`${QUIZ_CLASH_ROOMS_PATH}/${code}/currentRound`] = next;
      u[`${QUIZ_CLASH_ROOMS_PATH}/${code}/result`] = null;
      await api.update(api.ref(db), u);
    }, nextRoundDelayMs);
  }
}

function qcRenderRoom(room) {
  qcUpdateNetBadge();

  const uid = qcRuntime.fb.uid;
  const code = qcRuntime.roomCode;
  if (!uid || !code) return;

  const uids = Object.keys(room.players || {});
  const { leftUid, rightUid, flip } = qcGetViewMapping(room, uid);
  const displayLeftUid = flip ? rightUid : leftUid;
  const displayRightUid = flip ? leftUid : rightUid;

  if (qcRoomCode) qcRoomCode.textContent = code;

  const leftName = (displayLeftUid && room.players && room.players[displayLeftUid] && room.players[displayLeftUid].name) ? room.players[displayLeftUid].name : 'Player';
  const rightName = (displayRightUid && room.players && room.players[displayRightUid] && room.players[displayRightUid].name) ? room.players[displayRightUid].name : 'Opponent';
  const leftScoreRaw = room.battle && typeof room.battle.leftScore === 'number' ? room.battle.leftScore : 0;
  const rightScoreRaw = room.battle && typeof room.battle.rightScore === 'number' ? room.battle.rightScore : 0;
  const viewLeftScore = flip ? rightScoreRaw : leftScoreRaw;
  const viewRightScore = flip ? leftScoreRaw : rightScoreRaw;
  const leftDisplayName = `${leftName}${displayLeftUid === uid ? ' (You)' : ''}`;
  const rightDisplayName = `${rightName}${displayRightUid === uid ? ' (You)' : ''}`;
  if (qcLeftName) qcLeftName.textContent = `${leftDisplayName} - ${viewLeftScore} pt(s)`;
  if (qcRightName) qcRightName.textContent = `${rightDisplayName} - ${viewRightScore} pt(s)`;

  const leftHp = room.battle && typeof room.battle.leftHp === 'number' ? room.battle.leftHp : 100;
  const rightHp = room.battle && typeof room.battle.rightHp === 'number' ? room.battle.rightHp : 100;
  const viewLeftHp = flip ? rightHp : leftHp;
  const viewRightHp = flip ? leftHp : rightHp;
  qcSetHpFill(qcLeftHp, viewLeftHp);
  qcSetHpFill(qcRightHp, viewRightHp);

  // LOBBY
  if (room.phase === 'lobby') {
    qcRenderBattleOutcomeLabels({ leftText: '', rightText: '' });
    qcShowSection('lobby');
    const presentCount = qcCountPresent(room);
    if (presentCount < 2) {
      qcSetLobbyStatus('Waiting for opponent…');
    } else {
      qcSetLobbyStatus('Opponent connected. Choose difficulty.');
    }

    const myName = room.players && room.players[uid] ? room.players[uid].name : '';
    const nameOk = qcIsNameValid(myName);
    if (qcNameInput && (!qcNameInput.value || qcNameInput.value !== myName)) {
      qcNameInput.value = myName || qcGetLocalName() || '';
    }
    if (qcNameHint) qcNameHint.textContent = nameOk ? 'Name set.' : 'Set a name to continue.';

    const difficulty = room.difficulty || '';
    if (qcCategorySelect) qcCategorySelect.value = difficulty || '';
    const isCreator = uid === room.creatorUid;

    // Staging (ready-up): always show in lobby so players know it exists,
    // but keep it disabled until opponent is connected + category is locked.
    const myReady = !!(room.ready && room.ready[uid]);
    const bothReady = qcAreBothReady(room);
    const canStage = presentCount >= 2 && !!difficulty && nameOk;
    if (qcStage) qcStage.style.display = (nameOk && !!difficulty) ? '' : 'none';
    qcUpdateStepContent(nameOk, !!difficulty);
    if (qcReadyBtn) {
      qcReadyBtn.disabled = !canStage;
      qcReadyBtn.textContent = myReady ? 'Unready' : 'Ready';
    }
    if (qcReadyStatus) {
      if (!nameOk) qcReadyStatus.textContent = 'Set your name to continue.';
      else if (!difficulty) qcReadyStatus.textContent = 'Select a difficulty first.';
      else if (presentCount < 2) qcReadyStatus.textContent = 'Waiting for opponent…';
      else if (!myReady) qcReadyStatus.textContent = 'Press Ready when you are prepared.';
      else if (!bothReady) qcReadyStatus.textContent = 'Ready! Waiting for opponent…';
      else qcReadyStatus.textContent = 'Both ready! Starting…';
    }
    if (qcCountdown) qcCountdown.textContent = bothReady ? '…' : '—';
    if (qcCategorySelect) qcCategorySelect.disabled = !nameOk || !isCreator;

    if (!qcRuntime.onboardingStep) qcRuntime.onboardingStep = 1;
    qcUpdateStepper(nameOk, !!difficulty, myReady);
    qcUpdateStepContent(nameOk, !!difficulty);

    if (presentCount >= 2 && !difficulty) {
      qcSetLobbyStatus(isCreator ? 'Select a difficulty to continue.' : 'Waiting for host to select difficulty…');
    }

    if (difficulty) {
      qcSetLobbyStatus(`Difficulty locked: ${difficulty}`);
      // Only creator transitions to battle.
      qcStartBattleIfReady(room);
    }

    return;
  }

  // BATTLE / FINISH
  qcShowSection('battle');
  qcStartTimerLoop();

  const round = room.currentRound;
  if (round) {
    const n = round.n || 1;
    if (qcRound) qcRound.textContent = `Question ${n}/${QC_TOTAL_QUESTIONS}`;
    if (qcRuntime.lastRenderedRound !== n) {
      qcRuntime.lastRenderedRound = n;
      qcRuntime.answeredRound = -1;
      qcRuntime.closedRound = -1;
      if (qcRuntime.resultTimer) {
        clearTimeout(qcRuntime.resultTimer);
        qcRuntime.resultTimer = 0;
      }
      qcHideCutscene();
      if (qcResult) qcResult.textContent = '';
      qcRenderQuestion(room);
      qcRuntime.modalRound = n;
    }
    qcUpdateTimer(room);

    const now = qcServerNowMs();
    if (round.startedAt && now < round.startedAt && qcResult) {
      const pre = Math.max(0, round.startedAt - now);
      qcResult.textContent = `Match starting in ${(pre / 1000).toFixed(1)}s…`;
    }
  }

  if (room.result && qcResult) {
    if (room.result.reason === 'same-answer') {
      qcResult.textContent = 'Same answer! +1 point each.';
    } else {
      qcResult.textContent = '';
    }
  }

  if (room.result && round && room.result.n === (round.n || 1) && qcRuntime.closedRound !== round.n) {
    qcApplyChoiceOutcome(room, uid);
    qcRuntime.closedRound = round.n;
    qcRuntime.modalRound = -1;

    if (qcResult) {
      if (room.result.reason === 'both-wrong' || room.result.reason === 'timeout') {
        qcResult.textContent = 'Both wrong. Next question…';
      } else if (room.result.reason === 'same-answer') {
        qcResult.textContent = 'Same answer! +1 point each.';
      } else {
        qcResult.textContent = '';
      }
    }

    if (qcRuntime.resultTimer) {
      clearTimeout(qcRuntime.resultTimer);
      qcRuntime.resultTimer = 0;
    }
    qcRuntime.resultTimer = setTimeout(() => {
      qcCloseQuestionModal();
      qcRuntime.resultTimer = 0;
    }, 420);
  }

  if (room.attack && room.attack.id && room.attack.id !== qcRuntime.lastAttackId) {
    qcRuntime.lastAttackId = room.attack.id;
    if (room.attack.fromSide) {
      const side = flip
        ? (room.attack.fromSide === 'left' ? 'right' : 'left')
        : room.attack.fromSide;
      qcPlayAttackAfterQuestionHidden(side);
    }
  }

  if (room.phase !== 'finished') {
    qcRenderBattleOutcomeLabels({ leftText: '', rightText: '' });
  }

  if (room.phase === 'finished') {
    qcStopTimerLoop();
    const winnerUid = room.winnerUid;

    if (winnerUid) {
      const leftWinner = displayLeftUid === winnerUid;
      qcRenderBattleOutcomeLabels({
        leftText: leftWinner ? 'Win' : 'Lose',
        rightText: leftWinner ? 'Lose' : 'Win',
        leftWin: leftWinner,
        rightWin: !leftWinner,
      });
      if (qcResult) qcResult.textContent = winnerUid === uid ? 'Victory! 🎉' : 'Defeat…';
    } else {
      qcRenderBattleOutcomeLabels({ leftText: 'Draw', rightText: 'Draw', leftWin: false, rightWin: false });
      if (qcResult) qcResult.textContent = 'Draw match.';
    }

    const finishedKey = String(room.finishedAt || `round-${(room.currentRound && room.currentRound.n) || 0}`);
    if (qcRuntime.finishedShownFor !== finishedKey) {
      qcRuntime.finishedShownFor = finishedKey;
      setTimeout(() => {
        if (!qcRuntime.lastRoom || qcRuntime.lastRoom.phase !== 'finished') return;
        qcOpenFinalResultModal(qcRuntime.lastRoom, uid, { leftUid: displayLeftUid, rightUid: displayRightUid });
      }, 700);
    }

    qcClearChoices();
    qcCloseQuestionModal();
    return;
  }

  qcCreatorResolveRoundIfNeeded(room);
}

function initQuizClash() {
  qcUpdateNetBadge();
  qcPopulateDifficultySelect();
  // Firebase setup UI removed.

  const storedName = qcGetLocalName();
  if (qcNameInput && storedName) qcNameInput.value = storedName;

  quizClashBtn?.addEventListener('click', async () => {
    await tryLockLandscape();
    qcUpdateNetBadge();
    qcShowSection('setup');
    qcSetLobbyStatus('Create or join a room to start.');
    setScreen('quizClash');
  });

  qcBackBtn?.addEventListener('click', async () => {
    await qcLeaveRoom();
    setScreen('welcome');
  });

  qcCreateBtn?.addEventListener('click', qcCreateRoom);
  qcJoinBtn?.addEventListener('click', () => qcJoinRoom(qcRoomCodeInput ? qcRoomCodeInput.value : ''));

  qcCopyCodeBtn?.addEventListener('click', async () => {
    const code = qcRuntime.roomCode || (qcRoomCode ? qcRoomCode.textContent : '');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      qcSetLobbyStatus('Room code copied.');
    } catch {
      prompt('Copy room code:', code);
    }
  });

  qcCategorySelect?.addEventListener('change', () => {
    const diff = qcCategorySelect.value;
    const room = qcRuntime.lastRoom;
    const uid = qcRuntime.fb.uid;
    if (!room || !uid || uid !== room.creatorUid) return;
    qcUpdateRoomDifficulty(diff);
  });

  qcPrevStepBtn?.addEventListener('click', () => {
    const room = qcRuntime.lastRoom;
    const uid = qcRuntime.fb.uid;
    const nameOk = room && uid && room.players && room.players[uid] ? qcIsNameValid(room.players[uid].name) : false;
    const diffOk = room ? !!room.difficulty : false;
    qcSetOnboardingStep((qcRuntime.onboardingStep || 1) - 1, nameOk, diffOk);
  });

  qcNextStepBtn?.addEventListener('click', () => {
    const room = qcRuntime.lastRoom;
    const uid = qcRuntime.fb.uid;
    const nameOk = room && uid && room.players && room.players[uid] ? qcIsNameValid(room.players[uid].name) : false;
    const diffOk = room ? !!room.difficulty : false;
    qcSetOnboardingStep((qcRuntime.onboardingStep || 1) + 1, nameOk, diffOk);
  });

  qcNameSaveBtn?.addEventListener('click', async () => {
    if (!qcNameInput) return;
    const n = qcNormalizeName(qcNameInput.value);
    if (!qcIsNameValid(n)) {
      if (qcNameHint) qcNameHint.textContent = `Use at least ${QC_NAME_MIN_LEN} characters.`;
      return;
    }
    qcSetLocalName(n);
    await qcUpdateMyName(n);
    if (qcNameHint) qcNameHint.textContent = 'Name set.';
  });

  qcNameInput?.addEventListener('keydown', async (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    qcNameSaveBtn?.click();
  });

  qcReadyBtn?.addEventListener('click', async () => {
    const room = qcRuntime.lastRoom;
    const uid = qcRuntime.fb.uid;
    if (!room || !uid) return;
    const currently = !!(room.ready && room.ready[uid]);
    await qcSetReady(!currently);
  });

}

const TOTAL_LEVELS = 10;
const MAX_WAVES_PER_LEVEL = 3;
const gameState = {
  unlockedLevel: 1, // Player can play up to this level
  completedLevels: {}, // { levelNum: stars }
  currentLevel: 1,
  currentWave: 1,
  levelStats: { level: 1, deaths: 0, castleDamage: 0 },
  enemies: [],
  enemyIdCounter: 0,
  projectiles: [],
  projectileIdCounter: 0,
  isAttacking: false,
  attackQueue: 0,
  missionFailed: false,
};

const PROGRESS_STORAGE_KEY = 'blast.progress.v1';
const PROGRESS_DB_NAME = 'blast_progress';
const progressStorage = {
  type: 'local',
  db: null,
  ready: false,
  async init() {
    if (this.ready) return;
    const cap = window.Capacitor;
    const sqlite = cap && cap.Plugins ? cap.Plugins.CapacitorSQLite : null;
    const isNative = !!(cap && (cap.isNativePlatform ? cap.isNativePlatform() : (cap.getPlatform && cap.getPlatform() !== 'web')));

    if (sqlite && isNative) {
      try {
        const db = await sqlite.createConnection({
          database: PROGRESS_DB_NAME,
          version: 1,
          encrypted: false,
          mode: 'no-encryption',
        });
        await db.open();
        await db.execute('CREATE TABLE IF NOT EXISTS progress (key TEXT PRIMARY KEY NOT NULL, value TEXT);');
        this.type = 'sqlite';
        this.db = db;
        this.ready = true;
        return;
      } catch (err) {
        console.warn('SQLite init failed, falling back to localStorage.', err);
      }
    }

    this.type = 'local';
    this.db = null;
    this.ready = true;
  },
  async get(key) {
    if (this.type === 'sqlite' && this.db) {
      try {
        const res = await this.db.query('SELECT value FROM progress WHERE key = ?;', [key]);
        const row = res && res.values && res.values[0] ? res.values[0] : null;
        return row ? row.value : null;
      } catch (err) {
        console.warn('SQLite read failed, falling back to localStorage.', err);
      }
    }
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  async set(key, value) {
    if (this.type === 'sqlite' && this.db) {
      try {
        await this.db.run('INSERT OR REPLACE INTO progress (key, value) VALUES (?, ?);', [key, value]);
        return;
      } catch (err) {
        console.warn('SQLite write failed, falling back to localStorage.', err);
      }
    }
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  },
};

const playerState = {
  maxHp: 120,
  hp: 120,
  lives: 3,
  deadUntil: 0,
  isDead: false,
};

const castleState = {
  maxHp: 420,
  hp: 420,
  destroyed: false,
  lastHitAt: 0,
};

const waveState = {
  active: false,
  wave: 1,
  toSpawn: 0,
  spawned: 0,
  cleared: 0,
  killed: 0,
  leaked: 0,
  spawnTimer: 0,
  spawnEveryMs: 900,
  maxAlive: 7,
};

const playerPowerups = {
  piercingUntil: 0,
  doubleUntil: 0,
  critUntil: 0,
  slowUntil: 0,
};

const POWERUP_DURATION = 15000; // 15 seconds

const powerupSpawnState = {
  spawnTimer: 0,
  active: null, // { id, element, x, y, expiresAt }
  idCounter: 0,
};

let isModalOpen = false;

function nowMs() {
  return performance.now();
}

function resetLevelStats(levelNum) {
  gameState.levelStats = { level: levelNum, deaths: 0, castleDamage: 0 };
}

function recordPlayerDeath() {
  if (!gameState.levelStats) return;
  gameState.levelStats.deaths += 1;
}

function recordCastleDamage(amount) {
  if (!gameState.levelStats) return;
  const dealt = Math.max(1, Math.round(amount));
  gameState.levelStats.castleDamage += dealt;
}

function computeStarsForLevel() {
  const deaths = gameState.levelStats ? gameState.levelStats.deaths : 0;
  const castleDamage = gameState.levelStats ? gameState.levelStats.castleDamage : 0;
  const maxHp = castleState.maxHp || 1;
  const damagePct = Math.max(0, Math.min(1, castleDamage / maxHp));

  if (deaths === 0 && damagePct <= 0.10) return 3;
  if (deaths <= 1 && damagePct <= 0.35) return 2;
  return 1;
}

function renderStarsRow(earned, total = 3) {
  const count = Math.max(0, Math.min(total, Math.round(earned || 0)));
  const stars = Array.from({ length: total }, (_, i) =>
    `<span class="completionStar${i < count ? '' : ' completionStar--empty'}">★</span>`
  ).join('');
  return `<div class="completionStars" aria-label="Stars earned: ${count} out of ${total}">${stars}</div>`;
}

async function loadProgress() {
  await progressStorage.init();
  const raw = await progressStorage.get(PROGRESS_STORAGE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      if (typeof parsed.unlockedLevel === 'number') {
        gameState.unlockedLevel = Math.max(1, Math.min(TOTAL_LEVELS, Math.round(parsed.unlockedLevel)));
      }
      if (parsed.completedLevels && typeof parsed.completedLevels === 'object') {
        gameState.completedLevels = { ...parsed.completedLevels };
      }
    }
  } catch {
    // ignore
  }
}

async function saveProgress() {
  await progressStorage.init();
  const payload = {
    unlockedLevel: gameState.unlockedLevel,
    completedLevels: gameState.completedLevels,
  };
  await progressStorage.set(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
}

function isPlayerAlive() {
  return !gameState.missionFailed && !playerState.isDead && playerState.hp > 0;
}

function isPlayerTargetable() {
  // Player can be alive, but temporarily untargetable while resurrecting.
  if (!isPlayerAlive()) return false;
  if (playerState.deadUntil && nowMs() < playerState.deadUntil) return false;
  return true;
}

function updateLivesHud() {
  const hearts = document.querySelectorAll('.heart[data-heart]');
  for (const el of hearts) {
    const idx = parseInt(el.getAttribute('data-heart') || '0', 10);
    const lost = idx > (playerState.lives || 0);
    el.classList.toggle('isLost', lost);
  }
  if (livesLabel) {
    livesLabel.textContent = `Lives`;
  }
}

function setHpBar(fillEl, pct) {
  if (!fillEl) return;
  const clamped = Math.max(0, Math.min(1, pct));
  fillEl.style.width = `${clamped * 100}%`;
  const bar = fillEl.parentElement;
  if (bar && bar.getAttribute) {
    bar.setAttribute('aria-valuenow', String(Math.round(clamped * 100)));
  }
}

function updateHpHud() {
  setHpBar(playerHpFill, playerState.maxHp ? (playerState.hp / playerState.maxHp) : 0);
  setHpBar(castleHpFill, castleState.maxHp ? (castleState.hp / castleState.maxHp) : 0);
}

function getLevelScaledPlayerMaxHp(level) {
  // Slight scaling so later levels don't feel unfair.
  return Math.round(120 + Math.max(0, level - 1) * 8);
}

function getLevelScaledCastleMaxHp(level) {
  return Math.round(420 + Math.max(0, level - 1) * 60);
}

function getEnemyAttackDamage(golemType, level) {
  const base = golemType === 1 ? 10 : (golemType === 2 ? 16 : 22);
  const scaled = base + Math.max(0, level - 1) * 2;
  return Math.round(scaled);
}

function getEnemyAttackCooldownMs(golemType) {
  return golemType === 1 ? 950 : (golemType === 2 ? 1050 : 1150);
}

function setEnemyFacing(enemy, dir) {
  if (!enemy || !enemy.element) return;
  const sign = dir < 0 ? -1 : 1;
  if (enemy.facing === sign) return;
  enemy.facing = sign;
  enemy.element.style.transform = `translateX(-50%) scaleX(${sign})`;
}

function getEnemyMeleeReachPx(enemyRect, targetRect) {
  const uiScale = cachedUiScale;
  const enemySize = Math.min(enemyRect.width, enemyRect.height);
  const targetSize = Math.min(targetRect.width, targetRect.height);
  return Math.max(18 * uiScale, (enemySize + targetSize) * 0.22);
}

function isEnemyInAttackRange(enemy, targetType, targetX, targetY, _cachedElfRect, _cachedCastleRect) {
  const dx = targetX - enemy.x;
  const dy = targetY - enemy.y;
  const dist = Math.max(0.001, Math.hypot(dx, dy));
  const attackRange = targetType === 'player' ? 3.0 : 2.6;
  let inRange = dist <= attackRange;

  if (enemy.element) {
    const enemyRect = enemy.element.getBoundingClientRect();
    if (targetType === 'player' && elfCharacter) {
      const elfRect = _cachedElfRect || elfCharacter.getBoundingClientRect();
      const dxPx = (enemyRect.left + enemyRect.width / 2) - (elfRect.left + elfRect.width / 2);
      const dyPx = (enemyRect.top + enemyRect.height / 2) - (elfRect.top + elfRect.height / 2);
      const distPx = Math.hypot(dxPx, dyPx);
      const reachPx = getEnemyMeleeReachPx(enemyRect, elfRect);
      inRange = distPx <= reachPx;
    } else if (targetType === 'castle' && castleEl) {
      const canvasEl = enemy.element ? enemy.element.parentElement : null;
      const canvasRect = canvasEl ? canvasEl.getBoundingClientRect() : null;
      if (canvasRect && canvasRect.width) {
        const uiScale = cachedUiScale;
        const attackLinePx = canvasRect.left + (GAME_BOUNDS.xMin / 100) * canvasRect.width;
        const reachPx = Math.max(8 * uiScale, enemyRect.width * 0.18);
        inRange = enemyRect.left <= (attackLinePx + reachPx);
      } else {
        const castleRect = _cachedCastleRect || castleEl.getBoundingClientRect();
        const uiScale = cachedUiScale;
        const padPx = 4 * uiScale;
        inRange = enemyRect.left <= (castleRect.right + padPx);
      }
    }
  }

  return inRange;
}

function getCastleCommitX() {
  // If an enemy is left of this X, it is considered "near the castle" and will not retarget the player.
  // Derived from the visible castle edge.
  const x = GAME_BOUNDS.xMin + 8;
  return x > GAME_BOUNDS.xMax ? GAME_BOUNDS.xMax : x;
}

function getCastleAttackX() {
  // Rough castle contact line.
  // Keep as the playable boundary so enemies never overlap the castle.
  return GAME_BOUNDS.xMin;
}

function triggerCastleHitFx() {
  if (!castleEl) return;
  // Restart animation
  castleEl.classList.remove('castle--hit');
  // Force reflow
  void castleEl.offsetWidth;
  castleEl.classList.add('castle--hit');
  setTimeout(() => castleEl.classList.remove('castle--hit'), 260);
}

function failMission(reason = 'The castle has fallen.') {
  if (gameState.missionFailed) return;
  gameState.missionFailed = true;
  waveState.active = false;
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }
  stopPowerupSpawns();

  openModal({
    type: 'question',
    title: 'Mission Failed',
    bodyHtml: `<div style="font-family: Arial, Helvetica, sans-serif; opacity:0.95">${reason}</div>`,
    actions: [
      {
        label: 'Retry',
        onClick: () => {
          closeModal();
          startGameplay(gameState.currentLevel || 1);
        },
      },
      {
        label: 'Level Select',
        secondary: true,
        onClick: () => {
          closeModal();
          setScreen('levelSelect');
          generateLevelMap();
        },
      },
    ],
  });
}

function damageCastle(amount) {
  if (castleState.destroyed || gameState.missionFailed) return;
  const dealt = Math.max(1, Math.round(amount));
  recordCastleDamage(dealt);
  castleState.hp = Math.max(0, castleState.hp - dealt);
  updateHpHud();
  triggerCastleHitFx();

  if (castleState.hp <= 0) {
    castleState.destroyed = true;
    if (castleEl) {
      castleEl.src = 'assets/castle-destroyed.png';
    }
    failMission('The castle was destroyed.');
  }
}

function killPlayer() {
  if (gameState.missionFailed) return;
  if (playerState.isDead) return;
  playerState.hp = 0;
  playerState.isDead = true;
  playerState.lives = Math.max(0, (playerState.lives || 0) - 1);
  recordPlayerDeath();
  updateLivesHud();
  updateHpHud();

  if (elfCharacter) {
    elfCharacter.classList.add('isDead');
  }

  if (playerState.lives <= 0) {
    failMission('You ran out of lives.');
    return;
  }

  // When the player is killed, enemies should continue toward the castle next.
  // We mark them as castle-targeted, but only hard-lock once they are near/attacking the castle.
  for (const e of gameState.enemies) {
    if (!e || e.dead) continue;
    e.target = 'castle';
  }

  // Temporary death: enemies will switch to castle while dead.
  playerState.deadUntil = nowMs() + 1600;

  setTimeout(() => {
    if (gameState.missionFailed) return;
    // Resurrect
    playerState.hp = playerState.maxHp;
    playerState.deadUntil = 0;
    playerState.isDead = false;
    if (elfCharacter) {
      elfCharacter.classList.remove('isDead');
      elfCharacter.style.left = '45%';
      elfCharacter.style.bottom = '10%';
    }
    elfPosition.x = 45;
    elfPosition.y = 10;
    updateElfPosition();
    updateHpHud();
  }, 1650);
}

function damagePlayer(amount) {
  if (!isPlayerAlive()) return;
  const dealt = Math.max(1, Math.round(amount));
  playerState.hp = Math.max(0, playerState.hp - dealt);
  updateHpHud();
  if (playerState.hp <= 0) {
    killPlayer();
  }
}

function isGameplayActive() {
  return !!SCREENS.gameplay?.classList.contains('screen--active');
}

function isPowerupActive(key) {
  const t = nowMs();
  if (key === 'piercing') return t < playerPowerups.piercingUntil;
  if (key === 'double') return t < playerPowerups.doubleUntil;
  if (key === 'crit') return t < playerPowerups.critUntil;
  if (key === 'slow') return t < playerPowerups.slowUntil;
  return false;
}

function applyPowerup(key, durationMs = 20000) {
  const until = nowMs() + durationMs;
  if (key === 'piercing') playerPowerups.piercingUntil = until;
  if (key === 'double') playerPowerups.doubleUntil = until;
  if (key === 'crit') playerPowerups.critUntil = until;
  if (key === 'slow') playerPowerups.slowUntil = until;
  
  // Show powerup indicator
  updatePowerupIndicators();
}

function updatePowerupIndicators() {
  const t = nowMs();
  const indicators = {
    piercing: document.getElementById('powerupPiercing'),
    double: document.getElementById('powerupDouble'),
    crit: document.getElementById('powerupCrit'),
    slow: document.getElementById('powerupSlow'),
  };
  
  const powerups = [
    { key: 'piercing', until: playerPowerups.piercingUntil },
    { key: 'double', until: playerPowerups.doubleUntil },
    { key: 'crit', until: playerPowerups.critUntil },
    { key: 'slow', until: playerPowerups.slowUntil },
  ];
  
  powerups.forEach(({ key, until }) => {
    const indicator = indicators[key];
    if (!indicator) return;
    
    const isActive = t < until;
    const remaining = Math.max(0, until - t);
    const progressCircle = indicator.querySelector('.powerupTimerProgress');
    
    if (isActive) {
      indicator.style.display = 'block';
      
      // Update circular progress (stroke-dashoffset)
      // Full circle circumference for r=22: 2πr ≈ 138.23
      const progress = remaining / POWERUP_DURATION;
      const offset = 138.23 * (1 - progress);
      
      if (progressCircle) {
        progressCircle.style.strokeDashoffset = offset.toFixed(2);
      }
    } else {
      indicator.style.display = 'none';
    }
  });
  
  // Continue updating if any powerup is active
  if (powerups.some(p => t < p.until) && isGameplayActive()) {
    requestAnimationFrame(updatePowerupIndicators);
  }
}

function getEnemySpeedMultiplier() {
  return isPowerupActive('slow') ? 0.5 : 1;
}

function resetPowerups() {
  playerPowerups.piercingUntil = 0;
  playerPowerups.doubleUntil = 0;
  playerPowerups.critUntil = 0;
  playerPowerups.slowUntil = 0;
  
  // Hide all indicators
  const indicators = ['powerupPiercing', 'powerupDouble', 'powerupCrit', 'powerupSlow'];
  indicators.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}

function openModal({ type, title, bodyHtml, actions }) {
  if (!modalOverlay || !modalTitle || !modalBody || !modalActions) return;
  isModalOpen = true;
  if (type) {
    modalOverlay.dataset.modalType = type;
  } else {
    delete modalOverlay.dataset.modalType;
  }
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalActions.innerHTML = '';

  for (const a of actions || []) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `modalBtn${a.secondary ? ' modalBtn--secondary' : ''}`;
    btn.textContent = a.label;
    btn.addEventListener('click', () => a.onClick?.());
    modalActions.appendChild(btn);
  }

  modalOverlay.classList.add('isOpen');
  modalOverlay.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!modalOverlay) return;
  isModalOpen = false;
  modalOverlay.classList.remove('isOpen');
  modalOverlay.setAttribute('aria-hidden', 'true');
  delete modalOverlay.dataset.modalType;
  if (modalBody) modalBody.innerHTML = '';
  if (modalActions) modalActions.innerHTML = '';
}

function normalizeDifficultyLabel(label) {
  const raw = String(label || 'Easy').trim().toLowerCase();
  if (raw === 'hard' || raw === 'difficult') return 'difficult';
  if (raw === 'medium') return 'medium';
  return 'easy';
}

function getWaveDifficulty(wave) {
  if (wave <= 1) return 'Easy';
  if (wave === 2) return 'Medium';
  return 'Difficult';
}

function getRandomPhysicsQuestion(difficulty) {
  const external = window.PHYSICS_QUESTION_BANK;
  const fallback = [
    {
      prompt: 'What is the acceleration due to gravity on Earth (approximately)?',
      choices: [
        { t: '9.8 m/s²', ok: true },
        { t: '4.9 m/s²', ok: false },
        { t: '98 m/s²', ok: false },
        { t: '0.98 m/s²', ok: false },
      ],
    },
  ];

  const bank = Array.isArray(external) && external.length ? external : fallback;
  const wanted = difficulty ? normalizeDifficultyLabel(difficulty) : '';
  const filtered = wanted
    ? bank.filter((q) => normalizeDifficultyLabel(q?.difficulty) === wanted)
    : bank;
  const pool = filtered.length ? filtered : bank;
  return pool[Math.floor(Math.random() * pool.length)];
}

function openPowerupQuestion() {
  const wave = gameState.currentWave || waveState.wave || 1;
  const q = getRandomPhysicsQuestion(getWaveDifficulty(wave));
  const body = `<div style="font-weight:900; margin-bottom:10px;">${q.prompt}</div><div style="opacity:0.9; font-size: 13px;">Answer correctly to choose a powerup.</div>`;

  openModal({
    type: 'question',
    title: 'Physics Question',
    bodyHtml: body,
    actions: q.choices.map((c) => ({
      label: c.t,
      onClick: () => {
        if (c.ok) {
          openPowerupSelection();
        } else {
          openModal({
            type: 'question',
            title: 'Incorrect',
            bodyHtml: '<div>Try again next time!</div>',
            actions: [
              { label: 'Close', secondary: true, onClick: () => closeModal() },
            ],
          });
        }
      },
    })),
  });
}

function openPowerupSelection() {
  openModal({
    type: 'powerup',
    title: 'Choose a Powerup',
    bodyHtml:
      '<div>Pick one powerup. (Temporary)</div><div style="opacity:0.85; font-size:13px; margin-top:6px;">Piercing hits multiple enemies • Double shoots twice • Critical deals extra damage • Slow reduces enemy speed</div>',
    actions: [
      {
        label: 'Piercing Attack',
        onClick: () => {
          applyPowerup('piercing');
          closeModal();
        },
      },
      {
        label: 'Double Attack',
        onClick: () => {
          applyPowerup('double');
          closeModal();
        },
      },
      {
        label: 'Critical Attack',
        onClick: () => {
          applyPowerup('crit');
          closeModal();
        },
      },
      {
        label: 'Slow Enemies (50%)',
        onClick: () => {
          applyPowerup('slow');
          closeModal();
        },
      },
    ],
  });
}

function clearActivePowerupBox() {
  const p = powerupSpawnState.active;
  if (p?.element && p.element.parentNode) {
    p.element.parentNode.removeChild(p.element);
  }
  powerupSpawnState.active = null;
}

function spawnPowerupBox() {
  if (!powerupsContainer || !elfCharacter) return;
  if (!isGameplayActive()) return;
  if (isModalOpen) return;
  if (powerupSpawnState.active) return;

  const canvasEl = elfCharacter.parentElement;
  if (!canvasEl) return;
  const rect = canvasEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const uiScale = cachedUiScale;
  const boxSizePx = 62 * uiScale;

  // Prevent instant pickup on spawn by ensuring the box spawns far enough away
  // in pixel-space (elf sprite can be large on mobile).
  const elfRect = elfCharacter.getBoundingClientRect();
  const elfCx = elfRect.left + elfRect.width / 2;
  const elfCy = elfRect.top + elfRect.height / 2;
  const minDistPx = Math.max(120 * uiScale, (Math.max(elfRect.width, elfRect.height) * 0.45) + (boxSizePx * 0.65));

  const maxTries = 30;
  let xPct = 0;
  let yPct = 0;
  let x = 0;
  let y = 0;
  for (let i = 0; i < maxTries; i++) {
    xPct = clamp(
      GAME_BOUNDS.xMin + 6 + Math.random() * Math.max(1, (GAME_BOUNDS.xMax - GAME_BOUNDS.xMin) - 12),
      GAME_BOUNDS.xMin + 6,
      GAME_BOUNDS.xMax - 6
    );
    yPct = clamp(
      GAME_BOUNDS.yMin + 10 + Math.random() * Math.max(1, (GAME_BOUNDS.yMax - GAME_BOUNDS.yMin) - 18),
      GAME_BOUNDS.yMin + 8,
      GAME_BOUNDS.yMax - 8
    );

    x = (xPct / 100) * rect.width;
    y = rect.height - (yPct / 100) * rect.height;
    const boxCx = rect.left + x;
    const boxCy = rect.top + y;
    if (Math.hypot(boxCx - elfCx, boxCy - elfCy) >= minDistPx) break;
  }

  // Fallback: force a spawn away from the player if random tries are unlucky.
  const boxCxFinal = rect.left + x;
  const boxCyFinal = rect.top + y;
  if (Math.hypot(boxCxFinal - elfCx, boxCyFinal - elfCy) < minDistPx) {
    const pushX = elfPosition.x < (GAME_BOUNDS.xMin + GAME_BOUNDS.xMax) / 2 ? 14 : -14;
    const pushY = elfPosition.y < (GAME_BOUNDS.yMin + GAME_BOUNDS.yMax) / 2 ? 10 : -10;
    xPct = clamp(elfPosition.x + pushX, GAME_BOUNDS.xMin + 6, GAME_BOUNDS.xMax - 6);
    yPct = clamp(elfPosition.y + pushY, GAME_BOUNDS.yMin + 8, GAME_BOUNDS.yMax - 8);
    x = (xPct / 100) * rect.width;
    y = rect.height - (yPct / 100) * rect.height;
  }

  const el = document.createElement('div');
  el.className = 'powerupBox';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  powerupsContainer.appendChild(el);

  powerupSpawnState.active = {
    id: powerupSpawnState.idCounter++,
    element: el,
    x,
    y,
    spawnedAt: nowMs(),
    expiresAt: nowMs() + 9000,
  };
}

function startPowerupSpawns() {
  if (powerupSpawnState.spawnTimer) return;
  powerupSpawnState.spawnTimer = setInterval(() => {
    if (!isGameplayActive()) return;
    if (isModalOpen) return;
    if (powerupSpawnState.active) return;

    // ~35% chance every tick (tick is randomized below)
    if (Math.random() < 0.35) {
      spawnPowerupBox();
    }
  }, 5500);
}

function stopPowerupSpawns() {
  if (powerupSpawnState.spawnTimer) {
    clearInterval(powerupSpawnState.spawnTimer);
    powerupSpawnState.spawnTimer = 0;
  }
  clearActivePowerupBox();
}

function checkPowerupPickup() {
  if (!elfCharacter) return;
  if (!isGameplayActive()) return;
  const p = powerupSpawnState.active;
  if (!p?.element) return;

  if (nowMs() > p.expiresAt) {
    clearActivePowerupBox();
    return;
  }

  // Grace period to prevent opening instantly on spawn.
  if (p.spawnedAt && (nowMs() - p.spawnedAt) < 250) return;

  const er = elfCharacter.getBoundingClientRect();
  const pr = p.element.getBoundingClientRect();

  const elfCx = er.left + er.width / 2;
  const elfCy = er.top + er.height / 2;
  const boxCx = pr.left + pr.width / 2;
  const boxCy = pr.top + pr.height / 2;

  const uiScale = cachedUiScale;
  const pickupRadiusPx = (Math.min(er.width, er.height) * 0.18) + (Math.min(pr.width, pr.height) * 0.55) + (6 * uiScale);
  const hit = Math.hypot(boxCx - elfCx, boxCy - elfCy) <= pickupRadiusPx;

  if (hit) {
    clearActivePowerupBox();
    openPowerupQuestion();
  }
}

function showDamageText(enemy, amount, isCrit) {
  if (!elfCharacter) return;
  const canvasEl = elfCharacter.parentElement;
  if (!canvasEl) return;
  const containerRect = canvasEl.getBoundingClientRect();
  if (!enemy?.element) return;

  const er = enemy.element.getBoundingClientRect();
  const x = (er.left + er.width * 0.5) - containerRect.left;
  const y = (er.top + er.height * 0.15) - containerRect.top;

  const el = document.createElement('div');
  el.className = `damageText${isCrit ? ' damageText--crit' : ''}`;
  el.textContent = String(Math.max(1, Math.round(amount)));
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  canvasEl.appendChild(el);
  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 750);
}

function showHitFx(enemy) {
  if (!elfCharacter) return;
  const canvasEl = elfCharacter.parentElement;
  if (!canvasEl) return;
  if (!enemy?.element) return;

  const t = nowMs();
  if (enemy._lastHitFxAt && (t - enemy._lastHitFxAt) < 80) return;
  enemy._lastHitFxAt = t;

  const containerRect = canvasEl.getBoundingClientRect();
  const er = enemy.element.getBoundingClientRect();
  const x = (er.left + er.width * 0.5) - containerRect.left;
  const y = (er.top + er.height * 0.45) - containerRect.top;

  const img = document.createElement('img');
  img.className = 'hitFx';
  img.src = 'assets/hit.gif';
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.draggable = false;
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;

  canvasEl.appendChild(img);
  setTimeout(() => {
    if (img.parentNode) img.parentNode.removeChild(img);
  }, 520);
}

function getAliveEnemyCount() {
  return gameState.enemies.reduce((acc, e) => acc + (e && !e.dead ? 1 : 0), 0);
}

function updateWaveProgressHud() {
  if (!waveProgressHud || !waveProgressLabel || !waveProgressFill || !waveProgressBar) return;
  const total = Math.max(1, waveState.toSpawn || 1);
  const pct = Math.max(0, Math.min(1, (waveState.cleared || 0) / total));
  waveProgressFill.style.width = `${Math.round(pct * 100)}%`;
  waveProgressBar.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
  waveProgressLabel.textContent = `Wave ${waveState.wave} — ${waveState.cleared}/${total}`;
}

function completeWave() {
  waveState.active = false;
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }

  setTimeout(() => {
    if (waveState.wave >= MAX_WAVES_PER_LEVEL) {
      completeLevel();
      return;
    }
    const nextWave = waveState.wave + 1;
    gameState.currentWave = nextWave;
    showWaveAnnouncement(nextWave);
  }, 900);
}

function completeLevel() {
  // Stop wave spawns
  waveState.active = false;
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }

  // Stop powerups + clear any active box
  stopPowerupSpawns();

  // Mark progress based on deaths + castle damage
  const lvl = gameState.currentLevel;
  const earnedStars = computeStarsForLevel();
  const prevStars = gameState.completedLevels[lvl] || 0;
  gameState.completedLevels[lvl] = Math.max(prevStars, earnedStars);
  if (lvl >= gameState.unlockedLevel) {
    gameState.unlockedLevel = Math.min(TOTAL_LEVELS, lvl + 1);
  }
  saveProgress();

  openModal({
    type: 'completion',
    title: 'Level Cleared!',
    bodyHtml: `${renderStarsRow(earnedStars)}`,
    actions: [
      {
        label: 'Replay',
        secondary: true,
        onClick: () => {
          closeModal();
          startGameplay(lvl);
        },
      },
      {
        label: lvl < TOTAL_LEVELS ? 'Next Level' : 'Back to Levels',
        onClick: () => {
          closeModal();
          if (lvl < TOTAL_LEVELS) {
            startGameplay(lvl + 1);
          } else {
            setScreen('levelSelect');
            generateLevelMap();
          }
        },
      },
      {
        label: 'Level Select',
        secondary: true,
        onClick: () => {
          closeModal();
          setScreen('levelSelect');
          generateLevelMap();
        },
      },
    ],
  });
}

function getAllowedGolemTypesForWave(wave) {
  if (wave <= 1) return [1];
  if (wave === 2) return [1, 2];
  return [3, 1, 2];
}

function clampInt(n, min, max) {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function getWaveSettings(level, wave) {
  // Level 1 should be easy; difficulty ramps with level.
  const toSpawn = clampInt(5 + (level - 1) * 3 + (wave - 1) * 2, 4, 80);
  const spawnEveryMs = clampInt(980 - level * 25 - wave * 35, 420, 1400);
  const maxAlive = clampInt(4 + Math.floor(level * 0.6) + Math.floor((wave - 1) * 0.7), 4, 16);
  return {
    toSpawn,
    spawnEveryMs,
    maxAlive,
    allowedTypes: getAllowedGolemTypesForWave(wave),
  };
}

function getGolemBaseHp(golemType) {
  if (golemType === 1) return 80;
  if (golemType === 2) return 120;
  return 170;
}

function getGolemMaxHealth(golemType, level) {
  const base = getGolemBaseHp(golemType);
  const scale = 1 + Math.max(0, level - 1) * 0.12;
  return Math.round(base * scale);
}

function markEnemyCleared(enemy, outcome) {
  if (!enemy || enemy._waveCounted) return;
  enemy._waveCounted = true;
  waveState.cleared += 1;
  if (outcome === 'killed') waveState.killed += 1;
  if (outcome === 'leaked') waveState.leaked += 1;
  updateWaveProgressHud();

  if (
    waveState.active &&
    waveState.spawned >= waveState.toSpawn &&
    waveState.cleared >= waveState.toSpawn &&
    gameState.enemies.length === 0
  ) {
    completeWave();
  }
}

const LEVEL_MAP = {
  width: 1200,
  height: 420,
};

function updateResponsiveVars() {
  if (!appEl) return;

  const rect = appEl.getBoundingClientRect();
  const baseW = 1280;
  const baseH = 720;
  const scale = Math.min(rect.width / baseW, rect.height / baseH);
  const clamped = Math.max(0.75, Math.min(1.4, scale));
  cachedUiScale = clamped;
  appEl.style.setProperty('--ui-scale', clamped.toFixed(3));

  // Keep gameplay bounds in sync with the castle's visible edge.
  updateGameBoundsFromCastle();
}

// NOTE: listeners + initial call are attached after GAME_BOUNDS is initialized.

function focusFirstInScreen(screenEl) {
  if (!screenEl) return;
  // Prefer a clearly intended target.
  const preferred = screenEl.querySelector('[data-autofocus]');
  if (preferred && typeof preferred.focus === 'function') {
    preferred.focus({ preventScroll: true });
    return;
  }

  const focusable = screenEl.querySelector(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusable && typeof focusable.focus === 'function') {
    focusable.focus({ preventScroll: true });
    return;
  }

  // Fall back to focusing the screen container itself.
  if (!screenEl.hasAttribute('tabindex')) screenEl.setAttribute('tabindex', '-1');
  if (typeof screenEl.focus === 'function') screenEl.focus({ preventScroll: true });
}

function setScreen(active) {
  const prevActiveEl = document.activeElement;

  for (const [key, el] of Object.entries(SCREENS)) {
    if (!el) continue;
    const isActive = key === active;
    el.classList.toggle('screen--active', isActive);
    el.setAttribute('aria-hidden', String(!isActive));

    // Prevent focus/tabbing into hidden screens.
    if ('inert' in el) {
      el.inert = !isActive;
    }
  }

  // If focus was in a now-hidden screen, move it.
  const newScreen = SCREENS[active];
  if (prevActiveEl && prevActiveEl !== document.body) {
    const isInNew = newScreen && newScreen.contains(prevActiveEl);
    if (!isInNew && typeof prevActiveEl.blur === 'function') prevActiveEl.blur();
  }
  focusFirstInScreen(newScreen);

  if (active === 'welcome') {
    startBgmIfPossible();
  }
}

// Gameplay movement boundaries (percent of the gameplay canvas).
// Adjusted to eliminate left gap and use full screen width.
const GAME_BOUNDS = {
  xMin: 0,
  xMax: 97,
  yMin: -8,
  yMax: 52,
};

function updateGameBoundsFromCastle() {
  if (!castleEl || !elfCharacter) return;
  if (!isGameplayActive()) return;

  const canvasEl = castleEl.parentElement;
  if (!canvasEl) return;
  const canvasRect = canvasEl.getBoundingClientRect();
  if (!canvasRect.width || !canvasRect.height) return;

  const castleRect = castleEl.getBoundingClientRect();
  if (!castleRect.width || !castleRect.height) return;

  const rightEdgePx = Math.min(castleRect.right, canvasRect.right);
  const relativeRight = rightEdgePx - canvasRect.left;
  if (relativeRight <= 0) return;

  // Set xMin near the visible castle edge, but allow slight overlap so the player can get closer.
  const edgePct = (relativeRight / canvasRect.width) * 100;
  const approachPct = 24;
  const maxMin = GAME_BOUNDS.xMax - 12;
  GAME_BOUNDS.xMin = Math.max(0, Math.min(maxMin, edgePct - approachPct));
}

// The elf sprite image has transparent padding, so clamping by the full element
// size can feel like it stops before the debug rectangle. These tune the
// effective hitbox used for clamping.
const ELF_CLAMP_HITBOX = {
  widthScale: 0.72,
  heightScale: 1.0,
  bottomPadScale: 0.14,
};

window.addEventListener('resize', () => requestAnimationFrame(updateResponsiveVars));
window.addEventListener('orientationchange', () => setTimeout(updateResponsiveVars, 80));
updateResponsiveVars();

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function getCanvasRect() {
  if (!elfCharacter) return null;
  const canvasEl = elfCharacter.parentElement;
  if (!canvasEl) return null;
  const r = canvasEl.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return r;
}

function clampElfToBounds() {
  if (!elfCharacter) return;
  const canvasRect = getCanvasRect();
  if (!canvasRect) {
    elfPosition.x = clamp(elfPosition.x, GAME_BOUNDS.xMin, GAME_BOUNDS.xMax);
    elfPosition.y = clamp(elfPosition.y, GAME_BOUNDS.yMin, GAME_BOUNDS.yMax);
    return;
  }

  const elfRect = elfCharacter.getBoundingClientRect();
  const effectiveW = elfRect.width * ELF_CLAMP_HITBOX.widthScale;
  const effectiveH = elfRect.height * ELF_CLAMP_HITBOX.heightScale;
  const bottomPad = elfRect.height * ELF_CLAMP_HITBOX.bottomPadScale;

  const halfWPercent = ((effectiveW / 2) / canvasRect.width) * 100;
  const hPercent = (effectiveH / canvasRect.height) * 100;
  const bottomPadPercent = (bottomPad / canvasRect.height) * 100;

  // X is centered (translateX(-50%)), Y is anchored at bottom.
  const xMin = GAME_BOUNDS.xMin + halfWPercent;
  const xMax = GAME_BOUNDS.xMax - halfWPercent;
  const yMin = GAME_BOUNDS.yMin - bottomPadPercent;
  const yMax = GAME_BOUNDS.yMax - hPercent;

  elfPosition.x = clamp(elfPosition.x, xMin, xMax);
  elfPosition.y = clamp(elfPosition.y, yMin, yMax);
}

function clamp01(n) {
  return Math.max(0, Math.min(1, n));
}

async function preloadImages(urls) {
  const unique = [...new Set(urls)].filter(Boolean);

  await Promise.all(
    unique.map((src) => warmImage(src))
  );
}

const warmImageCache = new Map();

function warmImage(src) {
  const key = String(src || '');
  if (!key) return Promise.resolve({ src: key, ok: false });
  const cached = warmImageCache.get(key);
  if (cached) return cached;

  const p = new Promise((resolve) => {
    const img = new Image();
    try {
      img.decoding = 'async';
    } catch {
      // Ignore
    }

    img.onerror = () => resolve({ src: key, ok: false });

    if (typeof img.decode === 'function') {
      img.src = key;
      img.decode()
        .then(() => resolve({ src: key, ok: true }))
        .catch(() => resolve({ src: key, ok: false }));
      return;
    }

    img.onload = () => resolve({ src: key, ok: true });
    img.src = key;
  });

  warmImageCache.set(key, p);
  return p;
}

function updateProgress(p) {
  if (!loadingFill || !loadingText) return;
  const pct = Math.round(clamp01(p) * 100);
  loadingFill.style.width = `${pct}%`;
  const track = loadingFill.parentElement;
  track?.setAttribute('aria-valuenow', String(pct));
  loadingText.textContent = pct >= 100 ? 'Loaded!' : `Loading… ${pct}%`;
}

async function runSplashThenWelcome() {
  setScreen('splash');

  const assetsToPreload = [
    'assets/level-bg.png',
    'assets/level-bg3.jpg',
    'assets/level-bg2.jpg',
    'assets/logo.png',
    'assets/cloud.png',
  ];

  // Simulate/reflect loading while preloading images.
  let progress = 0;
  const start = performance.now();
  const minSplashMs = 900;
  const targetMs = 2300;

  const preloadPromise = preloadImages(assetsToPreload);

  let rafId = 0;
  function tick(now) {
    const elapsed = now - start;
    const timeProgress = clamp01(elapsed / targetMs);
    progress = Math.max(progress, timeProgress * 0.92);
    updateProgress(progress);

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  try {
    await Promise.all([
      preloadPromise,
      new Promise((r) => setTimeout(r, minSplashMs)),
    ]);
  } catch {
    // Even if preloading fails, continue to the welcome screen.
  } finally {
    if (rafId) cancelAnimationFrame(rafId);
  }

  updateProgress(1);
  await new Promise((r) => setTimeout(r, 250));
  setScreen('welcome');
}

async function tryLockLandscape() {
  // This only works in some browsers and usually requires a user gesture.
  try {
    if (!('orientation' in screen)) return;
    if (typeof screen.orientation.lock !== 'function') return;
    await screen.orientation.lock('landscape');
  } catch {
    // Ignore; we still render a landscape stage and show a rotate overlay in portrait.
  }
}

playBtn?.addEventListener('click', async () => {
  await tryLockLandscape();
  setScreen('levelSelect');
  generateLevelMap();
});

backBtn?.addEventListener('click', () => {
  setScreen('welcome');
});

backToLevelBtn?.addEventListener('click', () => {
  stopSpriteAnimation();
  closeModal();
  stopPowerupSpawns();
  resetPowerups();
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }
  waveState.active = false;
  setScreen('levelSelect');
  generateLevelMap();
});

// Also try locking on any first interaction.
window.addEventListener(
  'pointerdown',
  () => {
    tryLockLandscape();
  },
  { once: true }
);

function generateLevelMap() {
  if (!levelNodes || !levelSvg) return;
  
  // Clear existing nodes
  levelNodes.innerHTML = '';
  
  // Clean Angry-Birds-like path: straight progression with alternating up/down nodes.
  // Coordinates are in the same space as the SVG viewBox (1600x420).
  const topY = 130;
  const bottomY = 300;
  const startX = 180;
  const endX = 1420;
  const stepX = (endX - startX) / (TOTAL_LEVELS - 1);
  const levelPositions = Array.from({ length: TOTAL_LEVELS }, (_, idx) => {
    const i = idx + 1;
    const x = Math.round(startX + idx * stepX);
    const y = (i % 2 === 1) ? topY : bottomY;
    return { x, y };
  });

  // Sequential edges (1→2→3→...)
  const edges = levelPositions.slice(1).map((_, idx) => [idx + 1, idx + 2]);
  
  const nodes = [];
  ensureSvgDefs();
  
  // Calculate progress
  const completedCount = Object.keys(gameState.completedLevels).length;
  const progressPercent = Math.round((completedCount / TOTAL_LEVELS) * 100);
  
  // Update progress UI
  const progressText = document.getElementById('levelProgressText');
  const progressFill = document.querySelector('.levelProgressFill');
  const subtitle = document.querySelector('.levelSubtitle');
  
  if (progressText) progressText.textContent = `${completedCount}/${TOTAL_LEVELS}`;
  if (progressFill) progressFill.style.width = `${progressPercent}%`;
  
  
  for (let i = 1; i <= TOTAL_LEVELS; i++) {
    const pos = levelPositions[i - 1];
    if (!pos) continue;
    
    const isUnlocked = i <= gameState.unlockedLevel;
    const isCompleted = gameState.completedLevels[i] !== undefined;
    
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    node.classList.add('levelNodeSvg');
    node.setAttribute('data-level', String(i));
    node.setAttribute('transform', `translate(${pos.x} ${pos.y})`);
    if (!isUnlocked) node.classList.add('locked');
    
    // Apply staggered animation delay for cascade entrance effect
    node.style.animationDelay = `${(i - 1) * 0.08}s`;

    node.addEventListener('click', () => {
      if (!isUnlocked) return;
      handleLevelClick(i);
    });

    // Outer ring + inner glossy circle
    const outer = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    outer.setAttribute('r', '46');
    outer.setAttribute('cx', '0');
    outer.setAttribute('cy', '0');
    outer.classList.add('levelCircleOuter');

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', '40');
    circle.setAttribute('cx', '0');
    circle.setAttribute('cy', '0');
    circle.classList.add('levelCircle');
    if (!isUnlocked) circle.classList.add('locked');
    if (isCompleted) circle.classList.add('completed');

    const gloss = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    gloss.setAttribute('cx', '-12');
    gloss.setAttribute('cy', '-14');
    gloss.setAttribute('rx', '20');
    gloss.setAttribute('ry', '14');
    gloss.classList.add('levelGloss');

    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.classList.add('levelLabel');
    label.textContent = isUnlocked ? String(i) : '';
    if (!isUnlocked) label.classList.add('locked');

    // Star row (3 stars)
    const earnedStars = gameState.completedLevels[i] || 0;
    const starsGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    starsGroup.classList.add('levelStarsGroup');
    starsGroup.setAttribute('transform', 'translate(0 46)');
    for (let s = 0; s < 3; s++) {
      const star = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      star.classList.add('levelStar');
      if (s < earnedStars) star.classList.add('isOn');
      const x = -18 + s * 18;
      star.setAttribute('d', `M ${x} 0 l 3.1 6.4 7.1 1.0 -5.1 5.0 1.2 7.1 -6.3 -3.3 -6.3 3.3 1.2 -7.1 -5.1 -5.0 7.1 -1.0 z`);
      starsGroup.appendChild(star);
    }

    node.appendChild(outer);
    node.appendChild(circle);
    node.appendChild(gloss);
    node.appendChild(label);
    node.appendChild(starsGroup);

    if (!isUnlocked) {
      const lockGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      lockGroup.classList.add('levelLock');

      const shackle = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      shackle.setAttribute('d', 'M -10 -6 a 10 10 0 0 1 20 0 v 6 h -4 v -6 a 6 6 0 0 0 -12 0 v 6 h -4 z');
      shackle.classList.add('levelLockShackle');

      const body = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      body.setAttribute('x', '-12');
      body.setAttribute('y', '-2');
      body.setAttribute('width', '24');
      body.setAttribute('height', '20');
      body.setAttribute('rx', '6');
      body.classList.add('levelLockBody');

      lockGroup.appendChild(shackle);
      lockGroup.appendChild(body);
      node.appendChild(lockGroup);
    }

    levelNodes.appendChild(node);
    nodes.push({ element: node, pos });
  }
  
  // Draw connecting path
  drawLevelPath(levelPositions, edges);
  
  // Enable smooth drag scrolling
  enableDragScroll(levelMapScroller);
}

function ensureSvgDefs() {
  if (!levelSvg) return;
  if (levelSvg.querySelector('defs')) return;

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

  const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  shadow.setAttribute('id', 'levelShadow');
  shadow.setAttribute('x', '-50%');
  shadow.setAttribute('y', '-50%');
  shadow.setAttribute('width', '200%');
  shadow.setAttribute('height', '200%');
  shadow.innerHTML = '<feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.45" />';

  const blue = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  blue.setAttribute('id', 'levelBlue');
  blue.setAttribute('x1', '0%');
  blue.setAttribute('y1', '0%');
  blue.setAttribute('x2', '100%');
  blue.setAttribute('y2', '100%');
  blue.innerHTML = '<stop offset="0%" stop-color="#4a90e2" /><stop offset="100%" stop-color="#2c5aa0" />';

  const green = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  green.setAttribute('id', 'levelGreen');
  green.setAttribute('x1', '0%');
  green.setAttribute('y1', '0%');
  green.setAttribute('x2', '100%');
  green.setAttribute('y2', '100%');
  green.innerHTML = '<stop offset="0%" stop-color="#52c234" /><stop offset="100%" stop-color="#3a8f24" />';

  const locked = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  locked.setAttribute('id', 'levelLocked');
  locked.setAttribute('x1', '0%');
  locked.setAttribute('y1', '0%');
  locked.setAttribute('x2', '100%');
  locked.setAttribute('y2', '100%');
  locked.innerHTML = '<stop offset="0%" stop-color="#6b6b6b" /><stop offset="100%" stop-color="#3a3a3a" />';

  // Path gradient for connecting lines
  const pathGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  pathGrad.setAttribute('id', 'pathGradient');
  pathGrad.setAttribute('x1', '0%');
  pathGrad.setAttribute('y1', '0%');
  pathGrad.setAttribute('x2', '100%');
  pathGrad.setAttribute('y2', '0%');
  pathGrad.innerHTML = '<stop offset="0%" stop-color="#ffd34d" /><stop offset="50%" stop-color="#ffed4e" /><stop offset="100%" stop-color="#ffd34d" />';

  defs.appendChild(blue);
  defs.appendChild(green);
  defs.appendChild(locked);
  defs.appendChild(pathGrad);
  defs.appendChild(shadow);
  levelSvg.insertBefore(defs, levelSvg.firstChild);
}

function drawLevelPath(positions, edges) {
  if (!pathLine || !positions || positions.length < 2) return;

  const safeEdges = Array.isArray(edges) && edges.length
    ? edges
    : positions.slice(1).map((_, idx) => [idx + 1, idx + 2]);

  // Build one SVG path with multiple subpaths (M...C... M...C...) so we can
  // draw a graph-like map (Angry Birds style).
  const segments = [];

  for (const [a, b] of safeEdges) {
    const p1 = positions[a - 1];
    const p2 = positions[b - 1];
    if (!p1 || !p2) continue;

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const bend = 0.22;

    // Gentle curve: control points follow the vector with a slight vertical bend.
    const cp1x = p1.x + dx * 0.35;
    const cp1y = p1.y + dy * 0.10 + Math.sign(dy || 1) * Math.min(18, Math.abs(dx) * bend);
    const cp2x = p2.x - dx * 0.35;
    const cp2y = p2.y - dy * 0.10 - Math.sign(dy || 1) * Math.min(18, Math.abs(dx) * bend);

    segments.push(`M ${p1.x} ${p1.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }

  pathLine.setAttribute('d', segments.join(' '));
}

function handleLevelClick(levelNum) {
  if (levelNum > gameState.unlockedLevel) return;
  
  gameState.currentLevel = levelNum;
  startGameplay(levelNum);
}

function startGameplay(levelNum) {
  gameState.currentLevel = levelNum;
  resetLevelStats(levelNum);
  if (levelInfo) levelInfo.textContent = `Level ${levelNum}`;

  gameState.missionFailed = false;

  // Warm common gameplay visuals (decode early to prevent visible hitches).
  warmImage('assets/castle.png');
  warmImage('assets/level-bg.png');
  warmImage('assets/level-bg2.jpg');
  warmImage('assets/level-bg3.jpg');

  // Start the screen transition ASAP for better perceived responsiveness.
  setScreen('gameplay');

  requestAnimationFrame(() => {

  // Reset castle visuals
  if (castleEl) {
    if (castleEl.getAttribute('src') !== 'assets/castle.png') castleEl.setAttribute('src', 'assets/castle.png');
    castleEl.classList.remove('castle--hit');
  }
  
  // Reset elf position
  if (elfCharacter) {
    elfCharacter.style.left = '45%';
    elfCharacter.style.bottom = '10%';
    elfCharacter.classList.remove('isDead');
  }

  // Keep the internal position in sync as well.
  elfPosition.x = 45;
  elfPosition.y = 10;
  
  // Clear enemies
  gameState.enemies = [];
  if (enemiesContainer) enemiesContainer.innerHTML = '';

  // Clear projectiles
  gameState.projectiles = [];
  if (projectilesContainer) projectilesContainer.innerHTML = '';
  gameState.isAttacking = false;
  gameState.attackQueue = 0;
  gameState.pendingAttackTargetIds = [];

  // Reset powerups + start random powerup spawns
  closeModal();
  stopPowerupSpawns();
  resetPowerups();
  startPowerupSpawns();

  // Reset lives + HP
  playerState.lives = 3;
  playerState.maxHp = getLevelScaledPlayerMaxHp(levelNum);
  playerState.hp = playerState.maxHp;
  playerState.deadUntil = 0;
  playerState.isDead = false;
  castleState.maxHp = getLevelScaledCastleMaxHp(levelNum);
  castleState.hp = castleState.maxHp;
  castleState.destroyed = false;
  updateLivesHud();
  updateHpHud();

  // Reset wave state + HUD
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }
  waveState.active = false;
  waveState.wave = 1;
  waveState.toSpawn = 0;
  waveState.spawned = 0;
  waveState.cleared = 0;
  waveState.killed = 0;
  waveState.leaked = 0;
  updateWaveProgressHud();
  
  // Start idle animation
  startSpriteAnimation('idle');

  // After the layout updates, recompute bounds so entities never overlap the castle.
  requestAnimationFrame(() => {
    updateGameBoundsFromCastle();
    clampElfToBounds();
    updateElfPosition();
  });
  
  // Show wave announcement
  gameState.currentWave = 1;
  showWaveAnnouncement(1);

  });
}

function enableDragScroll(el) {
  if (!el) return;
  
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasMoved = false;
  
  const container = el.closest('.levelMapContainer');
  if (!container) return;
  
  const startDrag = (clientX) => {
    isDragging = true;
    hasMoved = false;
    startX = clientX;
    scrollLeft = container.scrollLeft;
    container.style.cursor = 'grabbing';
    container.style.scrollBehavior = 'auto';
  };
  
  const endDrag = () => {
    isDragging = false;
    container.style.cursor = 'grab';
    container.style.scrollBehavior = 'smooth';
    
    // Prevent click events if user was dragging
    if (hasMoved) {
      setTimeout(() => { hasMoved = false; }, 50);
    }
  };
  
  const doDrag = (clientX, preventDefault = false) => {
    if (!isDragging) return;
    if (preventDefault) {
      preventDefault = true;
    }
    
    const x = clientX;
    const walk = (x - startX) * 2;
    
    if (Math.abs(walk) > 3) {
      hasMoved = true;
    }
    
    container.scrollLeft = scrollLeft - walk;
  };
  
  // Mouse events
  container.addEventListener('mousedown', (e) => {
    // Only left click
    if (e.button !== 0) return;
    e.preventDefault();
    startDrag(e.clientX);
  });
  
  container.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    doDrag(e.clientX);
  });
  
  container.addEventListener('mouseup', endDrag);
  container.addEventListener('mouseleave', endDrag);
  
  // IMPORTANT: Do not override touch scrolling.
  // Native scroll momentum on mobile (with -webkit-overflow-scrolling: touch) is much smoother
  // than a JS-driven drag loop.
  
  // Prevent click on buttons if dragging
  el.addEventListener('click', (e) => {
    if (hasMoved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  
  container.style.cursor = 'grab';
  container.style.scrollBehavior = 'smooth';
}

// Sprite Animation System
let spriteAnimationState = {
  currentAnimation: 'idle',
  frame: 0,
  frameCount: 10,
  frameRate: 100, // ms per frame
  intervalId: null,
  baseFolder: '',
  prefix: 'Elf_03__',
  onComplete: null,
  attackShot: false,
  _lastFrameTime: 0,
};

function startSpriteAnimation(animName, onComplete = null) {
  stopSpriteAnimation();
  
  const animMap = {
    idle: { folder: 'elf-idle', prefix: 'IDLE', frameRate: 120 },
    attack: { folder: 'elf-attack', prefix: 'ATTACK', frameRate: 80 },
    walk: { folder: 'elf-walk', prefix: 'WALK', frameRate: 100 },
    run: { folder: 'elf-run', prefix: 'RUN', frameRate: 80 },
  };
  
  const anim = animMap[animName] || animMap.idle;
  spriteAnimationState.currentAnimation = animName;
  spriteAnimationState.frame = 0;
  spriteAnimationState.baseFolder = anim.folder;
  spriteAnimationState.frameRate = anim.frameRate;
  spriteAnimationState.prefix = anim.prefix;
  spriteAnimationState.onComplete = onComplete;
  spriteAnimationState.attackShot = false;
  spriteAnimationState._lastFrameTime = 0;
  
  updateSpriteFrame();
  // No setInterval — frames are advanced in the unified rAF game loop.
}

function updateSpriteFrame() {
  if (!elfSprite) return;
  
  const frameNum = String(spriteAnimationState.frame).padStart(3, '0');
  const framePath = `assets/${spriteAnimationState.baseFolder}/Elf_03__${spriteAnimationState.prefix}_${frameNum}.png`;
  elfSprite.src = framePath;
}

function stopSpriteAnimation() {
  if (spriteAnimationState.intervalId) {
    clearInterval(spriteAnimationState.intervalId);
    spriteAnimationState.intervalId = null;
  }
  spriteAnimationState.currentAnimation = '';
}

// rAF-driven sprite advancement (replaces setInterval for smoother mobile perf)
function advanceElfSprite(now) {
  if (!spriteAnimationState.currentAnimation) return;
  if (!spriteAnimationState._lastFrameTime) { spriteAnimationState._lastFrameTime = now; return; }
  if (now - spriteAnimationState._lastFrameTime < spriteAnimationState.frameRate) return;
  spriteAnimationState._lastFrameTime = now;

  spriteAnimationState.frame = (spriteAnimationState.frame + 1) % spriteAnimationState.frameCount;
  updateSpriteFrame();

  const animName = spriteAnimationState.currentAnimation;
  if (animName === 'attack' && spriteAnimationState.frame === 8 && !spriteAnimationState.attackShot) {
    spriteAnimationState.attackShot = true;
    shootElfAttackSkill();
  }
  if (animName === 'attack' && spriteAnimationState.frame === 0) {
    if (spriteAnimationState.onComplete) spriteAnimationState.onComplete();
    if (gameState.attackQueue > 0) {
      gameState.attackQueue--;
      performAttack();
    } else {
      gameState.isAttacking = false;
      startSpriteAnimation('idle');
    }
  }
}

// rAF-driven enemy sprite advancement (replaces per-enemy setInterval)
function advanceEnemySprites(now) {
  for (let i = gameState.enemies.length - 1; i >= 0; i--) {
    const enemy = gameState.enemies[i];
    if (!enemy || !enemy.sprite) continue;
    if (!enemy._lastFrameTime) { enemy._lastFrameTime = now; continue; }
    if (now - enemy._lastFrameTime < 100) continue;
    enemy._lastFrameTime = now;

    enemy.currentFrame = (enemy.currentFrame + 1) % enemy.frameCount;
    setEnemySpriteFrame(enemy, enemy.currentAnimation, enemy.currentFrame);

    if (enemy.currentAnimation === 'Dying' && enemy.currentFrame === 0 && enemy.dead) {
      removeEnemy(enemy.id);
    }
  }
}

// Joystick Controls
let joystickState = {
  active: false,
  centerX: 0,
  centerY: 0,
  deltaX: 0,
  deltaY: 0,
  maxDistance: 40,
};

let elfPosition = { x: 45, y: 10 }; // percentages
let elfVelocity = { x: 0, y: 0 };
let movementLoopId = null;

function initJoystick() {
  if (!joystick || !joystickStick) return;
  
  const startJoystick = (e) => {
    joystickState.active = true;
    joystickStick.classList.add('active');
    
    const rect = joystick.getBoundingClientRect();
    joystickState.centerX = rect.left + rect.width / 2;
    joystickState.centerY = rect.top + rect.height / 2;
    joystickState.maxDistance = Math.max(40, Math.round(rect.width * 0.34));
    
    updateJoystick(e);
    startMovementLoop();
  };
  
  const moveJoystick = (e) => {
    if (!joystickState.active) return;
    e.preventDefault();
    updateJoystick(e);
  };
  
  const endJoystick = () => {
    if (!joystickState.active) return;
    joystickState.active = false;
    joystickState.deltaX = 0;
    joystickState.deltaY = 0;
    joystickStick.classList.remove('active');
    joystickStick.style.transform = 'translate(-50%, -50%)';
    elfVelocity.x = 0;
    elfVelocity.y = 0;
    
    if (spriteAnimationState.currentAnimation !== 'attack') {
      startSpriteAnimation('idle');
    }
  };
  
  const updateJoystick = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    
    let deltaX = clientX - joystickState.centerX;
    let deltaY = clientY - joystickState.centerY;
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance > joystickState.maxDistance) {
      const angle = Math.atan2(deltaY, deltaX);
      deltaX = Math.cos(angle) * joystickState.maxDistance;
      deltaY = Math.sin(angle) * joystickState.maxDistance;
    }
    
    joystickState.deltaX = deltaX;
    joystickState.deltaY = deltaY;
    
    joystickStick.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;
    
    // Update velocity
    const maxSpeed = 0.4;
    elfVelocity.x = (deltaX / joystickState.maxDistance) * maxSpeed;
    elfVelocity.y = -(deltaY / joystickState.maxDistance) * maxSpeed;
    
    // Update animation
    if (spriteAnimationState.currentAnimation !== 'attack') {
      const speed = Math.sqrt(elfVelocity.x * elfVelocity.x + elfVelocity.y * elfVelocity.y);
      const desiredAnim = speed > 0.05 ? 'walk' : 'idle';
      if (spriteAnimationState.currentAnimation !== desiredAnim) {
        startSpriteAnimation(desiredAnim);
      }
    }
    
    // Update direction
    if (elfCharacter && Math.abs(elfVelocity.x) > 0.05) {
      if (elfVelocity.x < 0) {
        elfCharacter.style.setProperty('--elf-flip', '-1');
      } else {
        elfCharacter.style.setProperty('--elf-flip', '1');
      }
    }
  };
  
  // Mouse events
  joystick.addEventListener('mousedown', startJoystick);
  document.addEventListener('mousemove', moveJoystick);
  document.addEventListener('mouseup', endJoystick);
  
  // Touch events
  joystick.addEventListener('touchstart', startJoystick, { passive: false });
  document.addEventListener('touchmove', moveJoystick, { passive: false });
  document.addEventListener('touchend', endJoystick);
}

function startMovementLoop() {
  // Movement is now handled inside the unified game loop; no-op.
}

function updateMovement() {
  // Movement is now handled inside the unified game loop; no-op.
}

attackBtn?.addEventListener('click', () => {
  if (isModalOpen) return;
  if (!isPlayerAlive()) return;
  if (gameState.missionFailed) return;
  if (gameState.isAttacking) {
    // Queue the attack instead of canceling
    gameState.attackQueue = Math.min(gameState.attackQueue + 1, 3);
  } else {
    performAttack();
  }
});

function performAttack() {
  // Choose targets first (so we can face the correct direction before frame 008 fires).
  const desired = isPowerupActive('double') ? 2 : 1;
  const targets = getAttackTargets(desired);
  gameState.pendingAttackTargetIds = targets.map((t) => t.id);
  if (targets[0]) autoFaceTowardEnemy(targets[0]);

  gameState.isAttacking = true;

  // Start attack animation; projectile is fired automatically at frame 008.
  startSpriteAnimation('attack');
}

function getElfFacingDir() {
  if (!elfCharacter) return 1;
  const v = getComputedStyle(elfCharacter).getPropertyValue('--elf-flip').trim();
  return v === '-1' ? -1 : 1;
}

function getAttackTargets(maxTargets) {
  if (!elfCharacter) return [];
  const elfRect = elfCharacter.getBoundingClientRect();
  const elfCx = elfRect.left + elfRect.width / 2;

  const candidates = [];
  for (const enemy of gameState.enemies) {
    if (!enemy || enemy.dead || !enemy.element) continue;
    const r = enemy.element.getBoundingClientRect();
    const cx = r.left + r.width / 2;

    // Primary: closer to castle (smaller enemy.x). Secondary: closer to elf.
    candidates.push({ enemy, x: enemy.x ?? 999, dist: Math.abs(cx - elfCx) });
  }

  candidates.sort((a, b) => (a.x - b.x) || (a.dist - b.dist));
  return candidates.slice(0, Math.max(0, maxTargets || 0)).map((c) => c.enemy);
}

function autoFaceTowardEnemy(enemy) {
  if (!elfCharacter || !enemy?.element) return;
  const er = enemy.element.getBoundingClientRect();
  const elfRect = elfCharacter.getBoundingClientRect();
  const dx = (er.left + er.width / 2) - (elfRect.left + elfRect.width / 2);
  if (Math.abs(dx) < 2) return;
  elfCharacter.style.setProperty('--elf-flip', dx < 0 ? '-1' : '1');
}

function findNearestEnemy() {
  if (!elfCharacter) return null;
  const elfRect = elfCharacter.getBoundingClientRect();
  const ex = elfRect.left + elfRect.width / 2;

  let nearest = null;
  let minDist = Infinity;

  for (const enemy of gameState.enemies) {
    if (enemy.dead || !enemy.element) continue;
    const r = enemy.element.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const dist = Math.abs(cx - ex);
    if (dist < minDist) {
      minDist = dist;
      nearest = enemy;
    }
  }

  return nearest;
}

function findNearestEnemies(count) {
  if (!elfCharacter) return [];
  const elfRect = elfCharacter.getBoundingClientRect();
  const ex = elfRect.left + elfRect.width / 2;

  const list = [];
  for (const enemy of gameState.enemies) {
    if (enemy.dead || !enemy.element) continue;
    const r = enemy.element.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    list.push({ enemy, dist: Math.abs(cx - ex) });
  }

  list.sort((a, b) => a.dist - b.dist);
  return list.slice(0, count).map((x) => x.enemy);
}

function shootElfAttackSkill() {
  if (!projectilesContainer || !elfCharacter) return;

  const containerEl = elfCharacter.parentElement;
  if (!containerEl) return;

  const facing = getElfFacingDir();

  const containerRect = containerEl.getBoundingClientRect();
  const elfRect = elfCharacter.getBoundingClientRect();
  const startX = facing > 0 ? (elfRect.right - containerRect.left) : (elfRect.left - containerRect.left);
  const startY = (elfRect.top + elfRect.height * 0.55 - containerRect.top);

  const shots = Math.max(1, isPowerupActive('double') ? 2 : 1);

  // Prefer the targets we picked at attack-start.
  let targets = [];
  if (Array.isArray(gameState.pendingAttackTargetIds) && gameState.pendingAttackTargetIds.length) {
    for (const id of gameState.pendingAttackTargetIds) {
      const e = gameState.enemies.find((x) => x && x.id === id);
      if (e && !e.dead) targets.push(e);
      if (targets.length >= shots) break;
    }
  }
  if (targets.length < shots) {
    targets = getAttackTargets(shots);
  }

  const makeProjectile = (targetEnemy, extraYOffset = 0) => {
    const projectileId = gameState.projectileIdCounter++;

    let targetX = startX + facing * 400;
    let targetY = startY + extraYOffset;
    if (targetEnemy?.element) {
      const tr = targetEnemy.element.getBoundingClientRect();
      targetX = (tr.left + tr.width * 0.45 - containerRect.left);
      targetY = (tr.top + tr.height * 0.55 - containerRect.top);
    }

    const dx = targetX - startX;
    const dy = targetY - startY;
    const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    const speedPxPerFrame = 10;

    const projectile = {
      id: projectileId,
      x: startX,
      y: startY,
      vx: (dx / dist) * speedPxPerFrame,
      vy: (dy / dist) * speedPxPerFrame,
      damage: 50,
      element: null,
      img: null,
      state: 'travel', // travel | impact
      createdAt: performance.now(),
      prevX: startX,
      prevY: startY,
      facing,
      hitEnemyIds: new Set(),
    };

    // Crop to only show the skill/effect portion of the frame.
    const travelCrop = { xRight: -160, xLeft: 18, y: -62 };
    const impactCrop = { xRight: -150, xLeft: 26, y: -60 };

    const wrapper = document.createElement('div');
    wrapper.className = 'projectileSkill';
    wrapper.id = `projectile-${projectileId}`;
    wrapper.style.left = `${projectile.x}px`;
    wrapper.style.top = `${projectile.y}px`;
    wrapper.style.setProperty('--crop-y', `${travelCrop.y}px`);
    wrapper.style.setProperty('--crop-x', `${facing < 0 ? travelCrop.xLeft : travelCrop.xRight}px`);

    const img = document.createElement('img');
    img.className = 'projectileSkillImg';
    img.src = 'assets/elf-attack/Elf_03__ATTACK_008.png';
    img.alt = '';
    img.draggable = false;
    if (facing < 0) {
      img.style.transform = 'scaleX(-1)';
      img.style.transformOrigin = 'center';
    }

    wrapper.appendChild(img);
    projectilesContainer.appendChild(wrapper);

    projectile.element = wrapper;
    projectile.img = img;
    projectile.travelCrop = travelCrop;
    projectile.impactCrop = impactCrop;

    gameState.projectiles.push(projectile);
  };

  if (shots === 1) {
    makeProjectile(targets[0] || null, 0);
  } else {
    makeProjectile(targets[0] || null, -14);
    makeProjectile(targets[1] || null, 14);
  }

  gameState.pendingAttackTargetIds = [];
}

function updateProjectiles() {
  if (!elfCharacter) return;
  const containerEl = elfCharacter.parentElement;
  if (!containerEl) return;
  const containerRect = containerEl.getBoundingClientRect();

  const uiScale = cachedUiScale;
  if (!gameState.projectiles.length) return;

  // Precompute enemy centers in container coordinates (avoid expensive getBoundingClientRect calls every frame).
  const enemySizePx = 100 * uiScale;
  const aliveEnemyCenters = [];
  for (const enemy of gameState.enemies) {
    if (!enemy || enemy.dead) continue;
    // Enemy uses left (% of width) and bottom (% of height). Element is 100px tall; its center is half height above its bottom.
    const cx = (enemy.x / 100) * containerRect.width;
    const bottomPx = (enemy.y / 100) * containerRect.height;
    const cy = containerRect.height - bottomPx - (enemySizePx * 0.5);
    aliveEnemyCenters.push({ enemy, cx, cy });
  }

  for (let i = gameState.projectiles.length - 1; i >= 0; i--) {
    const proj = gameState.projectiles[i];

    // Impact state: linger briefly then remove
    if (proj.state === 'impact') {
      if (performance.now() - proj.createdAt > 180) {
        if (proj.element && proj.element.parentNode) {
          proj.element.parentNode.removeChild(proj.element);
        }
        gameState.projectiles.splice(i, 1);
      }
      continue;
    }

    // Move projectile with sub-steps (prevents tunneling through enemies)
    const maxStep = 6;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(proj.vx), Math.abs(proj.vy)) / maxStep));
    let hit = false;

    const piercing = isPowerupActive('piercing');

    for (let s = 0; s < steps; s++) {
      proj.prevX = proj.x;
      proj.prevY = proj.y;
      proj.x += proj.vx / steps;
      proj.y += proj.vy / steps;

      if (proj.element) {
        proj.element.style.left = `${proj.x}px`;
        proj.element.style.top = `${proj.y}px`;
      }

      // Collision: distance between centers (more forgiving than rect overlap)
      const pcx = proj.x;
      const pcy = proj.y;

      for (const info of aliveEnemyCenters) {
        const enemy = info.enemy;
        if (!enemy || enemy.dead) continue;
        if (proj.hitEnemyIds && proj.hitEnemyIds.has(enemy.id)) continue;

        const dxC = pcx - info.cx;
        const dyC = pcy - info.cy;
        const distC = Math.sqrt(dxC * dxC + dyC * dyC);

        // Tune hit radius: enemy is ~100px; scale with UI so it feels consistent.
        if (distC < 55 * uiScale) {
          const isCrit = isPowerupActive('crit');
          const critMult = isCrit ? 2 : 1;
          const dealt = damageEnemy(enemy, proj.damage * critMult, { isCrit });
          if (proj.hitEnemyIds) proj.hitEnemyIds.add(enemy.id);
          showDamageText(enemy, dealt, isCrit);

          if (!piercing) {
            hit = true;

            // Switch projectile to impact frame 009 and stop moving
            if (proj.img) {
              proj.img.src = 'assets/elf-attack/Elf_03__ATTACK_009.png';
            }
            if (proj.element && proj.impactCrop) {
              proj.element.classList.add('projectileSkill--impact');
              proj.element.style.setProperty('--crop-y', `${proj.impactCrop.y}px`);
              proj.element.style.setProperty('--crop-x', `${proj.facing < 0 ? proj.impactCrop.xLeft : proj.impactCrop.xRight}px`);
            }
            proj.vx = 0;
            proj.vy = 0;
            proj.state = 'impact';
            proj.createdAt = performance.now();
            break;
          }
        }
      }

      if (hit) break;
    }
    
    // Remove if hit or out of bounds
    const outOfBounds =
      proj.x < -80 ||
      proj.y < -80 ||
      proj.x > containerRect.width + 80 ||
      proj.y > containerRect.height + 80;

    if (outOfBounds) {
      if (proj.element && proj.element.parentNode) {
        proj.element.parentNode.removeChild(proj.element);
      }
      gameState.projectiles.splice(i, 1);
    }
  }
}

function damageEnemy(enemy, damage, meta = {}) {
  const dealt = Math.max(1, Math.round(damage));
  enemy.health = Math.max(0, enemy.health - dealt);

  // Hit effect (gif)
  showHitFx(enemy);

  // Update/show health bar briefly
  if (enemy.element) {
    const bar = enemy.element.querySelector('.enemyHealth');
    if (bar) {
      bar.classList.add('isVisible');
      if (enemy.healthHideTimer) clearTimeout(enemy.healthHideTimer);
      enemy.healthHideTimer = setTimeout(() => {
        bar.classList.remove('isVisible');
      }, 1200);
    }
  }
  if (enemy.healthFill) {
    const pct = enemy.maxHealth ? (enemy.health / enemy.maxHealth) : 0;
    enemy.healthFill.style.width = `${Math.max(0, Math.min(1, pct)) * 100}%`;
  }
  
  if (enemy.health <= 0 && !enemy.dead) {
    enemy.dead = true;
    markEnemyCleared(enemy, 'killed');
    startEnemyAnimation(enemy, 'Dying');
  } else {
    // Play hurt animation briefly
    startEnemyAnimation(enemy, 'Hurt');
    setTimeout(() => {
      if (!enemy.dead) {
        startEnemyAnimation(enemy, 'Running');
      }
    }, 300);
  }

  return dealt;
}

function updateElfPosition() {
  if (!elfCharacter) return;
  elfCharacter.style.left = `${elfPosition.x}%`;
  elfCharacter.style.bottom = `${elfPosition.y}%`;
}

// Initialize joystick when gameplay starts
initJoystick();

// Wave and Enemy System
function showWaveAnnouncement(wave) {
  if (!waveAnnouncement || !waveAnnouncementText || !waveNumber) return;

  updateGameplayBackgroundForWave(wave);
  
  waveAnnouncementText.textContent = wave === 1 ? 'Defend the Castle!' : 'Next Wave!';
  waveNumber.textContent = `Wave ${wave}`;
  
  waveAnnouncement.classList.add('active');
  waveAnnouncement.setAttribute('aria-hidden', 'false');
  
  setTimeout(() => {
    waveAnnouncement.classList.remove('active');
    waveAnnouncement.setAttribute('aria-hidden', 'true');
    
    // Start spawning enemies after announcement
    startWave(wave);
  }, 2500);
}

function initWaveParticles() {
  if (waveFxInitialized || !waveFx) return;

  const makeParticles = (type, count) => {
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement('div');
      p.className = `waveFxParticle waveFxParticle--${type}`;
      const size = type === 'snow'
        ? (2 + Math.random() * 3)
        : (4 + Math.random() * 7);
      const duration = type === 'snow'
        ? (9 + Math.random() * 8)
        : (2.6 + Math.random() * 3.2);

      p.style.setProperty('--x', `${Math.random() * 100}%`);
      p.style.setProperty('--size', `${size.toFixed(2)}px`);
      p.style.setProperty('--delay', `${(Math.random() * 6).toFixed(2)}s`);
      p.style.setProperty('--dur', `${duration.toFixed(2)}s`);
      p.style.setProperty('--drift', `${(Math.random() * 16 - 8).toFixed(2)}px`);
      waveFx.appendChild(p);
    }
  };

  makeParticles('snow', 12);
  makeParticles('fire', 8);
  waveFxInitialized = true;
}

function updateWaveEffects(wave) {
  if (!waveFx) return;
  initWaveParticles();
  waveFx.classList.remove('waveFx--snow', 'waveFx--fire');
  if (wave <= 1) {
    waveFx.classList.add('waveFx--snow');
  } else if (wave >= 3) {
    waveFx.classList.add('waveFx--fire');
  }
}

function transitionGameplayBackground(src) {
  if (!gameplayBgMain) return;
  const prev = gameplayBgMain.dataset.bgSrc || '';
  if (prev === src) return;

  if (!gameplayBgFade) {
    gameplayBgMain.style.backgroundImage = `url("${src}")`;
    gameplayBgMain.dataset.bgSrc = src;
    return;
  }

  gameplayBgFade.style.backgroundImage = `url("${src}")`;
  gameplayBgFade.classList.add('isActive');
  if (bgTransitionTimer) clearTimeout(bgTransitionTimer);
  bgTransitionTimer = setTimeout(() => {
    gameplayBgMain.style.backgroundImage = `url("${src}")`;
    gameplayBgMain.dataset.bgSrc = src;
    gameplayBgFade.classList.remove('isActive');
  }, 650);
}

function updateGameplayBackgroundForWave(wave) {
  const clamped = Math.max(1, Math.min(3, Number(wave) || 1));
  const src = clamped === 1
    ? 'assets/level-bg3.jpg'
    : (clamped === 2 ? 'assets/level-bg.png' : 'assets/level-bg2.jpg');
  transitionGameplayBackground(src);
  updateWaveEffects(clamped);
}

function startWave(wave) {
  // PvZ-style wave: keep spawning until the wave's total is cleared.
  if (waveState.spawnTimer) {
    clearInterval(waveState.spawnTimer);
    waveState.spawnTimer = 0;
  }

  const level = gameState.currentLevel || 1;
  const settings = getWaveSettings(level, wave);

  // Warm enemy sprites to reduce canceled requests and visible flicker.
  preloadEnemyTypes(settings.allowedTypes);

  waveState.active = true;
  waveState.wave = wave;
  gameState.currentWave = wave;
  waveState.toSpawn = settings.toSpawn;
  waveState.spawned = 0;
  waveState.cleared = 0;
  waveState.killed = 0;
  waveState.leaked = 0;
  waveState.spawnEveryMs = settings.spawnEveryMs;
  waveState.maxAlive = settings.maxAlive;
  updateWaveProgressHud();

  waveState.spawnTimer = setInterval(() => {
    if (!waveState.active) return;
    if (waveState.spawned >= waveState.toSpawn) return;
    if (getAliveEnemyCount() >= waveState.maxAlive) return;

    const allowed = settings.allowedTypes;
    const golemType = allowed[waveState.spawned % allowed.length] || 1;
    spawnEnemy(golemType, level);
    waveState.spawned += 1;
    updateWaveProgressHud();
  }, waveState.spawnEveryMs);
}

function spawnEnemy(golemType, level = gameState.currentLevel || 1) {
  if (!enemiesContainer) return;

  const canvasRect = getCanvasRect();
  const uiScale = cachedUiScale;
  const enemyHeightPx = 100 * uiScale;
  const enemyHeightPercent = canvasRect ? (enemyHeightPx / canvasRect.height) * 100 : 0;
  
  const enemyId = gameState.enemyIdCounter++;
  const maxHealth = getGolemMaxHealth(golemType, level);
  const speedScale = 1 + Math.max(0, level - 1) * 0.05 + (golemType - 1) * 0.03;
  const enemy = {
    id: enemyId,
    type: golemType,
    x: 95, // Start from right side
    y: clamp(
      GAME_BOUNDS.yMin + 2 + Math.random() * Math.max(1, (GAME_BOUNDS.yMax - enemyHeightPercent) - (GAME_BOUNDS.yMin + 6)),
      GAME_BOUNDS.yMin,
      Math.max(GAME_BOUNDS.yMin, GAME_BOUNDS.yMax - enemyHeightPercent)
    ),
    health: maxHealth,
    maxHealth,
    speed: (0.09 + Math.random() * 0.05) * speedScale,
    element: null,
    sprite: null,
    healthFill: null,
    healthHideTimer: 0,
    currentFrame: 0,
    frameCount: 12,
    currentAnimation: 'Running',
    animationInterval: null,
    animToken: 0,
    dead: false,
    target: 'player', // 'player' | 'castle'
    castleLocked: false,
    castleCommitted: false,
    nextAttackAt: 0,
    pendingHitAt: 0,
    pendingHitDmg: 0,
    pendingHitTarget: 'player',
    attackAnimUntil: 0,
    facing: -1,
    lastPlayerSide: 0,
    playerChaseReadyAt: 0,
  };
  
  // Create enemy element
  const enemyEl = document.createElement('div');
  enemyEl.className = 'enemy';
  enemyEl.id = `enemy-${enemyId}`;
  enemyEl.style.left = `${enemy.x}%`;
  enemyEl.style.bottom = `${enemy.y}%`;
  enemyEl.style.transform = 'translateX(-50%) scaleX(-1)'; // Face left
  
  const sprite = document.createElement('img');
  sprite.className = 'enemySprite';
  sprite.src = getGolemSpritePath(golemType, 'Running', 0);
  sprite.draggable = false;

  const hp = document.createElement('div');
  hp.className = 'enemyHealth';
  const hpFill = document.createElement('div');
  hpFill.className = 'enemyHealthFill';
  hp.appendChild(hpFill);
  
  enemyEl.appendChild(sprite);
  enemyEl.appendChild(hp);
  enemiesContainer.appendChild(enemyEl);
  
  enemy.element = enemyEl;
  enemy.sprite = sprite;
  enemy.healthFill = hpFill;
  enemy.healthFill.style.width = '100%';
  
  // Start animation
  startEnemyAnimation(enemy, 'Running');
  
  gameState.enemies.push(enemy);
}

function getGolemSpritePath(golemType, animation, frame) {
  const frameStr = String(frame).padStart(3, '0');
  return `assets/Golem_${golemType}/PNG/PNG Sequences/${animation}/0_Golem_${animation}_${frameStr}.png`;
}

const ENEMY_ANIM_FRAMES = {
  Running: 12,
  Dying: 15,
  Hurt: 12,
  Idle: 12,
  Slashing: 12,
  'Slashing in The Air': 12,
  Kicking: 12,
};

const ENEMY_SPRITE_CACHE = new Map();

function preloadSprite(src) {
  if (!src) return Promise.resolve(false);
  const existing = ENEMY_SPRITE_CACHE.get(src);
  if (existing) return existing;

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => { promise._resolved = true; resolve(true); };
    img.onerror = () => { promise._resolved = true; resolve(false); };
    img.src = src;
  });
  promise._resolved = false;

  ENEMY_SPRITE_CACHE.set(src, promise);
  return promise;
}

function preloadEnemyTypes(types) {
  if (!Array.isArray(types)) return;
  for (const type of types) {
    for (const [anim, count] of Object.entries(ENEMY_ANIM_FRAMES)) {
      for (let i = 0; i < count; i++) {
        const src = getGolemSpritePath(type, anim, i);
        preloadSprite(src);
      }
    }
  }
}

function setEnemySpriteFrame(enemy, animName, frame) {
  if (!enemy || !enemy.sprite) return;
  const src = getGolemSpritePath(enemy.type, animName, frame);

  // Fast path: if the image is already cached and resolved, set src directly.
  const cached = ENEMY_SPRITE_CACHE.get(src);
  if (cached && cached._resolved) {
    enemy.sprite.src = src;
    return;
  }

  const token = enemy.animToken;
  preloadSprite(src).then(() => {
    if (!enemy.sprite) return;
    if (enemy.animToken !== token) return;
    enemy.sprite.src = src;
  });
}

function startEnemyAnimation(enemy, animName) {
  if (enemy.animationInterval) {
    clearInterval(enemy.animationInterval);
    enemy.animationInterval = null;
  }

  enemy.currentAnimation = animName;
  enemy.animToken = (enemy.animToken || 0) + 1;

  enemy.frameCount = ENEMY_ANIM_FRAMES[animName] || 12;
  enemy.currentFrame = 0;
  enemy._lastFrameTime = 0;

  // Set the first frame immediately so animation changes are visible even if
  // timers are throttled (common on some mobile WebViews).
  setEnemySpriteFrame(enemy, animName, 0);
  // No setInterval — frames are advanced by advanceEnemySprites() in the game loop.
}

function updateEnemies() {
  const now = performance.now();

  // Even when not in gameplay, keep the loop alive but only advance elf sprite.
  if (!isGameplayActive()) {
    advanceElfSprite(now);
    requestAnimationFrame(updateEnemies);
    return;
  }

  // --- Player movement (unified from updateMovement) ---
  if (!isModalOpen && isPlayerAlive() && (joystickState.active || elfVelocity.x !== 0 || elfVelocity.y !== 0)) {
    elfPosition.x += elfVelocity.x;
    elfPosition.y += elfVelocity.y;
    clampElfToBounds();
    updateElfPosition();
  }

  // --- Advance all sprite animations (rAF-driven, replaces setInterval) ---
  advanceElfSprite(now);
  advanceEnemySprites(now);

  if (isModalOpen) {
    requestAnimationFrame(updateEnemies);
    return;
  }

  if (gameState.missionFailed) {
    requestAnimationFrame(updateEnemies);
    return;
  }

  const level = gameState.currentLevel || 1;
  const playerTargetable = isPlayerTargetable();
  const playerX = elfPosition.x;
  const playerY = elfPosition.y;
  const castleX = getCastleAttackX();
  const castleY = clamp((GAME_BOUNDS.yMin + GAME_BOUNDS.yMax) / 2, GAME_BOUNDS.yMin, GAME_BOUNDS.yMax);
  const castleCommitX = getCastleCommitX();

  // Cache layout rects once per frame to avoid repeated getBoundingClientRect calls per enemy.
  const _elfRect = elfCharacter ? elfCharacter.getBoundingClientRect() : null;
  const _castleRect = castleEl ? castleEl.getBoundingClientRect() : null;

  for (const enemy of gameState.enemies) {
    if (enemy.dead) continue;

    const t = nowMs();

    // End forced attack animation lock based on time.
    if (enemy._forceAnimLock && enemy.attackAnimUntil && t >= enemy.attackAnimUntil) {
      enemy._forceAnimLock = false;
      enemy.attackAnimUntil = 0;
      if (!enemy.dead) startEnemyAnimation(enemy, 'Running');
    }

    // Targeting rules:
    // - While the player is targetable, enemies should attack the player first.
    // - If the player is NOT targetable (dead/resurrecting), enemies go for the castle.
    // - If an enemy reached the castle area while the player was dead (committed), it stays on the castle.
    if (!enemy.target) enemy.target = 'player';
    if (enemy.castleCommitted === undefined) enemy.castleCommitted = false;

    if (!playerTargetable) {
      enemy.target = 'castle';
      if (enemy.x <= castleCommitX) {
        enemy.castleCommitted = true;
      }
    } else {
      enemy.target = (enemy.castleLocked || enemy.castleCommitted) ? 'castle' : 'player';
    }

    // Decide target: player first; if player is dead (resurrecting), attack the castle.
    const targetX = enemy.target === 'player' ? playerX : castleX;
    const targetY = enemy.target === 'player' ? playerY : castleY;

    // Resolve any pending hit using the rAF clock (more reliable than setTimeout on some WebViews).
    if (enemy.pendingHitAt && t >= enemy.pendingHitAt) {
      const dmg = enemy.pendingHitDmg || 0;
      const target = enemy.pendingHitTarget || enemy.target;
      const playerDelayOk = !(enemy.playerChaseReadyAt && t < enemy.playerChaseReadyAt);
      const hitOk = target === 'player'
        ? (playerTargetable && playerDelayOk && isEnemyInAttackRange(enemy, 'player', playerX, playerY, _elfRect, _castleRect))
        : isEnemyInAttackRange(enemy, 'castle', castleX, castleY, _elfRect, _castleRect);

      enemy.pendingHitAt = 0;
      enemy.pendingHitDmg = 0;
      enemy.pendingHitTarget = 'player';

      if (hitOk && dmg > 0 && !enemy.dead && !gameState.missionFailed) {
        if (target === 'player') {
          damagePlayer(dmg);
        } else {
          enemy.castleLocked = true;
          damageCastle(dmg);
        }
      }
    }

    const dx = targetX - enemy.x;
    const dy = targetY - enemy.y;
    const dist = Math.max(0.001, Math.hypot(dx, dy));

    if (enemy.target === 'player') {
      const side = dx >= 0 ? 1 : -1;
      if (enemy.lastPlayerSide && enemy.lastPlayerSide !== side) {
        enemy.playerChaseReadyAt = t + 1500;
      }
      enemy.lastPlayerSide = side;
    }

    setEnemyFacing(enemy, dx);

    const speed = enemy.speed * getEnemySpeedMultiplier();

    let inRange = isEnemyInAttackRange(enemy, enemy.target, targetX, targetY, _elfRect, _castleRect);
    if (enemy.target === 'player' && enemy.playerChaseReadyAt && t < enemy.playerChaseReadyAt) {
      inRange = false;
    }

    // Move until within range
    if (!inRange) {
      enemy.x += (dx / dist) * speed;
      enemy.y += (dy / dist) * speed;
      enemy.y = clamp(enemy.y, GAME_BOUNDS.yMin, GAME_BOUNDS.yMax);

      if (enemy.element) {
        enemy.element.style.left = `${enemy.x}%`;
        enemy.element.style.bottom = `${enemy.y}%`;
      }

      // Keep running animation while moving
      if (enemy.currentAnimation !== 'Running' && !enemy._forceAnimLock) {
        startEnemyAnimation(enemy, 'Running');
      }
    } else {
      // In range: attack on cooldown
      if (!enemy.nextAttackAt) enemy.nextAttackAt = t + 200;
      if (t >= enemy.nextAttackAt) {
        enemy.nextAttackAt = t + getEnemyAttackCooldownMs(enemy.type);
        const dmg = getEnemyAttackDamage(enemy.type, level);

        enemy._forceAnimLock = true;
        startEnemyAnimation(enemy, 'Slashing');

        // Schedule the damage + animation unlock using the rAF clock.
        enemy.pendingHitAt = t + 260;
        enemy.pendingHitDmg = dmg;
        enemy.pendingHitTarget = enemy.target;
        enemy.attackAnimUntil = t + 900;
      }

      // Clamp enemy at the edge so it doesn't drift through the castle
      if (enemy.target === 'castle') {
        enemy.x = Math.max(enemy.x, GAME_BOUNDS.xMin);
        if (enemy.element) enemy.element.style.left = `${enemy.x}%`;
      }
    }
  }
  
  // Update projectiles
  updateProjectiles();

  // Check for powerup pickup/expiry
  checkPowerupPickup();
  
  requestAnimationFrame(updateEnemies);
}

function removeEnemy(enemyId) {
  const index = gameState.enemies.findIndex(e => e.id === enemyId);
  if (index === -1) return;
  
  const enemy = gameState.enemies[index];
  
  if (enemy.animationInterval) {
    clearInterval(enemy.animationInterval);
  }
  
  if (enemy.element && enemy.element.parentNode) {
    enemy.element.parentNode.removeChild(enemy.element);
  }
  
  gameState.enemies.splice(index, 1);

  if (
    waveState.active &&
    waveState.spawned >= waveState.toSpawn &&
    waveState.cleared >= waveState.toSpawn &&
    gameState.enemies.length === 0
  ) {
    completeWave();
  }
}

// Start enemy update loop
updateEnemies();

async function bootstrap() {
  initQuizClash();
  await loadProgress();
  await runSplashThenWelcome();
}

bootstrap().catch(() => {
  // Hard fallback: never get stuck on splash.
  setTimeout(() => setScreen('welcome'), 500);
});
