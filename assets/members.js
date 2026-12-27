/* MW Photo Tours · expedition members (Supabase)
 *
 * Loaded by every expedition page. It adds, without changing the page's own code:
 *  • "Your name" on the code screen. Code + name joins the expedition; on any other browser or phone the
 *    same code + name opens it again with the traveler's lists and field progress restored.
 *  • Progress sync: the page keeps its lists in localStorage ("mw-tour-<slug>-check/-field/-seen");
 *    every change is saved to Supabase, and merged back on the next device.
 * If Supabase can't be reached (no signal in the park) or the expedition isn't connected yet, the page
 * simply works as before with its code.
 */
(() => {
const CFG = {
  url: 'https://uiydebfzuxnxjqcnrylv.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpeWRlYmZ6dXhueGpxY25yeWx2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExNzY2MjksImV4cCI6MjEwNjc1MjYyOX0.JwQ2bAjMrZZCnhFq79V8W5lnzcNz-zpf8IW6xFC4Mko',
};
const LIB = '/assets/vendor/supabase-js-2.118.0.js';   // a fixed copy in the site, not a CDN version that updates itself
const BUCKET = 'tour-photos';

const vaultEl = document.getElementById('vault');
let SLUG = null; try { SLUG = JSON.parse(vaultEl.textContent).slug; } catch (e) {}
if (!SLUG) return;
const AS = window.MW_AS || null;   // Matan looking at a traveler's view (read only), see viewas.js
const KEY = 'mw-tour-' + SLUG, PARTS = ['check', 'field', 'seen', 'flights'], ME = KEY + '-member', NAME = 'mw-tour-name';

// ---------- storage helpers (raw, so our own writes don't trigger a save) ----------
const raw = { get: Storage.prototype.getItem, set: Storage.prototype.setItem };
const ls = {
  get: k => { try { return raw.get.call(localStorage, k); } catch (e) { return null; } },
  set: (k, v) => { try { raw.set.call(localStorage, k, v); } catch (e) {} },
};
const norm = c => String(c || '').toUpperCase().replace(/[\s\-–_.]/g, '');
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const timeout = (p, ms) => Promise.race([p, wait(ms).then(() => { throw new Error('timeout'); })]);
let member = null; try { member = JSON.parse(ls.get(ME) || 'null'); } catch (e) {}

// ---------- words ----------
const T = {
  he: { signedIn: 'מחוברים בשם', notYou: 'לא אתם? יציאה', whoIs: n => `מחוברים בשם ${n}`, name: 'שם', namePh: 'שם', needName: 'הקלידו את השם שלכם.', notListed: 'השם הזה לא ברשימת המטיילים של המסע. נסו שם פרטי, שם משפחה או שם מלא.', ambiguous: 'יש יותר ממטייל אחד בשם הזה. הוסיפו גם את שם המשפחה.', again: 'הקלידו שוב את השם ואת הקוד.', needSignal: 'בכניסה הראשונה צריך חיבור לאינטרנט. נסו שוב כשיש קליטה.', notOpen: 'המסע הזה עוד לא נפתח למטיילים.', newCode: 'קוד המסע השתנה. הקלידו את השם ואת הקוד החדש.', busy: 'פותחים…', wrong: 'הקוד לא תואם. בדקו אותו בהודעה ונסו שוב.',
        many: 'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.', nameHint: 'באותו קוד ושם תוכלו להיכנס מכל טלפון או מחשב.',
        photos: 'תמונות הקבוצה', add: 'הוספת תמונה', adding: 'מעלים…', none: 'עדיין אין תמונות. אולי שלכם תהיה הראשונה?', you: 'אתם',
        del: 'מחיקה', delQ: 'למחוק את התמונה?', close: 'סגירה', prev: 'הקודמת', next: 'הבאה', failed: 'ההעלאה לא הצליחה. נסו שוב כשיש קליטה.',
        offline: 'אין חיבור כרגע. התמונות יופיעו כשתחזור הקליטה.', added: 'התמונה נוספה לקבוצה', yours: 'הצילום שלכם', others: 'צילומים של אחרים', othersN: n => n === 1 ? 'צילום 1' : `${n} צילומים`, fromOne: n => `תמונה מ-${n}`, fromN: n => n === 1 ? 'תמונה 1 מהקבוצה' : `${n} תמונות מהקבוצה`, plusN: n => `עוד ${n} מהקבוצה`, replace: 'החלפה', replaced: 'הצילום שלכם הוחלף', codeChanged: 'קוד המסע השתנה. צאו והיכנסו שוב עם הקוד החדש.', asView: n => `צפייה בתור ${n} · קריאה בלבד`, asOwn: 'הטיסות האישיות', asGroup: 'טיסות הקבוצה: השם לא זוהה ברשימת הטיסות', asClose: 'סגירה', asLoading: 'טוענים את התצוגה של המטייל…', asSignIn: 'התחברו קודם לעמוד הניהול באותו דפדפן.', asMissing: 'המטייל הזה כבר לא במסע.', asFail: 'לא הצלחנו לטעון את התצוגה.', joinFirst: 'הוסיפו את השם שלכם כדי לראות ולשתף את תמונות הקבוצה.', whoTitle: 'מה השם שלכם?', whoText: 'כך הקבוצה תדע מי צילם. פעם אחת בלבד במכשיר הזה.', go: 'המשך', joined: 'מעולה! עכשיו לחצו על + כדי להוסיף תמונה.', notReady: 'שיתוף תמונות עוד לא הופעל במסע הזה.', tryLater: 'לא הצלחנו להתחבר. נסו שוב כשיש קליטה.', of: (a, b) => `${a} מתוך ${b}` },
  en: { signedIn: 'Signed in as', notYou: 'Not you? Sign out', whoIs: n => `Signed in as ${n}`, name: 'Name', namePh: 'Name', needName: 'Type your name.', notListed: "That name isn't on this expedition's traveler list. Try your first name, last name or full name.", ambiguous: 'More than one traveler has that name. Add your last name too.', again: 'Please enter your name and the code again.', needSignal: 'The first sign-in needs a connection. Try again when you have signal.', notOpen: 'This expedition isn’t open to travelers yet.', newCode: 'The expedition code has changed. Enter your name and the new code.', busy: 'Opening…', wrong: "That code doesn't match. Check it in the message and try again.",
        many: 'Too many tries. Please wait a few minutes.', nameHint: 'With the same code and name you can open it on any phone or computer.',
        photos: 'Group photos', add: 'Add photo', adding: 'Uploading…', none: 'No photos yet. Yours could be the first.', you: 'You',
        del: 'Delete', delQ: 'Delete this photo?', close: 'Close', prev: 'Previous', next: 'Next', failed: "The upload didn't work. Try again when you have signal.",
        offline: "You're offline. Photos will appear when you have signal again.", added: 'Photo added for the group', yours: 'Your shot', others: 'Others’ shots', othersN: n => n === 1 ? '1 shot' : `${n} shots`, fromOne: n => `Photo from ${n}`, fromN: n => n === 1 ? '1 photo from the group' : `${n} photos from the group`, plusN: n => `+${n} from the group`, replace: 'Replace', replaced: 'Your shot was replaced', codeChanged: 'The expedition code has changed. Switch expedition and enter the new code.', asView: n => `Viewing as ${n} · read only`, asOwn: 'their own flights', asGroup: 'group flights: name not found among the personal flights', asClose: 'Close', asLoading: 'Loading the traveler’s view…', asSignIn: 'Sign in to the admin page in this browser first.', asMissing: 'This traveler is no longer on the expedition.', asFail: 'Couldn’t load the traveler’s view.', joinFirst: 'Add your name to see and share the group’s photos.', whoTitle: 'What’s your name?', whoText: 'So the group knows who took each photo. Only once on this device.', go: 'Continue', joined: 'You’re in. Now tap + to add a photo.', notReady: 'Photo sharing isn’t switched on for this expedition yet.', tryLater: 'Couldn’t connect. Please try again when you have signal.', of: (a, b) => `${a} of ${b}` },
};
const W = () => T[(document.documentElement.lang || 'he').startsWith('en') ? 'en' : 'he'];

// ---------- Supabase ----------
let sb = null, readyP = null;
function ready() {
  if (readyP) return readyP;
  readyP = new Promise((res, rej) => {
    const go = () => {
      try {
        sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: AS ? 'mw-admin-session' : 'mw-tours-session' } });
        res(sb);
      } catch (e) { rej(e); }
    };
    if (window.supabase && window.supabase.createClient) return go();
    const s = document.createElement('script'); s.src = LIB; s.async = true; s.onload = go; s.onerror = () => { readyP = null; rej(new Error('lib')); };
    document.head.appendChild(s);
  });
  return readyP;
}
// every browser gets its own silent session; joining links it to the traveler
async function session() {
  await ready();
  const { data } = await sb.auth.getSession();
  if (data && data.session) return data.session;
  const r = await sb.auth.signInAnonymously();
  if (r.error) throw r.error;
  return r.data.session;
}
async function rpc(fn, args) {
  const { data, error } = await sb.rpc(fn, args);
  if (error) throw error;
  return data;
}

// ---------- progress: merge, apply, save ----------
const obj = x => x && typeof x === 'object' && !Array.isArray(x);
function mergeVal(server, local) {
  if (server == null) return local; if (local == null) return server;
  try {
    const a = JSON.parse(server), b = JSON.parse(local);
    const deep = (x, y) => { const r = { ...x }; for (const [k, v] of Object.entries(y)) r[k] = obj(v) && obj(r[k]) ? deep(r[k], v) : (v || r[k]); return r; };
    if (obj(a) && obj(b)) return JSON.stringify(deep(a, b));
  } catch (e) {}
  return local;
}
// the lists, field marks and flights on this browser belong to one traveler. When someone else signs in here,
// they start clean (their own saved state comes from the server) instead of taking over the last person's data.
const OWNER = KEY + '-owner';
function adopt(id, wasMine) {
  const owner = ls.get(OWNER);
  if (owner !== String(id) && !(owner == null && wasMine)) PARTS.forEach(p => { try { localStorage.removeItem(KEY + '-' + p); } catch (e) {} });
  ls.set(OWNER, String(id));
}
const collect = () => { const o = {}; PARTS.forEach(p => { const v = ls.get(KEY + '-' + p); if (v != null) o[p] = v; }); return o; };
function applyState(state) {
  let changed = false;
  for (const p of PARTS) {
    const local = ls.get(KEY + '-' + p), v = mergeVal(state && state[p] != null ? String(state[p]) : null, local);
    if (v != null && v !== local) { ls.set(KEY + '-' + p, v); changed = true; }
  }
  return changed;
}
let saveT = 0;
async function save() {
  if (!member || AS) return;
  try { await session(); await rpc('save_progress', { p_slug: SLUG, p_state: collect() }); } catch (e) {}
}
// the page saves through localStorage: notice its own lists changing
Storage.prototype.setItem = function (k, v) {
  raw.set.call(this, k, v);
  if (this === localStorage && member && !AS && typeof k === 'string' && k.startsWith(KEY + '-') && PARTS.includes(k.slice(KEY.length + 1))) {
    clearTimeout(saveT); saveT = setTimeout(save, 1200);
  }
};
addEventListener('online', () => { if (member) save(); });

const gateOpen = () => { const g = $('#gate'); return !!g && !g.hidden; };
// reload once so the page opens with the code and reads the restored lists (it reads them at start)
function reopen() {
  const flag = 'mw-reopen-' + SLUG, last = +sessionStorage.getItem(flag) || 0;
  if (Date.now() - last < 15000) return false;
  sessionStorage.setItem(flag, String(Date.now())); location.reload(); return true;
}

// The traveler's name comes first: it is how each traveler is known (and later, their own route).
// ---------- the code screen: code + name ----------
let bypass = false;
function mountGate() {
  const form = $('#gate-form'), code = $('#code');
  if (!form || !code || $('#mw-name')) return;
  const w = W();
  const lab = document.createElement('label'); lab.htmlFor = 'mw-name'; lab.id = 'mw-name-l'; lab.textContent = w.name;
  const inp = document.createElement('input');
  Object.assign(inp, { id: 'mw-name', name: 'name', type: 'text', autocomplete: 'name', spellcheck: false, placeholder: w.namePh, value: ls.get(NAME) || '' });
  inp.setAttribute('autocapitalize', 'words'); inp.className = 'mw-name';
  const first = form.querySelector('label[for="code"]');
  form.insertBefore(inp, first); form.insertBefore(lab, inp);
  { const why = sessionStorage.getItem('mw-relock-' + SLUG), err = $('#gate-err');
    if (why && err) { err.textContent = w[why] || w.again; sessionStorage.removeItem('mw-relock-' + SLUG); (inp.value ? code : inp).focus(); } }

  form.addEventListener('submit', async e => {
    if (bypass) { bypass = false; return; }               // let the page open it with the key
    e.preventDefault(); e.stopImmediatePropagation();
    const err = $('#gate-err'), btn = $('#gate-btn'), label = btn.firstElementChild, w = W();
    const local = () => { const n = inp.value.trim(); if (n) ls.set(NAME, n); bypass = true; form.requestSubmit(); };   // no Supabase: the page tries the code itself
    if (!norm(code.value)) return local();
    const name = inp.value.trim().replace(/\s+/g, ' ');
    if (!name) { err.textContent = w.needName; inp.focus(); return; }
    btn.disabled = true; const was = label.textContent; label.textContent = w.busy; err.textContent = '';
    try {
      await timeout(session(), 9000);
      const r = await timeout(rpc('join_tour', { p_slug: SLUG, p_code: code.value, p_name: name }), 9000);
      if (r && r.error) {
        btn.disabled = false; label.textContent = was;
        const nameErr = { bad_name: w.needName, name_not_listed: w.notListed, name_ambiguous: w.ambiguous }[r.error];
        err.textContent = r.error === 'too_many_attempts' ? w.many : r.error === 'tour_not_ready' ? w.notOpen : nameErr || w.wrong;
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); (nameErr ? inp : code).select();
        return;
      }
      ls.set(NAME, name);
      adopt(r.member_id, false);
      member = { id: r.member_id, name: r.name }; ls.set(ME, JSON.stringify(member)); viewer = true;
      applyState(r.state);
      ls.set(KEY + '-code', norm(r.secret));
      await save();
      sessionStorage.removeItem('mw-reopen-' + SLUG);
      if (!reopen()) { code.value = r.secret; local(); whoBadge(); }
    } catch (ex) {
      // the name is checked on the server, so the first sign-in needs a connection
      btn.disabled = false; label.textContent = was;
      const why = String((ex && (ex.message || ex.error_description || ex.code)) || '').slice(0, 120);
      err.textContent = !navigator.onLine ? w.needSignal : w.tryLater + (why && why !== 'timeout' ? ' (' + why + ')' : '');
    }
  }, true);
}


// already joined on this browser: open straight away and bring the latest lists
async function resume() {
  try {
    await timeout(session(), 9000);
    const r = await timeout(rpc('resume_tour', { p_slug: SLUG }), 9000);
    const code = ls.get(KEY + '-code');
    if (!r && code) {
      // opened here without being registered (e.g. before names were asked, or offline): join with the saved name,
      // and if that isn't possible, back to the name + code screen
      const j = ls.get(NAME) ? await rpc('join_tour', { p_slug: SLUG, p_code: code, p_name: ls.get(NAME) }) : null;
      if (j && !j.error) {
        adopt(j.member_id, member && member.id === j.member_id);
        member = { id: j.member_id, name: j.name }; ls.set(ME, JSON.stringify(member)); viewer = true;
        if (applyState(j.state) || !gateOpen()) { await save(); return reopen(); }   // reopen with their lists and their own flights
        save(); whoBadge(); return;
      }
      const why = { name_not_listed: 'notListed', name_ambiguous: 'ambiguous', wrong_code: 'newCode', tour_not_ready: 'notOpen', too_many_attempts: 'many' };
      return relock(j ? why[j.error] || 'again' : 'again');
    }
    if (!r) {
      if (member) { member = null; ls.set(ME, 'null'); }
      whoBadge();
      await viewWithCode();                     // expedition not connected yet: the page works on this device only
      return;
    }
    const before = (member && member.name) || '';
    adopt(r.member_id, !!member && member.id === r.member_id);
    member = { id: r.member_id, name: r.name }; ls.set(ME, JSON.stringify(member)); viewer = true;
    const changed = applyState(r.state) || (before !== r.name && !gateOpen());   // a new name can mean their own flights
    const codeNow = norm(ls.get(KEY + '-code')), key = norm(r.secret);
    if (key && codeNow !== key) { ls.set(KEY + '-code', key); if (gateOpen() || changed) return reopen(); }
    if (changed) return reopen();
    save(); whoBadge();
      } catch (e) {
    // a registered traveler carries on offline; a browser that was never registered goes back to the name + code screen
    if (!member && navigator.onLine && ls.get(KEY + '-code')) return relock('again');
      }
}
// close the expedition on this browser and show the name + code screen (the traveler's lists stay on the device)
function relock(why) {
  const flag = 'mw-relocked-' + SLUG;
  if (Date.now() - (+sessionStorage.getItem(flag) || 0) < 15000) return;
  sessionStorage.setItem(flag, String(Date.now())); sessionStorage.setItem('mw-relock-' + SLUG, why);
  localStorage.removeItem(KEY + '-code'); localStorage.removeItem(KEY + '-viewer'); localStorage.removeItem(ME);
  location.replace(location.pathname + location.search);
}
// anyone who has the expedition open (its code is saved here) may look at the group's shots
let viewer = false;
async function viewWithCode() {
  const code = ls.get(KEY + '-code'); if (!code) return;
  if (ls.get(KEY + '-viewer') === norm(code)) { viewer = true; return; }
  try {
    const r = await rpc('view_tour', { p_slug: SLUG, p_code: code });
    if (r && r.ok) { viewer = true; ls.set(KEY + '-viewer', norm(code)); }
  } catch (e) {}
}

// Photo sharing on the cards was removed on 27.12.2026 (uploads, group shots, the gold dots).

// ---------- look ----------
const css = `
#mw-who{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px 0 3px;border-radius:64px;border:1px solid rgba(254,251,241,.28);background:rgba(10,9,8,.35);color:#FEFBF1;font:600 12px/1 inherit;font-family:inherit;cursor:pointer;max-width:150px}
#mw-who i{flex:none;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#F4AF56,#B9875F);color:#0A0908;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:700;letter-spacing:.02em}
#mw-who span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:560px){#mw-who{padding:0 2px;width:32px;justify-content:center}#mw-who span{display:none}}
#mw-whopop{position:fixed;z-index:80;top:calc(58px + env(safe-area-inset-top));inset-inline-end:14px;display:grid;gap:4px;min-width:220px;max-width:calc(100vw - 28px);padding:16px 18px;border-radius:18px;background:rgba(16,14,12,.97);border:1px solid rgba(254,251,241,.16);box-shadow:0 18px 50px rgba(0,0,0,.5);color:#F4F4F4;font-family:inherit}
#mw-whopop small{font-size:12px;color:rgba(244,244,244,.6)}
#mw-whopop b{font-size:16px;color:#FEFBF1}
#mw-whopop button{margin-top:10px;justify-self:start;min-height:38px;padding:0 16px;border-radius:64px;border:1px solid rgba(240,138,122,.5);background:none;color:#F7B2A6;font:600 13px/1 inherit;font-family:inherit;cursor:pointer}

.gate-form .mw-name{width:100%;height:54px;border-radius:64px;border:1px solid rgba(254,251,241,.32);background:rgba(10,9,8,.45);text-align:center;font:600 17px/1 "MW Hebrew","MW Sans","Google Sans",Arial,sans-serif;letter-spacing:0;text-transform:none;color:#FEFBF1;transition:border-color .3s}
.gate-form .mw-name::placeholder{color:rgba(254,251,241,.3);font-weight:400;letter-spacing:0;text-transform:none}
.gate-form .mw-name:focus{outline:none;border-color:#F4AF56}
/* the code screen: never wider than the window, and the contour lines stay behind it while it scrolls */
#gate{overflow-x:hidden}
#gate::before{height:var(--mw-gh,100%);bottom:auto}
#gate{padding-block:calc(18px + env(safe-area-inset-top)) calc(18px + env(safe-area-inset-bottom))}
#gate .gate-in{gap:11px}
#gate .gate-in .logo{width:72px;margin-block-end:2px}
#gate .gate-form{margin-block-start:10px;gap:10px}
.mw-hint{margin:-4px 0 0;font-size:13px;color:rgba(244,244,244,.5)}
#field .ftile .noph,#stories .ftile .noph{aspect-ratio:16/10}
#tabs button{position:relative}
.mw-as{position:fixed;z-index:60;inset-inline:0;bottom:calc(84px + env(safe-area-inset-bottom));margin:0 auto;width:max-content;max-width:calc(100% - 32px);display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:64px;background:rgba(10,9,8,.86);border:1px solid #F4AF56;color:#FEFBF1;font:600 13px/1.3 "MW Hebrew","MW Sans","Google Sans",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
[dir=rtl] .mw-as{padding:8px 16px 8px 8px}
.mw-as.warn{border-color:#F08A7A}
.mw-as a{flex:none;padding:6px 14px;border-radius:64px;background:#F4AF56;color:#0A0908;text-decoration:none;font-weight:700}
`;

// ---------- start ----------
function relabel() {
  whoBadge();
  { const w = W(), l = $('#mw-name-l'), i = $('#mw-name'); if (l) l.textContent = w.name; if (i) i.placeholder = w.namePh; }
  }
// ---------- who is signed in on this browser: a name badge in the top bar, with a way out ----------
function whoBadge() {
  const end = document.querySelector('.top .end'); if (!end || AS) return;
  let b = $('#mw-who');
  if (!member || !member.name) { if (b) b.remove(); return; }
  if (!b) {
    b = document.createElement('button'); b.id = 'mw-who'; b.type = 'button';
    end.insertBefore(b, end.querySelector('[data-lang-toggle]') || end.firstChild);
    b.addEventListener('click', e => { e.stopPropagation(); whoPop(); });
  }
  const parts = member.name.trim().split(/\s+/), w = W();
  b.innerHTML = `<i>${esc(parts.map(x => x[0]).slice(0, 2).join('').toUpperCase())}</i><span>${esc(parts[0])}</span>`;
  b.title = w.whoIs(member.name); b.setAttribute('aria-label', w.whoIs(member.name));
}
function whoPop() {
  let p = $('#mw-whopop'); if (p) { p.remove(); return; }
  const w = W(); p = document.createElement('div'); p.id = 'mw-whopop'; p.dir = document.documentElement.dir || 'rtl';
  p.innerHTML = `<small>${esc(w.signedIn)}</small><b>${esc(member.name)}</b><button type="button">${esc(w.notYou)}</button>`;
  p.querySelector('button').onclick = () => { sessionStorage.removeItem('mw-relocked-' + SLUG); relock(''); };   // the next person signs in fresh
  document.body.appendChild(p);
  setTimeout(() => document.addEventListener('click', function off(e) { if (!p.contains(e.target)) { p.remove(); document.removeEventListener('click', off); } }), 0);
}
// ---------- Matan: a traveler's view, read only ----------
function asBar(text, ok) {
  let b = $('.mw-as'); const w = W();
  if (!b) { b = document.createElement('div'); b.className = 'mw-as'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
  b.innerHTML = `<span>${esc(text)}</span><a href="../admin/">${esc(w.asClose)}</a>`; b.classList.toggle('warn', !ok);
}
// the traveler's view can't be opened: never leave an earlier view on screen as if it were theirs
function asNone(text) {
  asBar(text);
  if (ls.get(KEY + '-code') || ls.get(ME)) { localStorage.removeItem(KEY + '-code'); localStorage.removeItem(ME); location.reload(); }
}
async function asView() {
  const w = W(); asBar(w.asLoading, true);
  try {
    await timeout(ready(), 9000);
    const { data } = await sb.auth.getSession();
    if (!data.session || data.session.user.is_anonymous) return asNone(w.asSignIn);
    const r = await timeout(rpc('admin_view_member', { p_member: AS }), 9000);
    if (!r || r.tour_slug !== SLUG) return asNone(w.asMissing);
    member = { id: r.member_id || 'not-joined', name: r.name }; viewer = true;   // not joined yet: a fresh view, no shots
    let changed = norm(ls.get(KEY + '-code')) !== norm(r.secret);
    if (ls.get(ME) !== JSON.stringify(member)) { ls.set(ME, JSON.stringify(member)); changed = true; }   // the page picks their own flights by name
    ls.set(KEY + '-code', norm(r.secret));
    for (const p of PARTS) { const v = r.state && r.state[p] != null ? String(r.state[p]) : null; if (v !== ls.get(KEY + '-' + p) && v != null) { ls.set(KEY + '-' + p, v); changed = true; } }
    // also say whether the page found this traveler's own flights (so a name that doesn't match is easy to spot)
    const show = () => { const w = W(), p = document.documentElement.dataset.personal;
      asBar(w.asView(member.name) + (p === 'yes' ? ' · ' + w.asOwn : p === 'no' ? ' · ' + w.asGroup : ''), p !== 'no'); };
    show(); new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-personal'] });
    if (changed && reopen()) return;                // the page reads the lists when it opens
          } catch (e) { asNone(w.asFail); }
}
// ---------- offline: once the expedition is open, keep everything it uses on the phone (assets/sw-core.js) ----------
// The map layers come from the page's map block; photos, thumbnails and icons from everything the rooms have drawn.
function keepOffline() {
  if (AS || gateOpen() || !('serviceWorker' in navigator) || !navigator.onLine) return;
  const urls = new Set(), add = u => { try { urls.add(new URL(u, location.href).href); } catch (e) {} };
  try { (JSON.parse($('#geo').textContent).images || []).forEach(i => add(i.src)); } catch (e) {}
  const html = document.documentElement.outerHTML;
  for (const m of html.matchAll(/(?:src|href|srcset|data-[\w-]+)="([^"\s]+?\.(?:jpe?g|webp|png|svg|woff2|css|js)(?:\?v=[\w.]+)?)"|url\(['"]?([^'")\s]+?\.(?:jpe?g|webp|png|svg|woff2))['"]?\)/g)) add(m[1] || m[2]);
  ['../assets/fonts/google-sans-hebrew-400.ttf', '../assets/fonts/google-sans-hebrew-700.ttf', '../assets/fonts/google-sans-latin.woff2', '../assets/fonts/google-sans-latin-ext.woff2',
   '../assets/airports.js?v=1', 'sw.js'].forEach(add);
  navigator.serviceWorker.ready.then(reg => reg.active && reg.active.postMessage({ type: 'mw-keep', urls: [...urls] })).catch(() => {});
}
function boot() {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    if (AS) return asView();
  mountGate();
  // the contour lines behind the code screen cover its whole height, also when it has to scroll
  const gate = $('#gate');
  if (gate) { const fit = () => gate.style.setProperty('--mw-gh', gate.scrollHeight + 'px'); fit(); addEventListener('resize', fit); setTimeout(fit, 800); }
    
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  whoBadge(); resume();
  // saving the expedition for offline waits for a quiet moment, so it never lands in the middle of the opening flight
  const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 5000 }) : setTimeout(f, 1));
  setTimeout(() => idle(keepOffline), 14000); setTimeout(() => idle(keepOffline), 45000);
  addEventListener('online', () => setTimeout(keepOffline, 5000));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
