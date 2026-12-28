/* MW Photo Tours · the 2027 layout, shared by every tour (27.12.2026).
 *  • "Today": the home screen. Before the trip a countdown and what is left to get ready; during it, today's plan,
 *    light times and what to look for; after it, a short recap.
 *  • Six tabs (Today, Map, Field, Essentials, Album, "?"). Stories sit beside Field (a switch at the top); Leader opens
 *    from Today and from the name badge; Album opens this tour's album on roll.mw.photography.
 * The page hands over what this needs as window.MWX and calls MWNext.render() / MWNext.tab(). Styles: next.css. */
window.MWNext = (() => {
  'use strict';
  const W = {
    he: {
      morning: 'בוקר טוב', noon: 'צהריים טובים', evening: 'ערב טוב', night: 'לילה טוב',
      days: n => n === 1 ? 'יום אחד' : `${n} ימים`, hours: n => n === 1 ? 'שעה אחת' : `${n} שעות`,
      until: 'עד היציאה', untilStart: 'עד שנפגשים', ready: 'מוכנים למסע', readyAll: 'הכול מוכן. נתראה בקרוב.',
      left: n => n === 1 ? 'נשאר דבר אחד' : `נשארו ${n} דברים`,
      flights: 'הטיסות שלי', flightsAdd: 'להוסיף את הטיסות', flightsOk: n => n === 1 ? 'טיסה אחת' : `${n} טיסות`,
      guide: 'איך האתר עובד', guideDo: 'שתי דקות של קריאה', guideOk: 'נקרא',
      of: (a, b) => `${a} מתוך ${b}`, first: 'היום הראשון', onMap: 'לראות במפה', route: 'המסלול המלא',
      today: 'היום', tomorrow: 'מחר', plan: 'התוכנית להיום', stay: 'לינה', light: 'אור היום',
      rise: 'זריחה', set: 'שקיעה', goldAm: 'אור זהוב בבוקר', goldPm: 'אור זהוב בערב',
      look: 'מה מחפשים היום', exercise: 'תרגיל הצילום של היום', seen: 'ראיתי', shot: 'צילמתי',
      leader: 'המדריך שלכם', leaders: 'המדריכים שלכם', wa: 'וואטסאפ', call: 'להתקשר', about: 'להכיר',
      more: 'עוד', help: 'עזרה: איך זה עובד', stories: 'סיפורים', field: 'בשטח',
      after: 'המסע הסתיים', afterP: 'תודה שהייתם איתנו. הנה מה שנשאר איתכם.',
      rAnimals: 'חיות שראיתם', rShots: 'תרגילים שצילמתם', rStories: 'סיפורים שקראתם', pack: 'אריזה', mine: 'המסע שלי',
    },
    en: {
      morning: 'Good morning', noon: 'Good afternoon', evening: 'Good evening', night: 'Good night',
      days: n => n === 1 ? '1 day' : `${n} days`, hours: n => n === 1 ? '1 hour' : `${n} hours`,
      until: 'until departure', untilStart: 'until we meet', ready: 'Ready for the trip', readyAll: 'All set. See you soon.',
      left: n => n === 1 ? '1 thing left' : `${n} things left`,
      flights: 'My flights', flightsAdd: 'Add your flights', flightsOk: n => n === 1 ? '1 flight' : `${n} flights`,
      guide: 'How this site works', guideDo: 'A two-minute read', guideOk: 'Read',
      of: (a, b) => `${a} of ${b}`, first: 'The first day', onMap: 'See it on the map', route: 'The whole route',
      today: 'Today', tomorrow: 'Tomorrow', plan: 'Today’s plan', stay: 'Stay', light: 'Daylight',
      rise: 'Sunrise', set: 'Sunset', goldAm: 'Golden light, morning', goldPm: 'Golden light, evening',
      look: 'What to look for today', exercise: 'Today’s photo exercise', seen: 'Seen', shot: 'Shot',
      leader: 'Your leader', leaders: 'Your leaders', wa: 'WhatsApp', call: 'Call', about: 'About',
      more: 'More', help: 'Help: how it works', stories: 'Stories', field: 'Field',
      after: 'The expedition has ended', afterP: 'Thank you for travelling with us. Here is what stays with you.',
      rAnimals: 'Animals you saw', rShots: 'Exercises you shot', rStories: 'Stories you read', pack: 'Packing', mine: 'My trip',
    },
  };
  const X = () => window.MWX;
  // this tour's own album on the bar (roll.mw.photography/<tour folder>, the same folder name as here): opens in its own window
  const ALBUM = { he: 'אלבום', en: 'Album' };
  // photo inspiration: a sheet of its own at <tour>/inspiration/, linked from Today and the top of Field.
  // A tour that gets a sheet is added here with its files (kept on the phone for the field, like the rest of the tour).
  const TOUR = location.pathname.split('/')[1] || '';
  const INSP = {
    ladakh: ['leopard-snow.jpg', 'silhouette.jpg', 'ibex.jpg', 'fox.jpg', 'scope.jpg', 'kitchen.jpg', 'sunset.jpg'],
    kerkini: ['flight.jpg', 'landing.jpg', 'front.jpg', 'group.jpg', 'portrait.jpg', 'sun.jpg', 'pair.jpg', 'fishers.jpg'],
  }[TOUR];
  const IW = { he: { t: 'השראה לצילום', p: 'פריימים, טכניקות ורשימת צילום' }, en: { t: 'Photo inspiration', p: 'Frames, techniques and a shot list' } };
  const inspRow = x => { if (!INSP) return ''; const w = IW[x.lang] || IW.en;
    return `<div class="nx-list nx-insp"><button class="nx-row" type="button" data-nx-insp><span class="nx-ic">${x.ic('spark')}</span><span class="nx-t"><b>${w.t}</b><small>${w.p}</small></span>${x.ic('next', 'nx-chev')}</button></div>`; };
  let kept = false;
  const keepInsp = () => { if (!INSP || kept || !('serviceWorker' in navigator)) return; kept = true;
    setTimeout(() => { if (!navigator.onLine) { kept = false; return; }
      const u = ['', ...INSP, 'logo.png', 'topo.webp', 'heb.woff2', 'lat.woff2'].map(f => `${location.origin}/${TOUR}/inspiration/${f}`);
      navigator.serviceWorker.ready.then(g => g.active && g.active.postMessage({ type: 'mw-keep', urls: u })).catch(() => {}); }, 20000); };
  function albumTab(x) {
    const bar = $('#tabs'); if (!bar) return;
    let b = $('#nx-album');
    if (!b) { b = document.createElement('button'); b.id = 'nx-album'; b.type = 'button';
      b.innerHTML = `${x.ic('camera')}<span></span>`; bar.insertBefore(b, $('#t-help'));
      b.addEventListener('click', () => window.open(`https://roll.mw.photography/${location.pathname.split('/')[1] || ''}?lang=${X().lang}`, '_blank', 'noopener')); }
    b.lastElementChild.textContent = b.title = ALBUM[x.lang] || ALBUM.en;
  }
  const $ = (s, r = document) => r.querySelector(s);
  const bg = src => src ? ` style="background-image:url('${String(src).replace(/'/g, '%27')}')"` : '';
  const shift = (hhmm, d) => { const [h, m] = hhmm.split(':').map(Number), t = ((h * 60 + m + d) % 1440 + 1440) % 1440; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
  const me = () => { try { const m = JSON.parse(localStorage.getItem(X().KEY + '-member') || 'null'); return m && m.name ? String(m.name).trim().split(/\s+/)[0] : ''; } catch (e) { return ''; } };
  function hello(w) {
    const x = X(), h = new Date(Date.now() + (new Date().getTimezoneOffset() * 0)).getHours();
    const g = h < 5 ? w.night : h < 12 ? w.morning : h < 18 ? w.noon : h < 22 ? w.evening : w.night, n = me();
    return n ? `${g}, ${x.esc(n)}` : g;
  }
  const ring = (p, label) => { const r = 26, c = 2 * Math.PI * r;
    return `<span class="nx-ring" role="img" aria-label="${label}"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}"/><circle class="v" cx="32" cy="32" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg><b>${Math.round(p * 100)}<small>%</small></b></span>`; };
  const row = (to, icon, title, sub, done, frac) => { const x = X();
    return `<button class="nx-row${done ? ' done' : ''}" type="button" data-nx-go="${to}"><span class="nx-ic">${x.ic(done ? 'tick' : icon)}</span><span class="nx-t"><b>${x.esc(title)}</b><small>${x.esc(sub)}</small>${frac != null ? `<i class="nx-bar"><i style="width:${Math.round(frac * 100)}%"></i></i>` : ''}</span>${x.ic('next', 'nx-chev')}</button>`; };

  function leaderHTML(w) {
    const x = X(), T = x.T, lang = x.lang, list = T.leaders && T.leaders.length ? T.leaders : T.leader ? [T.leader] : [];
    if (!list.length) return '';
    const txt = v => v && typeof v === 'object' ? (v[lang] || v.en || '') : (v || '');
    return `<section class="nx-sec"><h3>${list.length > 1 ? w.leaders : w.leader}</h3>${list.map(l => {
      const name = txt(l.name), ini = name.split(/\s+/).map(s => s[0]).slice(0, 2).join('');
      return `<div class="nx-lead"><button class="nx-who" type="button" data-nx-go="leader"><span class="nx-face"${bg(l.photo)}>${l.photo ? '' : x.esc(ini)}</span><span class="nx-t"><b>${x.esc(name)}</b><small>${x.esc(txt(l.role))}</small></span></button>
        <span class="nx-acts">${l.wa ? `<a class="nx-round wa" href="https://wa.me/${String(l.wa).replace(/\D/g, '')}" target="_blank" rel="noopener" aria-label="${w.wa}" title="${w.wa}">${x.ic('wa')}</a>` : ''}${l.phone ? `<a class="nx-round" href="tel:${String(l.phone).replace(/[^\d+]/g, '')}" aria-label="${w.call}" title="${w.call}">${x.ic('phone')}</a>` : ''}</span></div>`; }).join('')}</section>`;
  }
  const moreHTML = w => { const x = X(); return `<section class="nx-sec"><h3>${w.more}</h3><div class="nx-list">${row('stories', 'story', w.stories, x.L.readOf ? x.L.readOf(x.T.stories.filter(s => x.storyRead(s.id)).length, x.T.stories.length) : '', false)}${row('help', 'help', w.help, w.guideDo, false)}</div></section>`; };

  function dayBlock(d, w, big) {
    const x = X(), T = x.T, c = d[x.lang], F = T.field || { animals: [], exercises: [] };
    const sun = d.sun && T.places[d.sun] ? x.sunTimes(d.date, T.places[d.sun].lonlat, T.tz) : null;
    const steps = !d.final && big ? x.schedSteps(c.text) : [];
    const timed = steps.filter(s => s.time || s.t).length >= 2;
    const look = (d.look || []).map(id => F.animals.find(a => a.id === id)).filter(Boolean);
    const ex = d.exercise && F.exercises.find(e => e.id === d.exercise);
    const fs = x.fieldState || { seen: {}, shot: {} };
    let h = `<div class="nx-dayhd"><span>${x.esc(c.label)}</span><span>${x.esc(x.dateLabel(d.date))}</span></div><h2>${x.esc(c.title)}</h2>`;
    if (!d.final) h += timed
      ? `<ol class="nx-steps">${steps.map(s => `<li><time>${x.esc(s.time || s.t || '·')}</time><span>${x.esc(s.text || s.x || '')}</span></li>`).join('')}</ol>`
      : `<p class="nx-p">${x.esc(c.text)}</p>`;
    if (big && sun) { const cd = d.date === x.todayDate() ? x.sunCountdown(sun) : '';
      h += `<div class="nx-light"><div><small>${w.goldAm}</small><b dir="ltr">${sun.rise}–${shift(sun.rise, 60)}</b><i>${x.ic('rise')}${w.rise} <span dir="ltr">${sun.rise}</span></i></div><div><small>${w.goldPm}</small><b dir="ltr">${shift(sun.set, -60)}–${sun.set}</b><i>${x.ic('set')}${w.set} <span dir="ltr">${sun.set}</span></i></div></div>${cd ? `<p class="nx-cd">${x.ic('sun')}${x.esc(cd)}</p>` : ''}`; }
    if (big && c.stay) h += `<p class="nx-stay">${x.ic('bed')}<span><small>${w.stay}</small>${x.esc(c.stay)}</span></p>`;
    if (big && look.length) h += `<div class="nx-sub"><h4>${w.look}</h4><div class="nx-chips">${look.map(a => `<button type="button" class="nx-chip${fs.seen[a.id] ? ' on' : ''}" data-nx-go="field:fa-${a.id}"><span class="nx-th"${bg(a.thumb || a.photo)}></span>${x.esc(a[x.lang].name)}${fs.seen[a.id] ? x.ic('tick') : ''}</button>`).join('')}</div></div>`;
    if (big && ex) h += `<div class="nx-sub"><h4>${w.exercise}</h4><button type="button" class="nx-ex${fs.shot[ex.id] ? ' on' : ''}" data-nx-go="field:fx-${ex.id}"><span class="nx-th"${bg(ex.photo)}></span><span class="nx-t"><b>${x.esc(ex[x.lang].title)}</b><small>${x.esc(ex[x.lang].text)}</small></span></button></div>`;
    return h;
  }

  function html() {
    const x = X(), T = x.T, lang = x.lang, w = W[lang] || W.en, st = x.tripState(), title = T.title[lang];
    const hero = (T.heroes && (T.heroes.info || T.heroes.field || T.heroes.stories)) || null;
    const pos = hero && hero.focus ? `${hero.focus[0] * 100}% ${hero.focus[1] * 100}%` : '50% 50%';
    const head = inner => `<header class="nx-hero"><span class="nx-pic" style="${hero ? `background-image:url('${hero.src}');background-position:${pos}` : ''}"></span><div class="nx-in"><p class="nx-hi">${hello(w)}</p>${inner}</div></header>`;
    const lists = T.essentials.filter(s => s.check && s.check.length);
    const all = lists.flatMap(s => s.check), packed = all.filter(i => x.checks[i.id]).length;
    if (st.k === 'days' || st.k === 'hours') {
      const mine = x.flightRows().filter(r => !r.tour).length, read = !!x.store.get(x.KEY + '-help');
      const parts = [mine ? 1 : 0, all.length ? packed / all.length : 1, read ? 1 : 0], pct = parts.reduce((a, b) => a + b, 0) / parts.length;
      const left = (mine ? 0 : 1) + lists.filter(s => s.check.some(i => !x.checks[i.id])).length + (read ? 0 : 1);
      const d1 = T.days.find(d => d.n >= 1) || T.days[0];
      return head(`<p class="nx-count"><b>${st.k === 'days' ? st.n : st.n}</b><span>${st.k === 'days' ? (lang === 'he' ? (st.n === 1 ? 'יום' : 'ימים') : (st.n === 1 ? 'day' : 'days')) : (lang === 'he' ? (st.n === 1 ? 'שעה' : 'שעות') : (st.n === 1 ? 'hour' : 'hours'))}<small>${T.countTo === 'start' ? w.untilStart : w.until}</small></span></p><h1><span>${x.esc(title.a)}</span> <b>${x.esc(title.b)}</b></h1><p class="nx-dates">${x.esc(T.dates[lang])}</p>`) +
        `<div class="nx-wrap">
        <section class="nx-card nx-ready">${ring(pct, w.ready)}<div><h3>${w.ready}</h3><p>${left ? w.left(left) : w.readyAll}</p></div></section>
        <div class="nx-list">
          ${row('info:blk-flights', 'plane', w.flights, mine ? w.flightsOk(mine) : w.flightsAdd, !!mine)}
          ${lists.map(s => { const n = s.check.filter(i => x.checks[i.id]).length; return row('info:ess-' + s.id, s.id === 'camera' || s.id === 'gear' ? 'camera' : s.id === 'clothes' ? 'shirt' : s.id === 'docs' ? 'passport' : s.id === 'health' ? 'health' : 'check', s[lang].title, w.of(n, s.check.length), n === s.check.length, n / s.check.length); }).join('')}
          ${row('help', 'help', w.guide, read ? w.guideOk : w.guideDo, read)}
        </div>
        ${inspRow(x)}
        <section class="nx-sec"><h3>${w.first}</h3><article class="nx-card nx-day">${dayBlock(d1, w, false)}<div class="nx-btns"><button class="btn small primary" type="button" data-nx-day="${d1.n}">${x.ic('route')}<span>${w.onMap}</span></button><button class="btn small" type="button" data-nx-go="info:blk-days">${w.route}</button></div></article></section>
        ${leaderHTML(w)}${moreHTML(w)}</div>`;
    }
    if (st.k === 'during') {
      const d = T.days.find(q => q.n === st.n) || T.days[0], nx = T.days.find(q => q.n === d.n + 1);
      return head(`<h1><span>${x.esc(title.a)}</span> <b>${x.esc(title.b)}</b></h1><p class="nx-dates">${x.esc(x.countText(false))}</p>`) +
        `<div class="nx-wrap">
        <article class="nx-card nx-day big">${dayBlock(d, w, true)}<div class="nx-btns"><button class="btn small primary" type="button" data-nx-day="${d.n}">${x.ic('route')}<span>${w.onMap}</span></button></div></article>
        ${inspRow(x)}
        ${nx ? `<section class="nx-sec"><h3>${w.tomorrow}</h3><article class="nx-card nx-day">${dayBlock(nx, w, false)}</article></section>` : ''}
        ${recordHTML()}
        ${leaderHTML(w)}
        <section class="nx-sec"><h3>${w.mine}</h3><div class="nx-list">${row('info:blk-flights', 'plane', w.flights, '', false)}${lists.length ? row('info:ess-' + lists[0].id, 'check', w.pack, w.of(packed, all.length), packed === all.length, all.length ? packed / all.length : 1) : ''}</div></section>
        ${moreHTML(w)}</div>`;
    }
    const F = T.field || { animals: [], exercises: [] }, fs = x.fieldState || { seen: {}, shot: {} };
    const stat = (n, m, l, to) => `<button class="nx-stat" type="button" data-nx-go="${to}"><b>${n}<small>/${m}</small></b><span>${l}</span></button>`;
    return head(`<h1><span>${x.esc(title.a)}</span> <b>${x.esc(title.b)}</b></h1><p class="nx-dates">${x.esc(T.dates[lang])}</p>`) +
      `<div class="nx-wrap"><section class="nx-card"><h3>${w.after}</h3><p class="nx-p">${w.afterP}</p><div class="nx-stats">
      ${stat(F.animals.filter(a => fs.seen[a.id]).length, F.animals.length, w.rAnimals, 'field')}${stat(F.exercises.filter(e => fs.shot[e.id]).length, F.exercises.length, w.rShots, 'field')}${stat(T.stories.filter(s => x.storyRead(s.id)).length, T.stories.length, w.rStories, 'stories')}</div></section>
      ${recordHTML()}${leaderHTML(w)}${moreHTML(w)}</div>`;
  }

  let seenMap = false, seg = null;
  function render() {
    const x = X(), room = $('#today'); if (!x || !x.T || !room) return;
    document.documentElement.classList.add('nx'); albumTab(x); keepInsp();
    const top = room.scrollTop; room.innerHTML = html(); room.scrollTop = top;
    const w = W[x.lang] || W.en;
    if (!seg) { seg = document.createElement('div'); seg.id = 'nx-seg'; seg.setAttribute('role', 'tablist'); $('#shell').appendChild(seg);
      seg.addEventListener('click', e => { const b = e.target.closest('[data-nx-seg]'); if (b) X().setTab(b.dataset.nxSeg); }); }
    seg.innerHTML = `<button type="button" role="tab" data-nx-seg="field">${x.ic('binoculars')}<span>${w.field}</span></button><button type="button" role="tab" data-nx-seg="stories">${x.ic('story')}<span>${w.stories}</span></button>`;
    mark(x.tab); watchInfo(); packUI(); watchField(); fieldUI();
  }
  function mark(name) {
    document.body.dataset.nxTab = name;
    if (seg) seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.nxSeg === name));
    // the tabs that have no button of their own light the one they live under
    const own = { stories: 'field', leader: 'today' }[name];
    document.querySelectorAll('#tabs [data-tab]').forEach(b => b.classList.toggle('nx-on', b.dataset.tab === own));
  }
  function tab(name) {
    const x = X(); if (!x || !x.T) return;
    mark(name);
    if (name === 'today') render();
    if (name === 'route' && !seenMap) { seenMap = true;
      if (x.tripState().k !== 'during' && !x.store.get(x.KEY + '-seen') && !x.reduce) setTimeout(() => { if (X().tab === 'route') x.journey(); }, 500); }
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-nx-insp]')) { location.href = `/${TOUR}/inspiration/?lang=${X().lang}`; return; }
    const g = e.target.closest('[data-nx-go]'); if (g) { X().goto(g.dataset.nxGo); return; }
    const d = e.target.closest('[data-nx-day]'); if (d) { const x = X(); x.setTab('route'); x.goDay(Number(d.dataset.nxDay), false); }
  });
  // ---- packing lists in Essentials: a progress bar and "hide packed" on each list (the page redraws the room, so this
  // is added again whenever it does)
  const PK = { he: { hide: 'להסתיר מה שארוז', show: 'להציג הכול', done: 'הכול ארוז.' }, en: { hide: 'Hide packed', show: 'Show all', done: 'All packed.' } };
  const hidden = () => { try { return JSON.parse(localStorage.getItem(X().KEY + '-nxhide') || '{}') || {}; } catch (e) { return {}; } };
  function packUI() {
    const x = X(), info = $('#info'); if (!x || !x.T || !info) return;
    const w = PK[x.lang] || PK.en, hid = hidden();
    info.querySelectorAll('.ess').forEach(sec => {
      const boxes = sec.querySelectorAll('.chk input[type=checkbox]'); if (!boxes.length) return;
      const n = [...boxes].filter(b => b.checked).length, id = sec.id, on = !!hid[id];
      let pk = sec.querySelector('.nx-pk');
      if (!pk) { pk = document.createElement('div'); pk.className = 'nx-pk'; pk.innerHTML = `<i class="nx-bar"><i></i></i><button type="button" data-nx-hide="${id}"></button>`;
        sec.querySelector('.bh').after(pk); const d = document.createElement('p'); d.className = 'nx-alldone'; sec.querySelector('.chk').after(d); }
      pk.querySelector('.nx-bar i').style.width = Math.round(n / boxes.length * 100) + '%';
      const b = pk.querySelector('button'); b.textContent = on ? w.show : w.hide; b.setAttribute('aria-pressed', on);
      sec.classList.toggle('nx-hide', on); sec.classList.toggle('nx-full', n === boxes.length);
      sec.querySelector('.nx-alldone').textContent = w.done;
    });
  }
  let pkT = 0; const packSoon = () => { clearTimeout(pkT); pkT = setTimeout(packUI, 30); };
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('#info [data-chk]')) packSoon(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-nx-hide]'); if (!b) return;
    const h = hidden(); h[b.dataset.nxHide] = !h[b.dataset.nxHide]; try { localStorage.setItem(X().KEY + '-nxhide', JSON.stringify(h)); } catch (err) {} packUI(); });
  const watchInfo = () => { const info = $('#info'); if (!info || info.dataset.nxWatch) return; info.dataset.nxWatch = '1';
    new MutationObserver(m => { if (m.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && !n.classList.contains('nx-pk') && !n.classList.contains('nx-alldone')))) packSoon(); }).observe(info, { childList: true }); };

  // ---- Field: a personal sightings log (the day each animal was seen, and a short note), and the day each card belongs to.
  // Kept inside the Field state (fieldState.log), so it is saved with the traveler's other marks.
  const FW = { he: { seenOn: 'נצפה ב', note: 'להוסיף הערה', edit: 'לערוך', ph: 'איפה, מתי, מה קרה. למשל: על הצוק מעל הנחל, אור ראשון', save: 'שמירה', del: 'למחוק הערה', cancel: 'ביטול', title: n => `הערה: ${n}`, day: 'יום', days: 'ימים', mine: 'התצפיות שלי', none: 'עדיין לא סימנתם חיות. מסמנים "ראיתי" בלשונית בשטח.', shots: 'התרגילים שצילמתי' },
    en: { seenOn: 'Seen ', note: 'Add a note', edit: 'Edit', ph: 'Where, when, what happened. For example: on the cliff above the stream, first light', save: 'Save', del: 'Delete note', cancel: 'Cancel', title: n => `Note: ${n}`, day: 'Day', days: 'Days', mine: 'My sightings', none: 'No animals marked yet. Tap “Seen” in the Field tab.', shots: 'Exercises I shot' } };
  const logOf = () => { const fs = X().fieldState; if (!fs.log || typeof fs.log !== 'object') fs.log = {}; return fs.log; };
  const shortDate = iso => { const x = X(); try { return x.dateLabel(iso); } catch (e) { return iso; } };
  function syncLog() {   // a date for every animal marked seen, none for the rest
    const x = X(), F = x.T.field; if (!F) return false;
    const log = logOf(), seen = x.fieldState.seen || {}; let ch = false;
    const st = x.tripState(), today = st.k === 'during' ? x.localToday() : new Date().toISOString().slice(0, 10);
    F.animals.forEach(a => { if (seen[a.id] && !log[a.id]) { log[a.id] = { d: today }; ch = true; } if (!seen[a.id] && log[a.id]) { delete log[a.id]; ch = true; } });
    if (ch) x.saveField();
    return ch;
  }
  function fieldUI() {
    const x = X(), room = $('#field'); if (!x || !x.T || !x.T.field || !room) return;
    const first = room.querySelector(':scope > .wrap'); if (INSP && first && !room.querySelector('.nx-insp')) first.insertAdjacentHTML('afterbegin', inspRow(x));
    syncLog();
    const w = FW[x.lang] || FW.en, log = logOf(), T = x.T;
    const dayOf = {}; T.days.forEach(d => { (d.look || []).forEach(id => (dayOf['fa-' + id] = dayOf['fa-' + id] || []).push(d)); if (d.exercise) (dayOf['fx-' + d.exercise] = dayOf['fx-' + d.exercise] || []).push(d); });
    room.querySelectorAll('.ftile').forEach(tile => {
      if (tile.querySelector('.nx-when,.nx-log')) return;
      const ds = dayOf[tile.id];
      if (ds && ds.length) { const top = tile.querySelector('.top2'); if (top) { const c = document.createElement('button'); c.type = 'button'; c.className = 'nx-when'; c.dataset.nxDay = ds[0].n;
        c.innerHTML = x.ic('calendar') + `<span>${ds.length > 1 ? w.days : w.day} ${ds.map(d => d.n).join(', ')}</span>`; top.appendChild(c); } }
      const id = tile.id.startsWith('fa-') ? tile.id.slice(3) : null, e = id && log[id];
      if (e) { const d = document.createElement('div'); d.className = 'nx-log';
        d.innerHTML = `<p>${x.ic('tick')}<span>${w.seenOn}${x.esc(shortDate(e.d))}</span></p>${e.n ? `<blockquote>${x.esc(e.n)}</blockquote>` : ''}<button type="button" data-nx-note="${id}">${x.ic('pen')}<span>${e.n ? w.edit : w.note}</span></button>`;
        tile.appendChild(d); }
    });
  }
  let fT = 0; const fieldSoon = () => { clearTimeout(fT); fT = setTimeout(fieldUI, 30); };
  const watchField = () => { const f = $('#field'); if (!f || f.dataset.nxWatch) return; f.dataset.nxWatch = '1';
    new MutationObserver(m => { if (m.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && n.classList.contains('wrap')))) fieldSoon(); }).observe(f, { childList: true }); };
  function noteSheet(id) {
    const x = X(), w = FW[x.lang] || FW.en, a = x.T.field.animals.find(q => q.id === id), log = logOf(); if (!a || !log[id]) return;
    const v = document.createElement('div'); v.className = 'nx-sheet'; v.dir = document.documentElement.dir || 'rtl';
    v.innerHTML = `<form><h3>${x.esc(w.title(a[x.lang].name))}</h3><textarea maxlength="160" rows="3" placeholder="${x.esc(w.ph)}">${x.esc(log[id].n || '')}</textarea><div class="nx-btns"><button class="btn small primary" type="submit">${w.save}</button><button class="btn small" type="button" data-x>${w.cancel}</button>${log[id].n ? `<button class="btn small nx-del" type="button" data-del>${w.del}</button>` : ''}</div></form>`;
    const close = () => v.remove(), put = n => { if (n) log[id].n = n; else delete log[id].n; x.saveField(); x.renderField(); close(); };
    v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-x]')) close(); if (e.target.closest('[data-del]')) put(''); });
    v.querySelector('form').addEventListener('submit', e => { e.preventDefault(); put(v.querySelector('textarea').value.trim().slice(0, 160)); });
    document.body.appendChild(v); setTimeout(() => v.querySelector('textarea').focus(), 60);
  }
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-nx-note]'); if (n) { noteSheet(n.dataset.nxNote); return; }
    if (e.target.closest('#field [data-seen]')) fieldSoon();
  });
  // the traveler's own record, on Today: what they saw (with dates and notes) and the exercises they shot
  function recordHTML() {
    const x = X(), T = x.T, F = T.field; if (!F) return '';
    const w = FW[x.lang] || FW.en, log = logOf(), fs = x.fieldState;
    const seen = F.animals.filter(a => fs.seen[a.id]).sort((a, b) => ((log[a.id] || {}).d || '').localeCompare((log[b.id] || {}).d || ''));
    const shot = F.exercises.filter(e => fs.shot[e.id]);
    return `<section class="nx-sec"><h3>${w.mine} · ${seen.length}/${F.animals.length}</h3>${seen.length ? `<div class="nx-list">${seen.map(a => `<button class="nx-row" type="button" data-nx-go="field:fa-${a.id}"><span class="nx-th"${bg(a.thumb || a.photo)}></span><span class="nx-t"><b>${x.esc(a[x.lang].name)}</b><small>${log[a.id] ? x.esc(shortDate(log[a.id].d)) : ''}${log[a.id] && log[a.id].n ? ' · ' + x.esc(log[a.id].n) : ''}</small></span>${x.ic('next', 'nx-chev')}</button>`).join('')}</div>` : `<p class="nx-p nx-empty">${w.none}</p>`}</section>
      ${shot.length ? `<section class="nx-sec"><h3>${w.shots} · ${shot.length}/${F.exercises.length}</h3><div class="nx-chips">${shot.map(e => `<button type="button" class="nx-chip on" data-nx-go="field:fx-${e.id}"><span class="nx-th"${bg(e.photo)}></span>${x.esc(e[x.lang].title)}</button>`).join('')}</div></section>` : ''}`;
  }

  // the Field | Stories switch steps away while reading down the page, and comes back at the top
  document.addEventListener('scroll', e => { const t = e.target; if (t && (t.id === 'field' || t.id === 'stories')) { const g = $('#nx-seg'); if (g) g.classList.toggle('nx-away', t.scrollTop > 120); } }, true);

  // ---- the day card on phones is a sheet: swipe up for the whole day, down to fold it
  { let y0 = null, t0 = 0;
    document.addEventListener('touchstart', e => { const c = e.target.closest('#daycard'); y0 = c && matchMedia('(max-width:759px)').matches && !e.target.closest('button,a') ? e.touches[0].clientY : null; t0 = c ? c.scrollTop : 0; }, { passive: true });
    document.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0, c = $('#daycard'), m = c && c.querySelector('[data-cardmore]'); y0 = null;
      if (!m) return; const full = c.classList.contains('full');
      if ((dy < -36 && !full) || (dy > 36 && full && t0 <= 0)) m.click(); }, { passive: true }); }

  setInterval(() => { const x = X(); if (x && x.T && x.tab === 'today' && document.visibilityState === 'visible') render(); }, 60e3);
  return { render, tab };
})();
