/* MW Photo Tours · the "?" tab ("Help"), the same on every expedition (26.12.2026).
 * What the expedition site is for and how to use it: photo exercises go up from the Field tab (the + on each card),
 * phone photos and videos go to the shared album (roll.mw.photography). All its words live here, in Hebrew and English.
 * The tour page calls MWGuide.html(...) for the room and MWGuide.nudge(...) for the pointer shown before the trip.
 */
window.MWGuide = (() => {
  const ROLL = 'https://roll.mw.photography/';
  const W = {
    he: {
      kicker: 'איך זה עובד', title: ['למה זה כאן', 'ואיך משתמשים'],
      lede: 'האתר הזה הוא חוברת העבודה שלכם למסע: הכנה לפני, תרגול בשטח ואלבום משותף שנשאר אחרי.',
      when: 'מה עושים ומתי',
      cards: [
        ['calendar', 'לפני המסע', 'מוסיפים את הטיסות, מסמנים מה כבר ארזתם וקוראים את תרגילי הצילום. כך מגיעים לשטח עם הציוד הנכון ועם רעיון מה לצלם.', 'info', 'לחשוב לדעת'],
        ['binoculars', 'בשטח', 'מצלמים את התרגילים. כל אחד מהם מתרגל עיקרון אחד של צילום, והם חלק מהלימוד במסע.', 'field', 'לתרגילים'],
        ['camera', 'בכל ערב, חמש דקות', 'כשיש אינטרנט, מעלים תמונה אחת לתרגיל של היום, ואת התמונות והסרטונים מהטלפון לאלבום המסע.', ROLL, 'לאלבום המסע'],
      ],
      s0: 'איך מתכוננים בלשונית "חשוב לדעת"', s0l: [
        ['מוסיפים את הטיסות', 'לוחצים על הפלוס שליד "הוספת טיסות", ממלאים מאיפה, לאן, תאריך ושעות, ולוחצים "שמירה". המסלול שלכם יופיע גם על המפה, ורק אתם ומתן רואים אותו. השתנה משהו? לוחצים על העיפרון שליד הטיסה.'],
        ['מסמנים מה כבר יש לכם', 'ברשימות הציוד, הביגוד והמסמכים לוחצים על כל פריט שמוכן. ליד שם הרשימה רואים כמה כבר סימנתם וכמה יש בסך הכול.'],
        ['הכול נשמר לבד', 'הטיסות והסימונים נשמרים על שמכם. כשנכנסים מטלפון אחר או מהמחשב, עם אותו שם ואותו קוד, הם מחכים שם.'],
        ['מכניסים את המסע ליומן', 'הכפתור "הוספה ליומן" מוריד קובץ עם תאריכי המסע והטיסות שלכם. פותחים אותו, והם נכנסים ליומן בטלפון.'],
        ['קוראים את הפרטים', 'התוכנית יום אחר יום, הלינה, מזג האוויר, כניסה למדינה ומידע מעשי, ומה כלול במחיר.'],
        ['שומרים את האתר במסך הבית', 'בתחתית "חשוב לדעת" מוסבר איך, באייפון ובאנדרואיד. אחרי הפתיחה הראשונה האתר עובד גם בלי קליטה.']],
      s0go: [['info:blk-flights', 'להוספת טיסות'], ['info:ess-camera', 'לרשימות הציוד']],
      two: 'שני מקומות לתמונות',
      a: { t: 'תרגילים: בלשונית "בשטח"', p: 'תמונה אחת לכל תרגיל, הטובה ביותר שלכם.', plus: ['הפלוס בפינה', 'מעלה את התמונה. זה הכפתור החשוב.'], tick: s => [`"${s}"`, 'רק מסמן לכם וי. הוא לא מעלה תמונה.'], ex: 'תרגיל לדוגמה' },
      b: { t: 'כל השאר: באלבום המסע', p: 'תמונות וסרטונים מהטלפון: הדרך, האנשים, האוכל והרגעים שביניהם.', many: ['כמה שרוצים.', 'אפשר לבחור הרבה תמונות וסרטונים יחד.'], wa: ['במקום בוואטסאפ.', 'כך התמונות של כל הקבוצה נשמרות במקום אחד.'], go: 'לאלבום המסע' },
      s1: 'איך מעלים תרגיל', s1l: [
        ['קוראים את התרגיל לפני שיוצאים', 'כך יודעים מה לחפש.'],
        ['מצלמים', 'כמה ניסיונות שצריך. התרגול הוא המטרה, לא תמונה מושלמת.'],
        ['בוחרים את התמונה הטובה', 'צילמתם במצלמה? מעבירים קובץ JPG לטלפון, או נכנסים לאתר הזה מהמחשב.'],
        ['לוחצים על הפלוס שעל התרגיל ובוחרים אותה', 'כשמופיע "התמונה נוספה לקבוצה", סיימתם. כל הקבוצה רואה איך כל אחד פתר את אותו תרגיל, וכך לומדים זה מזה.'],
        ['השתפרתם? מחליפים', 'לוחצים על התמונה שלכם ואז על "החלפה". תמיד נשמרת אחת לכל תרגיל.']],
      s2: 'איך מעלים לאלבום המסע', s2l: [
        ['נכנסים לאלבום', 'מהכפתור כאן, או מהכרטיס "שיתוף תמונות" בלשונית "חשוב לדעת".'],
        ['בוחרים את המסע ומקלידים שם וקוד', 'אותו שם ואותו קוד של האתר הזה. האלבום באנגלית, אבל אפשר לחפש את המסע גם בעברית.'],
        ['לוחצים על הפלוס ומסמנים תמונות וסרטונים', 'אפשר לסמן הרבה בבת אחת, ישר מהגלריה. סרטון יכול להיות עד 60 שניות.'],
        ['משאירים את האלבום פתוח עד שההעלאה נגמרת', 'בסוף עוברים רגע על התמונות ומוודאים שהכול הגיע. את המיון האלבום עושה לבד.']],
      faq: 'שאלות שעולות בדרך', q: [
        ['אין קליטה', 'מצלמים כרגיל ומעלים כשחוזרים לאינטרנט. האתר הזה נפתח גם בלי קליטה, אחרי שנכנסתם אליו פעם אחת עם אינטרנט.'],
        ['הסרטון לא עולה', 'בודקים שהוא עד 60 שניות. אם הוא ארוך יותר, חותכים אותו בגלריה של הטלפון ומעלים שוב.'],
        ['התמונה לא טובה מספיק', 'מעלים בכל זאת. תרגיל שלא הצליח מלמד את כל הקבוצה, ותמיד אפשר להחליף.'],
        ['העליתי בטעות', 'בשטח: לוחצים על התמונה ואז על "מחיקה". באלבום: פותחים את התמונה ולוחצים <bdi>Delete</bdi>.'],
        ['לא מצליחים להיכנס לאלבום', 'מקלידים בדיוק את השם והקוד שאיתם נכנסתם לכאן. לא עובד? כתבו בקבוצת הוואטסאפ של המסע.']],
      n: { t: 'לפני שיוצאים למסע', p: 'שתי דקות של קריאה: למה האתר הזה כאן, ואיך מעלים אליו תמונות ותרגילים.', go: 'איך זה עובד', x: 'סגירה' },
    },
    en: {
      kicker: 'How it works', title: ['Why it’s here', 'and how to use it'],
      lede: 'This site is your workbook for the expedition: preparation before, practice in the field, and a shared album to keep.',
      when: 'What to do, and when',
      cards: [
        ['calendar', 'Before the trip', 'Add your flights, tick off what you have packed and read the photo exercises. You arrive with the right gear and an idea of what to shoot.', 'info', 'Open Essentials'],
        ['binoculars', 'In the field', 'Shoot the exercises. Each one practises a single principle of photography, and they are part of what you learn on the trip.', 'field', 'See the exercises'],
        ['camera', 'Every evening, five minutes', 'Once you’re online, add one photo for the day’s exercise, and put your phone photos and videos in the trip album.', ROLL, 'Open the album'],
      ],
      s0: 'Getting ready in Essentials', s0l: [
        ['Add your flights', 'Tap the + beside “Add flights”, fill in from, to, the date and the times, then tap Save. Your own route shows on the map too, and only you and Matan see it. Something changed? Tap the pencil beside the flight.'],
        ['Tick off what you have', 'In the gear, clothing and documents lists, tap each item that’s ready. The count beside the list’s name shows how far along you are.'],
        ['It all saves by itself', 'Flights and ticks are kept under your name. Sign in on another phone or a computer with the same name and code, and they’re there.'],
        ['Put the trip in your calendar', '“Add to calendar” downloads a file with the trip dates and your flights. Open it and they go into your phone’s calendar.'],
        ['Read the details', 'The day-by-day plan, where you’ll stay, the weather, entry and practical information, and what the price includes.'],
        ['Keep the site on your home screen', 'The steps for iPhone and Android are at the bottom of Essentials. After the first visit the site works without signal too.']],
      s0go: [['info:blk-flights', 'Add my flights'], ['info:ess-camera', 'Open my lists']],
      two: 'Two places for photos',
      a: { t: 'Exercises: the Field tab', p: 'One photo for each exercise, your best one.', plus: ['The + in the corner', 'uploads your photo. This is the one that matters.'], tick: s => [`“${s}”`, 'only ticks it off for you. It doesn’t upload anything.'], ex: 'An example exercise' },
      b: { t: 'Everything else: the trip album', p: 'Photos and videos from your phone: the road, the people, the food and the moments in between.', many: ['As many as you like.', 'You can pick lots of photos and videos together.'], wa: ['Instead of WhatsApp.', 'The whole group’s photos are kept in one place.'], go: 'Open the album' },
      s1: 'Adding an exercise photo', s1l: [
        ['Read the exercise before heading out', 'You’ll know what to look for.'],
        ['Shoot it', 'Take as many tries as you need. The point is the practice, not a perfect picture.'],
        ['Choose your best one', 'Shot it on your camera? Move a JPG to your phone, or open this site on a computer.'],
        ['Tap the + on the exercise and pick it', 'When you see “Photo added for the group”, you’re done. Everyone sees how each of you solved the same exercise, and you learn from one another.'],
        ['Got a better one? Swap it', 'Tap your photo, then “Replace”. Each exercise keeps one photo from you.']],
      s2: 'Adding to the trip album', s2l: [
        ['Open the album', 'Use the button here, or the “Share your photos” card in Essentials.'],
        ['Choose the expedition, then type your name and code', 'The same name and code you use on this site.'],
        ['Tap the + and select photos and videos', 'Pick many at once, straight from your gallery. A video can be up to 60 seconds long.'],
        ['Keep the album open until the upload ends', 'Then take a quick look to check everything arrived. The album does the sorting.']],
      faq: 'Questions along the way', q: [
        ['No signal', 'Keep shooting and upload when you’re back online. This site also opens without signal, once you’ve opened it online.'],
        ['The video won’t upload', 'Check that it’s 60 seconds or less. If it’s longer, trim it in your phone’s gallery and try again.'],
        ['My photo isn’t good enough', 'Upload it anyway. An exercise that didn’t work teaches the whole group, and you can always replace it.'],
        ['I uploaded the wrong one', 'In Field, tap the photo, then “Delete”. In the album, open the photo and tap Delete.'],
        ['I can’t sign in to the album', 'Type exactly the name and code you used here. Still stuck? Write in the trip’s WhatsApp group.']],
      n: { t: 'Before you set off', p: 'A two-minute read: what this site is for, and how to add your photos and exercises.', go: 'How it works', x: 'Close' },
    },
  };
  const css = `
#help .rh{padding-top:46px}#help>.wrap+.wrap{margin-top:48px}
@media (max-width:359px){.tabs button{font-size:10px}}
.hcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px}
.hcard{display:grid;align-content:start;gap:12px;padding:20px;border-radius:18px;border:1px solid var(--rule);background:rgba(254,251,241,.035)}
.hcard .ring{color:var(--gold-soft);border-color:rgba(228,170,124,.5)}
.hcard h4,.htwo h4{margin:0;font-size:20px;line-height:1.3}.hcard p,.htwo p{margin:0;color:var(--muted);font-size:15px}
.hcard .btn,.htwo .btn{justify-self:start;align-self:end}
.htwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:36px 28px}
.htwo>div{display:grid;align-content:start;gap:12px;min-width:0}
.htwo ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.htwo li{padding:12px 16px;border-radius:14px;border:1px solid var(--rule);font-size:15px;color:var(--muted)}.htwo li b{color:var(--amber)}
.hdemo{position:relative;pointer-events:none}.hdemo .ph,.hdemo .noph{aspect-ratio:16/10}
.hdemo .hplus{position:absolute;top:12px;inset-inline-end:12px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(10,9,8,.8);color:var(--amber);border:2px solid var(--amber);box-shadow:0 0 0 6px rgba(244,175,86,.25)}
.hplus svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.hsteps{margin:0;padding:0;list-style:none;counter-reset:h;position:relative;max-width:680px}
.hsteps li{counter-increment:h;position:relative;padding-block:4px 24px;padding-inline-start:54px}
.hsteps li:not(:last-child)::after{content:"";position:absolute;inset-inline-start:17px;top:42px;bottom:2px;width:1px;background:rgba(228,170,124,.5)}
.hsteps li::before{content:counter(h);position:absolute;inset-inline-start:0;top:0;width:35px;height:35px;border-radius:50%;display:grid;place-items:center;background:var(--amber);color:#0A0908;font-weight:700}
.hsteps b{display:block;font-size:17px;line-height:1.45}.hsteps span{color:var(--muted);font-size:15px}
.hgo{display:flex;flex-wrap:wrap;gap:10px}
.hq{display:grid;max-width:820px}.hq div{padding-block:14px;border-bottom:1px solid var(--rule)}.hq b{display:block;color:var(--gold-soft);font-size:16px}.hq span{color:var(--muted);font-size:15px}
.fhead .hlink{margin-inline-start:auto}
#t-help.hnew::after{content:"";position:absolute;top:7px;inset-inline-end:calc(50% - 20px);width:9px;height:9px;border-radius:50%;background:var(--amber);box-shadow:0 0 0 2px #0A0908;pointer-events:none}
#hnudge{position:fixed;z-index:29;inset-inline:12px;bottom:calc(var(--bar) + env(safe-area-inset-bottom) + 12px);margin-inline:auto;max-width:430px;display:grid;gap:8px;padding:16px 18px;border-radius:18px;background:#17110E;border:1px solid rgba(244,175,86,.6);box-shadow:0 18px 50px rgba(0,0,0,.55);animation:rise .6s var(--ease) backwards}
#hnudge b{font-size:17px;padding-inline-end:36px}#hnudge p{margin:0;font-size:14.5px;color:var(--muted)}#hnudge .btn{justify-self:start;border-color:var(--amber)}
#hnudge .hx{position:absolute;top:4px;inset-inline-end:4px;width:44px;height:44px;border:0;background:none;color:var(--muted);font-size:24px;line-height:1;cursor:pointer}
.journeying #hnudge{display:none}
@media (min-width:900px){#t-help.hnew::after{inset-inline-end:4px}}
@media (min-width:960px){#hnudge{bottom:auto;top:calc(var(--top) + 14px)}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const go = (to, label) => to.startsWith('http')
    ? `<a class="btn small" href="${to}" target="_blank" rel="noopener">${label} ↗</a>`
    : `<button class="btn small" type="button" data-go="${to}">${label}</button>`;
  const steps = l => `<ol class="hsteps">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
  const li = ([a, b]) => `<li><b>${a}</b> ${b}</li>`;
  const sec = (i, t, body, id = '') => `<section class="fsec"${id ? ` id="${id}"` : ''} style="--i:${i}"><div class="fhead"><h3>${t}</h3></div>${body}</section>`;
  // ic: the page's icon function; hero: its room header; demo: an exercise of this tour as {head, title, text, shot} (safe HTML)
  function html({ lang, ic, hero, demo }) {
    const w = W[lang] || W.en;
    const tile = `<div class="ftile k-exercise hdemo" aria-label="${w.a.ex}">${demo.head}<span class="hplus"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><h4>${demo.title}</h4><p>${demo.text}</p><div class="acts"><span class="toggle">${ic('tick')}<span>${demo.shot}</span></span></div></div>`;
    return hero(w.kicker, w.title, w.lede) + `<div class="wrap">
      ${sec(1, w.when, `<div class="hcards">${w.cards.map(([i, t, p, to, l]) => `<article class="hcard"><span class="ring">${ic(i)}</span><h4>${t}</h4><p>${p}</p>${go(to, l)}</article>`).join('')}</div>`)}
      ${sec(2, w.s0, steps(w.s0l) + `<div class="hgo">${w.s0go.map(([to, l]) => go(to, l)).join('')}</div>`, 'help-essentials')}
      ${sec(3, w.two, `<div class="htwo"><div><h4>${w.a.t}</h4><p>${w.a.p}</p>${tile}<ul>${li(w.a.plus)}${li(w.a.tick(demo.shot))}</ul></div><div><h4>${w.b.t}</h4><p>${w.b.p}</p><ul>${li(w.b.many)}${li(w.b.wa)}</ul>${go(ROLL, w.b.go)}</div></div>`)}
      ${sec(4, w.s1, steps(w.s1l), 'help-exercise')}
      ${sec(5, w.s2, steps(w.s2l), 'help-album')}
      ${sec(6, w.faq, `<div class="hq">${w.q.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`)}
    </div>`;
  }
  // the pointer to this tab, before and during the trip, until it is opened or closed once on this device
  function nudge({ lang, show }) {
    const old = document.getElementById('hnudge'), tab = document.getElementById('t-help');
    if (tab) tab.classList.toggle('hnew', show);
    if (old) old.remove();
    if (!show) return;
    const n = (W[lang] || W.en).n, d = document.createElement('aside');
    d.id = 'hnudge'; d.innerHTML = `<b>${n.t}</b><p>${n.p}</p><button class="btn small" type="button" data-go="help">${n.go}</button><button class="hx" type="button" data-hclose aria-label="${n.x}">×</button>`;
    document.getElementById('shell').appendChild(d);
  }
  const link = lang => lang === 'he' ? 'איך מעלים תמונה?' : 'How do I add a photo?';
  const pill = lang => (W[lang] || W.en).n.go;
  return { html, nudge, link, pill };
})();
