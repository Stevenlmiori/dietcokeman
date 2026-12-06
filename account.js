import {
  setFirebase, boardIdFromQuiz, cleanDisplay, displayProblem, submitCooldownLeft, markSubmitted,
  fetchBoard, renderLeaderboardPanel, initPages, refreshQuizLeaderboard
} from './leaderboards.js?v=20261205230709';

/* ===========================================================
   DietCokeMan Challenge: accounts (optional)

   Playing never needs an account. Signing in only does three things: keeps
   your best score per quiz and mode, puts you on that quiz's leaderboard, and
   gives you a small profile (username + optional bio).

   Firebase: Google sign-in, plus Firestore for the data. Everything is
   checked server-side by firestore.rules; this file is just the UI. If the
   config below is empty, or Firebase fails to load, this whole file quietly
   does nothing and the site behaves exactly as it did before accounts.

   Data
     users/{uid}                    { username, bio, created }
     usernames/{username}           { uid }            one doc per name = unique
     users/{uid}/bests/{board}      { board, slug, title, mode, best, total, at }
     boards/{board}/entries/{uid}   { username, best, total, at }

   `board` is `<scoreKey or slug>-<mode>`, the same key localStorage already
   uses, so each Line Game week and each mode gets its own leaderboard.
   =========================================================== */

// Public by design: a Firebase web config identifies the project, it does not
// grant access. Access is decided by firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyBWx2KzEx2UINGXYY397TZkX7xclQTC1Lw',
  // Our own domain, not dietcokeman-12f1e.firebaseapp.com, so Google's sign-in
  // screen names challenge.dietcokeman.com. The helper it needs is served
  // from /__/auth/ (see __/auth/README.md).
  authDomain: 'challenge.dietcokeman.com',
  projectId: 'dietcokeman-12f1e',
  appId: '1:76413971963:web:3f70772061749d0dc86f5e'
};

const SDK = 'https://www.gstatic.com/firebasejs/13.1.0/';
// Local testing against the Firebase emulators: open any page on localhost
// with ?emu=1 (run `npx firebase-tools emulators:start` first). Sticks for the
// tab's session so redirects between pages stay on the emulator.
const EMU = (location.hostname === 'localhost' || location.hostname === '127.0.0.1') && (() => {
  try {
    if (new URLSearchParams(location.search).has('emu')) sessionStorage.setItem('dcm-emu', '1');
    return sessionStorage.getItem('dcm-emu') === '1';
  } catch (e) { return new URLSearchParams(location.search).has('emu'); }
})();

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAME_RE = /^[a-z0-9_]{3,20}$/;
const BIO_MAX = 160;
const GOOGLE_G = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';

let fb = null;          // { auth, db, ...sdk functions } once loaded
let user = null;        // Firebase user, or null
let profile = null;     // users/{uid} data, or null when signed in without a username yet
let ready = false;      // first auth state has arrived
let pending = null;     // the run waiting to be saved, from the result card
const waiters = [];

/* ---------- boot ---------- */
async function load() {
  const configured = EMU || (firebaseConfig.apiKey && firebaseConfig.projectId);
  if (!configured) return;
  try {
    const [app, auth, fs] = await Promise.all([
      import(SDK + 'firebase-app.js'),
      import(SDK + 'firebase-auth.js'),
      import(SDK + 'firebase-firestore.js')
    ]);
    const cfg = EMU ? { apiKey: 'demo', authDomain: 'localhost', projectId: 'demo-dietcokeman', appId: 'demo' } : firebaseConfig;
    const a = app.initializeApp(cfg);
    // Auto-detect long polling: plain WebChannel stalls on some networks/VPNs/
    // iOS in-app browsers and then getDocs never resolves (Steven: quiz
    // leaderboard sat on "Still loading…" then "Couldn't load").
    const makeDb = () => fs.initializeFirestore(a, EMU ? undefined : {
      experimentalAutoDetectLongPolling: true
    });
    let db = makeDb();
    let resetting = null;
    async function resetDb() {
      // One reset at a time. terminate() drops the dead channel so the next
      // getDocs is not queued behind a zombie listen.
      if (resetting) return resetting;
      resetting = (async () => {
        try { await fs.terminate(db); } catch (e) { /* already gone */ }
        db = makeDb();
        fb.db = db;
        setFirebase(fb);
      })();
      try { await resetting; } finally { resetting = null; }
    }
    fb = {
      ...auth, ...fs,
      auth: auth.getAuth(a),
      get db() { return db; },
      set db(v) { db = v; },
      resetDb,
      // Public config bits leaderboards.js needs for the REST read fallback.
      projectId: cfg.projectId,
      apiKey: cfg.apiKey
    };
    if (EMU) {
      auth.connectAuthEmulator(fb.auth, 'http://localhost:9099', { disableWarnings: true });
      fs.connectFirestoreEmulator(fb.db, 'localhost', 8080);
      // Emulator-only test hook: sign in a fake Google user without the popup.
      window._acct = {
        fb,
        as: (sub, name) => auth.signInWithCredential(fb.auth, auth.GoogleAuthProvider.credential(
          JSON.stringify({ sub, email: sub + '@example.com', email_verified: true, name })))
      };
    }
    setFirebase(fb);
    initPages();
    document.documentElement.classList.add('has-accounts');
    // Auth often fires null once while restoring the session, then the real
    // user. Treating that null as "signed out" used to wipe the hub bests
    // cache mid-refresh (Steven: scores flicker on/off). Ignore the initial
    // null; only clear after a real user → signed-out transition.
    let authGen = 0;
    let seenUser = false;
    auth.onAuthStateChanged(fb.auth, async (u) => {
      const my = ++authGen;
      user = u;
      // On the hub, ask for the bests alongside the profile instead of after it.
      const bestsP = u && $('shelves') ? fetchBests(u.uid) : null;
      if (bestsP) bestsP.catch(() => {});
      let nextProfile = null;
      if (u) {
        try { nextProfile = await readProfile(u.uid); }
        catch (e) {
          console.warn(e);
          // Keep the previous profile on a flaky read so the top bar does not
          // bounce to "Set username" and bests do not disappear.
          if (settledUid === u.uid) nextProfile = profile;
        }
      }
      if (my !== authGen) return;
      profile = u ? nextProfile : null;
      ready = true;
      waiters.splice(0).forEach(f => f());
      settledUid = u ? u.uid : null;
      paintTopbar();
      if (pending) paintSave();
      if ($('profile')) paintProfilePage();
      if (u) {
        seenUser = true;
        paintBests(bestsP);
      } else if (seenUser) {
        clearBests();
      }
      // else: initial null while restoring — leave the cached hub scores up
    });
  } catch (e) {
    console.warn('Accounts unavailable:', e);
    lbUnavailable();
  }
}
/* If Firebase never loads (blocked, offline), the quiz page's leaderboard
   would say "Loading…" forever. Say so after 12s instead. */
function lbUnavailable() {
  const b = $('quizLbBody');
  if (b && /Loading/.test(b.textContent)) {
    b.innerHTML = '<p class="lb-empty">Couldn’t load the leaderboard. <button type="button" class="linkbtn" onclick="location.reload()">Reload</button></p>';
  }
}
setTimeout(() => { if (!fb) lbUnavailable(); }, 12000);
const whenReady = () => new Promise(r => ready ? r() : waiters.push(r));

async function readProfile(uid) {
  const get = fb.getDocFromServer || fb.getDoc;
  const s = await get(fb.doc(fb.db, 'users', uid));
  return s.exists() ? s.data() : null;
}

async function signIn() {
  // Emulator tests: window._emuUser = ['sub', 'Name'] makes the real buttons sign in without a popup.
  if (EMU && window._emuUser) { await window._acct.as(...window._emuUser); return true; }
  const p = new fb.GoogleAuthProvider();
  p.setCustomParameters({ prompt: 'select_account' });
  try { await fb.signInWithPopup(fb.auth, p); return true; }
  catch (e) {
    if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) return false;
    throw e;
  }
}

/* ---------- hub: your best on each card ----------
   Signed in with a profile, the hub shows your best score on every card.
   This hands the hub a map of board id -> { best, total } (or null when
   signed out); index.html draws it. Board ids are `<scoreKey|slug>-<mode>`.
   Waiting on Firebase (download, restore the sign-in, read the profile, read
   the bests) took a few seconds, so the hub first draws the bests it showed
   last time from localStorage, then swaps in the fresh ones. Signing out
   clears the copy. */
const BESTS_CACHE = 'dcm-bests-cache';
function sendBests(map) {
  window._dcmBests = map;
  window.dispatchEvent(new CustomEvent('dcm:bests', { detail: map }));
}
function clearBests() {
  try { localStorage.removeItem(BESTS_CACHE); } catch (e) {}
  sendBests(null);
}
if ($('shelves')) {
  try { const c = JSON.parse(localStorage.getItem(BESTS_CACHE) || 'null'); if (c && c.map) sendBests(c.map); } catch (e) {}
}
function restBestsFields(fields) {
  if (!fields) return {};
  const out = {};
  for (const [k, v] of Object.entries(fields)) {
    if ('integerValue' in v) out[k] = parseInt(v.integerValue, 10);
    else if ('doubleValue' in v) out[k] = v.doubleValue;
    else if ('stringValue' in v) out[k] = v.stringValue;
  }
  return out;
}
async function fetchBestsRest(uid) {
  if (!fb.projectId || !fb.apiKey || String(fb.projectId).startsWith('demo')) throw new Error('rest-unavailable');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(fb.projectId)}/databases/(default)/documents/users/${encodeURIComponent(uid)}/bests?pageSize=300&key=${encodeURIComponent(fb.apiKey)}`;
  const res = await fetch(url, { credentials: 'omit' });
  if (!res.ok) throw new Error('rest-' + res.status);
  const data = await res.json();
  const map = {};
  (data.documents || []).forEach((doc) => {
    const id = doc.name ? doc.name.split('/').pop() : '';
    const x = restBestsFields(doc.fields);
    if (id && x.best != null && x.total != null) map[id] = { best: x.best, total: x.total };
  });
  return map;
}
async function fetchBests(uid) {
  const get = fb.getDocsFromServer || fb.getDocs;
  const pull = async () => {
    const snap = await get(fb.collection(fb.db, 'users', uid, 'bests'));
    const map = {};
    snap.forEach(d => { const x = d.data(); map[d.id] = { best: x.best, total: x.total }; });
    return map;
  };
  try {
    return await pull();
  } catch (e1) {
    console.warn('fetchBests sdk', e1);
    if (typeof fb.resetDb === 'function') {
      try {
        await fb.resetDb();
        return await pull();
      } catch (e2) {
        console.warn('fetchBests sdk after reset', e2);
      }
    }
    return await fetchBestsRest(uid);
  }
}
async function paintBests(bestsP) {
  if (!$('shelves') || !user) return;
  // Card scores only need the uid. Do not wait on a username/profile — a
  // missing profile used to send null and erase the scores on refresh.
  let map;
  try {
    map = await (bestsP || fetchBests(user.uid));
  } catch (e) {
    console.warn(e);
    return;   // keep whatever is already on screen / in the cache
  }
  try { localStorage.setItem(BESTS_CACHE, JSON.stringify({ uid: user.uid, map })); } catch (e) {}
  sendBests(map);
}

/* ---------- top bar ---------- */
/* One quiet link: "Sign in" or your @name. Signing in happens right here, in
   a popup, and leaves you on the page you were on. Steven: clicking Sign in
   used to drop him on the profile page instead of back on the site. Only a
   brand-new account, which still needs a username, goes to the profile page,
   and it comes back here afterwards (?next=). @name goes to your profile. */
const here = () => (location.pathname.replace(/^.*\//, '') || 'index.html') + location.search;
let settledUid;          // uid whose profile has finished loading (null = signed out)

function paintTopbar() {
  const a = $('acct');
  if (!a) return;
  a.onclick = null;
  a.removeAttribute('aria-current');

  // A guest whose guest profile never got made is treated as signed out.
  if (!user || (user.isAnonymous && !profile)) {
    a.hidden = false;
    a.textContent = 'Sign in';
    a.href = 'profile.html?next=' + encodeURIComponent(here());
    a.onclick = async (e) => {
      e.preventDefault();
      let ok = false;
      try { ok = await signIn(); } catch (err) { console.warn(err); }
      if (!ok) return;
      for (let i = 0; i < 50 && !(user && settledUid === user.uid); i++) await new Promise(r => setTimeout(r, 100));
      afterTopbarSignIn();
    };
    return;
  }

  if (!profile) {
    a.hidden = false;
    a.textContent = 'Set username';
    a.href = 'profile.html?next=' + encodeURIComponent(here());
    return;
  }

  if (profile.guest === true) {
    const name = cleanDisplay(profile.displayName);
    if (name) {
      a.hidden = false;
      a.textContent = name;
      a.href = '#';
      a.onclick = (e) => e.preventDefault();
    } else {
      a.hidden = true;
    }
    return;
  }

  const uname = cleanName(profile.username);
  if (uname && NAME_RE.test(uname)) {
    a.hidden = false;
    a.textContent = '@' + uname;
    a.href = 'profile.html';
    return;
  }

  a.hidden = false;
  a.textContent = 'Set username';
  a.href = 'profile.html?next=' + encodeURIComponent(here());
}

// After a topbar sign-in: a new account goes to pick a username, then returns.
function afterTopbarSignIn() {
  if (user && !profile && !$('profile')) location.href = 'profile.html?next=' + encodeURIComponent(here());
}

// Only ever send people back to a page on this site.
function nextPage() {
  const n = new URLSearchParams(location.search).get('next') || '';
  return /^[a-z0-9_-]+\.html(\?[^\s]*)?$/i.test(n) && !n.startsWith('profile.html') ? n : '';
}

/* ---------- usernames ---------- */
function cleanName(raw) { return String(raw || '').trim().replace(/^@/, '').toLowerCase(); }
function nameProblem(n) {
  if (n.length < 3) return 'At least 3 characters.';
  if (n.length > 20) return '20 characters at most.';
  if (!NAME_RE.test(n)) return 'Letters, numbers and underscores only.';
  return '';
}

/* Claim a username, or move to a new one. The usernames/{name} doc is what
   makes names unique: creating one that exists fails in the rules. A rename
   also rewrites the name on every leaderboard row in the same batch. */
async function claimName(name, bio) {
  const uid = user.uid;
  const old = profile && profile.username;
  if (old === name) {
    await fb.setDoc(fb.doc(fb.db, 'users', uid), { username: name, bio, created: profile.created });
    profile = { ...profile, bio };
    return;
  }
  const taken = await fb.getDoc(fb.doc(fb.db, 'usernames', name));
  if (taken.exists()) { const err = new Error('taken'); err.code = 'taken'; throw err; }

  const b = fb.writeBatch(fb.db);
  b.set(fb.doc(fb.db, 'usernames', name), { uid });
  if (old) b.delete(fb.doc(fb.db, 'usernames', old));
  const created = profile ? profile.created : fb.serverTimestamp();
  b.set(fb.doc(fb.db, 'users', uid), { username: name, bio: bio || '', created });
  if (old) {
    const bests = await fb.getDocs(fb.collection(fb.db, 'users', uid, 'bests'));
    bests.forEach(d => b.update(fb.doc(fb.db, 'boards', d.id, 'entries', uid), { username: name }));
  }
  await b.commit();
  profile = await readProfile(uid);
}

/* ---------- scores ---------- */
const boardId = (r) => boardIdFromQuiz({ scoreKey: r.scoreKey, slug: r.slug }, r.mode);

function runBeats(prev, score, seconds) {
  if (!prev || prev.best == null) return true;
  if (score > prev.best) return true;
  if (score === prev.best) {
    const ps = prev.seconds != null ? prev.seconds : 1e9;
    return seconds < ps;
  }
  return false;
}

function entryForProfile() {
  const guest = !!(profile && profile.guest);
  const name = guest ? profile.displayName : profile.username;
  return guest
    ? { username: '', name, guest: true }
    : { username: profile.username, name, guest: false };
}

// Keep the best run (score, then time). Returns { best, isNew, seconds }.
async function saveRun(r) {
  const uid = user.uid, id = boardId(r);
  const seconds = r.seconds != null ? r.seconds : 0;
  const ref = fb.doc(fb.db, 'users', uid, 'bests', id);
  const s = await fb.getDoc(ref);
  const prev = s.exists() ? s.data() : null;
  if (!runBeats(prev, r.score, seconds)) {
    return { best: prev.best, seconds: prev.seconds, isNew: false };
  }
  const at = fb.serverTimestamp();
  const b = fb.writeBatch(fb.db);
  b.set(ref, {
    board: id, slug: r.slug, title: r.title, mode: r.mode,
    best: r.score, total: r.total, seconds, at
  });
  b.set(fb.doc(fb.db, 'boards', id, 'entries', uid), {
    ...entryForProfile(), best: r.score, total: r.total, seconds, at
  });
  await b.commit();
  refreshQuizLeaderboard();
  return { best: r.score, seconds, isNew: prev != null };
}

async function ensureGuest(displayName) {
  if (!user) {
    const cred = await fb.signInAnonymously(fb.auth);
    user = cred.user;
  }
  if (!profile || !profile.guest) {
    await fb.setDoc(fb.doc(fb.db, 'users', user.uid), {
      displayName, guest: true, created: fb.serverTimestamp()
    });
    profile = { displayName, guest: true };
    paintTopbar();
  }
}

/* Bests earned before signing in live in localStorage. The first time a
   profile is made, carry them up so nothing already won is lost. */
async function importLocalBests() {
  const qs = window.QUIZZES || [];
  for (const q of qs) {
    const total = q.groups.reduce((a, g) => a + g.items.length, 0);
    for (const mode of (q.modes || ['timed', 'chill'])) {
      const key = 'dcm-best-' + (q.scoreKey || q.slug) + '-' + mode;
      let v = 0, seconds = 0;
      try {
        v = parseInt(localStorage.getItem(key) || '0', 10) || 0;
        const sec = parseInt(localStorage.getItem(key + '-sec') || '', 10);
        if (Number.isFinite(sec) && sec >= 0) seconds = sec;
      } catch (e) {}
      if (v > 0) await saveRun({
        slug: q.slug, scoreKey: q.scoreKey || q.slug, title: q.title, mode,
        score: Math.min(v, total), total, seconds
      });
    }
  }
}

/* ---------- result card ---------- */
let dismissed = false;   // "Not now" holds for the rest of this visit

window.addEventListener('dcm:end', async (e) => {
  pending = e.detail;
  if (!fb) return;
  await whenReady();
  paintSave();
});

function box() { return $('acctBox'); }

async function paintSave() {
  const el = box();
  if (!el || !pending) return;
  // The profile read can fail on a bad connection; try once more before
  // deciding this person has no profile.
  if (user && !profile) {
    try { profile = await readProfile(user.uid); } catch (e) { console.warn(e); }
  }
  /* A guest sign-in with no guest profile (their first save was cut off, or
     the profile read failed) used to get the Google "Pick a username" form,
     which a guest can never pass: "Couldn't save that" after every game.
     They get the name form instead, and ensureGuest() finishes the profile. */
  const needsName = !user || (user.isAnonymous && !(profile && profile.guest));
  if (needsName) {
    if (dismissed) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = `
      <form class="acct-card" id="acctGuest" autocomplete="off">
        <h3>Post to the leaderboard</h3>
        <p>Type a name. No account needed. Higher score wins; same score, faster time wins.</p>
        <label class="fld lb-name-fld">
          <span>Display name</span>
          <input id="acctGuestName" maxlength="20" placeholder="Your name"
            autocapitalize="words" autocorrect="off" spellcheck="false" aria-label="Display name"
            autocomplete="off">
        </label>
        <p class="acct-err" id="acctErr" hidden></p>
        <button class="btn" type="submit" id="acctGuestGo">Save my score</button>
        <button type="button" class="gbtn" id="acctGo">${GOOGLE_G}<span>Continue with Google</span></button>
        <button type="button" class="linkbtn" id="acctNo">Not now</button>
      </form>`;
    $('acctNo').onclick = () => { dismissed = true; el.hidden = true; };
    $('acctGo').onclick = async (e) => {
      e.preventDefault();
      $('acctGo').disabled = true;
      try { await signIn(); }
      catch (err) { showErr('Sign-in didn’t go through. Try again?'); console.warn(err); }
      finally { const g = $('acctGo'); if (g) g.disabled = false; }
    };
    const guestInput = $('acctGuestName');
    setTimeout(() => guestInput && guestInput.focus({ preventScroll: true }), 50);
    guestInput.oninput = () => showErr('');
    $('acctGuest').onsubmit = async (e) => {
      e.preventDefault();
      const name = cleanDisplay(guestInput.value);
      const bad = displayProblem(name);
      if (bad) { showErr(bad); return; }
      const wait = submitCooldownLeft();
      if (wait > 0) {
        showErr(`Give it ${Math.ceil(wait / 1000)}s before posting again.`);
        return;
      }
      $('acctGuestGo').disabled = true;
      try {
        await ensureGuest(name);
        paintSaved(el);
      } catch (err) {
        showErr('Couldn’t save that. Try again?');
        console.warn(err);
        $('acctGuestGo').disabled = false;
      }
    };
    return;
  }
  el.hidden = false;
  if (!profile) { paintPickName(el); return; }
  paintSaved(el);
}

function showErr(msg) {
  const p = $('acctErr');
  if (!p) return;
  p.textContent = msg;
  p.hidden = !msg;
}

function paintPickName(el) {
  el.innerHTML = `
    <form class="acct-card" id="acctName" autocomplete="off">
      <h3>Pick a username</h3>
      <p>It’s how you’ll show up on the leaderboards.</p>
      <label class="at"><span>@</span><input id="acctUser" maxlength="20" placeholder="username"
        autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Username"></label>
      <p class="acct-err" id="acctErr" hidden></p>
      <button class="btn" type="submit" id="acctSave">Save my score</button>
      <button type="button" class="linkbtn" id="acctOut">Use a different account</button>
    </form>`;
  const input = $('acctUser');
  const suggestion = cleanName((user.displayName || '').split(' ')[0]).replace(/[^a-z0-9_]/g, '');
  if (suggestion.length >= 3) input.value = suggestion;
  setTimeout(() => input.focus({ preventScroll: true }), 50);
  input.oninput = () => showErr('');
  $('acctOut').onclick = () => fb.signOut(fb.auth);
  $('acctName').onsubmit = async (e) => {
    e.preventDefault();
    const name = cleanName(input.value);
    const bad = nameProblem(name);
    if (bad) { showErr(bad); return; }
    $('acctSave').disabled = true;
    try {
      await claimName(name, '');
      await importLocalBests();
      paintTopbar();
      paintSaved(el);
    } catch (err) {
      showErr(err.code === 'taken' ? '@' + name + ' is taken. Try another.' : 'Couldn’t save that. Try again?');
      if (err.code !== 'taken') console.warn(err);
      const s = $('acctSave'); if (s) s.disabled = false;
    }
  };
}

async function paintSaved(el) {
  const r = pending;
  el.innerHTML = `<div class="acct-card saved"><p class="acct-line">Saving…</p></div>`;
  let res;
  try {
    res = await saveRun(r);
  } catch (err) {
    // One quiet retry: most failures here are a dropped connection.
    console.warn(err);
    try { await new Promise(ok => setTimeout(ok, 1500)); res = await saveRun(r); }
    catch (err2) {
      console.warn(err2);
      el.innerHTML = `<div class="acct-card saved"><p class="acct-line">Couldn’t save this one. Your score is still on this device.</p>
        <button class="btn" type="button" id="acctRetry">Try again</button></div>`;
      $('acctRetry').onclick = () => paintSaved(el);
      return;
    }
  }
  markSubmitted();
  try {
    const rows = await fetchBoard(boardId(r), 10);
    const me = user.uid;
    const who = profile.guest
      ? esc(cleanDisplay(profile.displayName) || 'Guest')
      : (profile.username ? '@' + esc(cleanName(profile.username)) : 'You');
    const line = res.isNew
      ? `New best for <b>${who}</b>`
      : `Posted for <b>${who}</b>`;
    el.innerHTML = `
      <div class="acct-card saved">
        <p class="acct-line">${line}</p>
        ${renderLeaderboardPanel(rows, { mode: r.mode, meUid: me, sub: false })}
      </div>`;
  } catch (err) {
    // Saved fine; only the board didn't load. Don't call that a failed save.
    console.warn(err);
    el.innerHTML = `<div class="acct-card saved"><p class="acct-line">Saved. <a href="leaderboard.html">See the leaderboards</a></p></div>`;
  }
}

/* ---------- profile page ---------- */
async function paintProfilePage() {
  const root = $('profile');
  const wanted = cleanName(new URLSearchParams(location.search).get('u'));
  if (wanted) return paintPublic(root, wanted);
  // Signed in with a username already, and sent here only to sign in: go back.
  if (user && profile && nextPage()) { location.replace(nextPage()); return; }
  if (!user) {
    root.innerHTML = `
      <div class="pf-empty">
        <h1>Your profile</h1>
        <p>Sign in to keep your best scores and show up on the leaderboards.</p>
        <button type="button" class="gbtn" id="pfGo">${GOOGLE_G}<span>Continue with Google</span></button>
        <p class="acct-err" id="acctErr" hidden></p>
      </div>`;
    $('pfGo').onclick = async () => {
      try { await signIn(); } catch (e) { showErr('Sign-in didn’t go through. Try again?'); console.warn(e); }
    };
    return;
  }
  paintEdit(root);
}

async function paintPublic(root, name) {
  root.innerHTML = '<p class="pf-loading">Loading…</p>';
  try {
    const n = await fb.getDoc(fb.doc(fb.db, 'usernames', name));
    if (!n.exists()) { root.innerHTML = `<div class="pf-empty"><h1>@${esc(name)}</h1><p>No one goes by that name.</p></div>`; return; }
    const uid = n.data().uid;
    const [p, bests] = await Promise.all([
      fb.getDoc(fb.doc(fb.db, 'users', uid)),
      fb.getDocs(fb.collection(fb.db, 'users', uid, 'bests'))
    ]);
    const pd = p.data() || {};
    const mine = user && user.uid === uid;
    document.title = '@' + pd.username + ' · DietCokeMan Challenge';
    root.innerHTML = `
      <header class="pf-head">
        <h1>@${esc(pd.username)}</h1>
        ${pd.bio ? `<p class="pf-bio">${esc(pd.bio)}</p>` : ''}
        ${mine ? '<a class="ghost" href="profile.html">Edit profile</a>' : ''}
      </header>
      ${bestsTable(bests)}`;
  } catch (e) {
    console.warn(e);
    root.innerHTML = '<div class="pf-empty"><p>Couldn’t load this profile.</p></div>';
  }
}

function bestsTable(snap) {
  const rows = snap.docs.map(d => d.data()).sort((a, b) => a.title.localeCompare(b.title) || a.mode.localeCompare(b.mode));
  if (!rows.length) return '<p class="pf-none">No scores saved yet.</p>';
  return `<section class="pf-bests"><h2>Best scores</h2><ul>${rows.map(r => `
    <li>
      <a href="play.html?q=${encodeURIComponent(r.slug)}">${esc(r.title)}</a>
      <span class="pf-mode">${r.mode === 'timed' ? 'Timed' : 'No pressure'}</span>
      <span class="pf-sc">${r.best}<small>/${r.total}</small></span>
    </li>`).join('')}</ul></section>`;
}

async function paintEdit(root) {
  const bests = await fb.getDocs(fb.collection(fb.db, 'users', user.uid, 'bests'));
  const p = profile || { username: '', bio: '' };
  root.innerHTML = `
    <form class="pf-edit" id="pfForm" autocomplete="off">
      <h1>${profile ? 'Your profile' : 'Pick a username'}</h1>
      <label class="fld"><span>Username</span>
        <span class="at"><span>@</span><input id="pfUser" maxlength="20" value="${esc(p.username)}"
          autocapitalize="off" autocorrect="off" spellcheck="false"></span></label>
      <label class="fld"><span>Bio <i>optional</i></span>
        <textarea id="pfBio" maxlength="${BIO_MAX}" rows="3" placeholder="A line about you">${esc(p.bio || '')}</textarea>
        <small id="pfCount"></small></label>
      <p class="acct-err" id="acctErr" hidden></p>
      <div class="pf-actions">
        <button class="btn" type="submit" id="pfSave">Save</button>
        ${profile ? `<a class="ghost" href="profile.html?u=${encodeURIComponent(p.username)}">View public profile</a>` : ''}
      </div>
    </form>
    ${profile ? bestsTable(bests) : ''}
    <p class="pf-out"><button type="button" class="linkbtn" id="pfOut">Sign out</button></p>`;
  const bio = $('pfBio'), count = $('pfCount');
  const tick = () => { count.textContent = bio.value.length + '/' + BIO_MAX; };
  bio.oninput = tick; tick();
  $('pfUser').oninput = () => showErr('');
  $('pfOut').onclick = () => fb.signOut(fb.auth);
  $('pfForm').onsubmit = async (e) => {
    e.preventDefault();
    const name = cleanName($('pfUser').value);
    const bad = nameProblem(name);
    if (bad) { showErr(bad); return; }
    const first = !profile;
    $('pfSave').disabled = true;
    try {
      await claimName(name, bio.value.trim().slice(0, BIO_MAX));
      if (first) await importLocalBests();
      paintTopbar();
      if (first && nextPage()) { location.replace(nextPage()); return; }
      const s = $('pfSave');
      s.textContent = 'Saved';
      setTimeout(() => paintEdit(root), 900);
    } catch (err) {
      showErr(err.code === 'taken' ? '@' + name + ' is taken. Try another.' : 'Couldn’t save that. Try again?');
      if (err.code !== 'taken') console.warn(err);
      $('pfSave').disabled = false;
    }
  };
}

load();

// Sticky bars: transparent at rest, backdrop only once something scrolls under them.
(function () {
  function stick() {
    var y = window.scrollY > 2;
    var tb = document.querySelector('.topbar'); if (tb) tb.classList.toggle('stuck', y);
    var h = document.querySelector('.hud');
    if (h) { var under = y && h.getBoundingClientRect().top <= 1; h.classList.toggle('stuck', under); if (tb && under) tb.classList.remove('stuck'); }
  }
  window.addEventListener('scroll', stick, { passive: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stick); else stick();
})();
