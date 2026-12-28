# MW Photo Tours · tours.mw.photography

Live site for MW Photo Tours expeditions. GitHub Pages serves the `main` branch of this repo at
https://tours.mw.photography (see `CNAME`). **Every push to `main` goes live within 1–2 minutes**, so
commit finished work straight to `main`; there is no build step.

## Layout
- `index.html`: landing page ("Which expedition are you joining?"), lists the tours from `tours.json`.
- `tours.json`: one entry per expedition: `path` (folder), `slug` (the id inside that page's
  `<script id="vault">`), `title`/`place` in `en` and `he`, `start`/`end` (YYYY-MM-DD), `cover`.
- `<tour>/index.html` (`manas-kaziranga/`, `iberian-lynx/`, `iberian-lynx-2027/`, `tigers/`, `pyrenees/`, `iceland/`, `ladakh/`, `kerkini/`, `vietnam/`): one expedition each, with its
  own `img/`, `map/`, `photos/`. The trip content is encrypted in `<script id="vault">` with the
  expedition code (PBKDF2 + AES-GCM); never try to read or guess codes, and never write a code into a file.
- `assets/members.js`: loaded by every tour. Traveler name on the code screen, Supabase sync of lists and
  progress. No photo uploading anywhere (removed 27.12.2026, the manager's decision: no + on cards, no group shots, no gold
  dots, no "Shared photos" in the admin). Photos already uploaded stay in Supabase (`photos` table, `tour-photos` bucket);
  never delete them without explicit approval. When you change it, bump `?v=` in every tour page.
  It also puts a name badge (`#mw-who`, initials + first name) in the top bar: tap it for the full name and
  "Not you? Sign out" (back to the name + code screen; the next person starts clean).
- `admin/`: Matan's admin (Supabase login): connect an expedition once with its code, see the code, change it
  ("Change code": `supabase-update-change-code.txt`; only the Supabase code changes, the page stays locked with the code it was
  connected with, which travelers never need again; the old code stops working, travelers who joined stay in),
  add the traveler list (each with optional names in other languages, e.g. Hebrew; any of them signs in:
  `supabase-update-other-names.txt`, `tour_travelers.other_names`; each row has a ⋯ menu: Edit (name + other names,
  `admin_update_traveler`) and Remove; only a name on it can join: first, middle or last name, then the code; an empty
  list means no one can join; the first sign-in needs a connection, there is no code-only way in).
  Tapping a traveler's name opens `<tour>/?as=<member or list id>` (also before they joined): that traveler's view,
  read only (`assets/viewas.js` keeps their lists in that tab so the admin's own are untouched).
- `assets/`: favicon set (same as the MWP site), logo, contour image, `fonts.css` + `fonts/`.
- Type, on every page: one font, Google Sans, in Hebrew and English (brand kit, December 2026; changed from Heebo 27.12.2026),
  kept in `assets/fonts/` (no Google Fonts). Font stacks start "MW Hebrew" (the brand kit's Google Sans Regular + Bold,
  Hebrew letters only), "MW Sans" (Google Sans web files). No other fonts.
- Supabase project `uiydebfzuxnxjqcnrylv`. Setup and updates are plain `.txt` files (not `.sql`).

## Every expedition gets the same features (fill them in the vault when making a new one)
- Map: each day its own frame; park days a `spot` (gold ring + label) where the day happens.
- Per-traveler flights: `personal` entries matched by name (Manas & Kaziranga is the example).
- Header photos (`heroes.<room>`): HD (about 2560 px wide), `focus`, optional `tall` (people photos),
  optional `phone` image + `phoneFocus` when the subject would sit under the title on a phone.
  Header words always sit like Manas: at the start side (left in English, right in Hebrew), never moved beside the subject.
- Top bar on desktop (960 px+): `fitTop()` measures it and, only when the tabs would crowd the sides, steps down:
  `tc1` name badge = initials, `tc2` countdown = plane icon (full text as tooltip), `tc3` tabs = icons (names as tooltips).
- Facts row (Length, Group size…): round gold-edged icon rings, icon centred (`.fact .ring`; the text rule is `.fact>div>span`).
- Leader role line: "Expedition leader, founder of MW Photo Tours" (`leader.role`), on every expedition.
- Leader email: travelers see contact@mw-phototours.com. Vaults built before 28.12.2026 still hold the old address; the page swaps it
  when it shows it (`mailNow`). New vaults use the new address.
- Leader room: no "behind the scenes" photo/caption (`leader.band` is ignored); bio and story in one column.
- Leader: optional `leader.web` adds a third button (globe) beside WhatsApp and Instagram; its label is "Website" unless the
  vault sets `ui.<lang>.l.web` (Ladakh: Matan's digital business card, contactmatan.mw.photography, "My business card", 18.11.2026).
- Leader: optional `leader.story` {he, en: {kicker, by, text[]}}, shown in the text column beside the photo.
- Two or more leaders: vault `leaders: [{name, role, photo, roles, bio, story, wa, waText, phone, email, instagram,
  facebook, web}]` turns the Leader room into one expandable card each (`leaderCards`), with that leader's details,
  contact and social links; no photo = initials. Iceland has Matan + Kelvin Yuen (photos/kelvin.jpg), both "Expedition leader" (never co-leader).
- No photo beside the Flights block.
- Last expedition day (`final`, set by `markLast` before the traveler's flights are added): a farewell line (`I.bye`, he/en)
  in place of its text in the day-by-day and on the map day card; that day shows no activities (no look-for, photo
  exercise or schedule). Same wording on every tour. The first expedition day has no tasks either (`markLast` empties
  `look` and drops `exercise` on both days). A last day with `full: true` in the vault is a real field day: it keeps its text, schedule,
  look-for and exercise, and shows no farewell (Kerkini day 4, the pelican shore session, 12.12.2026).
- Phrases (`phrases.words`): a word with `as` (native script) shows that script in gold beside it; a word without `as`
  (Ladakhi, Latin only) shows the word itself in gold, one column (`.w.solo`), 18.11.2026.
- Story kinds: wildlife, conservation, legend, culture, history, food, landscape, sky (the last two came with Iceland).
- A tour without photos yet works: no `heroes` = plain room headers, stories/field cards show the contour placeholder,
  `tours.json` `cover: ""` shows an icon. Iceland (`iceland-2026`) has its cover, heroes, most stories,
  field cards and all exercises photographed (Kelvin's photos, 12.10.2026); still without photo: story food;
  field arnarstapi, diamond.
- Map layers (`map/*.webp` + the `geo` block): Iceland's are drawn, not satellite (Natural Earth land/glaciers, geoBoundaries
  coast, shaded relief), detail layers fade at their edges; `geo.credits` replaces the default credit line.
- Flights block header: "Add flights" / "הוספת טיסות" with a round + and a round calendar icon ("Add to
  calendar") side by side right after it (no per-tour title override). The top of Essentials has one "Flights" pill
  (jumps to the block); adding happens only in the block. In Essentials the Flights block comes first, above the
  Day by day (the pills follow the same order: Flights, Day by day).
- Map pictures live on a canvas (`#mapcv`, `drawPics()`), drawn on every camera move, never inside the SVG (28.12.2026: iPhones
  dropped the whole SVG picture mid-flight, half a second of black map). The SVGs hold only lines and glows. Only the part of each
  picture on screen is drawn, and `world-base` only where the tour's own world map ends. Keep each map picture at about 2000 px or less.
- Flights, typed by each traveler: the + in the Flights block header (`assets/flights.js`: From/To picked from
  `assets/airports.js`, 3,244 airports with scheduled service from OurAirports, loaded when the sheet opens; date, times,
  flight no. optional; times: one field each that opens hour (00–23) / minute scroll wheels; 24-hour everywhere,
  e.g. 13:05). No file reading any more (ticket upload was removed 12.10.2026). Rows are kept in
  `mw-tour-<slug>-flights` with each airport's code, city and lonlat, synced to the traveler's own account; private from other travelers. The admin page has a "Flight details" button beside each name, and "Download flights (PNG)" per expedition for each
  traveler's flights under their name, and the admin's view-as shows them in that traveler's Essentials (read only, no +) (`admin_flights()`, `supabase-update-admin-flights.txt`); pages say "Only you and Matan see them". The Flights block (`flightRows()`) always lists the tour's own flights inside its
  area (vault `flights.rows` with both `from` and `to`, e.g. Manas DEL→GAU / GAU→DEL, personal patches applied) plus the
  traveler's own, merged and sorted by date (a typed copy of a tour flight shows once); "Add to calendar" exports them all.
  Each row: date + weekday, departure time with → arrival under it, route codes, flight no. as a pill (all in the one
  sans font); a missing time/flight no. shows "Time TBC" / "Flight no. TBC" (Manas GAU→DEL for travelers with no personal entry).
  No note under the flights (`flights.<lang>.note` is not shown): meeting points and terminals belong in the day-by-day text.
  Flights Matan already has for a traveler: vault personal patch `tickets` (same shape as typed flights: from/to codes,
  cities, LL, iso, time, arrive, flight). They act like the traveler's own (map, day-by-day, list, calendar) without the
  pencil; a typed copy shows once. Manas uses this (EY 596 + EY 216 on 31.10 for both personal groups; Hadar, Matan, Esther also EY 217 DEL→AUH 11.11 and EY 101 AUH→MAD 12.11);
  Iceland has one personal entry, for Matan only (names "Matan Sharon"/"Matan Wild"/"מתן שרון"/"מתן ווילד", all the same Matan; LY 337 TLV→AMS + FI 501 AMS→KEF 08.12,
  FI 454 KEF→LHR + LY 318 LHR→TLV 17.12, added 19.10.2026);
  Ladakh has one personal entry, for Matan only (same four names; AI 140 TLV→DEL 10.01, AI 2463 DEL→IXL 11.01,
  AI 2464 IXL→DEL 20.01, AI 139 DEL→TLV 21.01, added 18.11.2026);
  Ladakh plan (Matan, 28.12.2026): nights Leh 1, Chemrey 2, Uley 6, Delhi 1 (Radisson Blu Plaza, 20.01). The group's flight IXL→DEL on day 10 is `fl-back`;
  Matan's personal patch drops that line, since his own ticket draws it.
  Kerkini the same (IZ 223 TLV→SKG 11.02, IZ 224 SKG→TLV 14.02, added 18.11.2026). Other travelers, and other expeditions, add their own.
  Each flight has a small pencil that opens the sheet on that row.
  Flights shape the map (`withTickets`, rebuilt from `RAW` + `buildMap()` on save): each flight becomes a flight line
  between its airports (new airport places `u-<code>`), and the group's own flight lines are dropped on the days of the
  traveler's way out (dates up to the first day) or back (from the last day), with the airports only those flights used
  (Tel Aviv, a stopover; the airport where the group meets the trip stays). A flight on a trip day goes on that day
  (before the day's route on the way out, after it on the way back); every other date gets its own day, before the trip
  (numbered below the first day, so day numbers can be 0 or negative: `INTRO = -999` marks "no day chosen") or after it.
  The day-by-day follows too: the traveler's own flight days say their flights; the expedition's days keep all their
  text, with the traveler's flights on them as extra lines.
  Every tour map has `../assets/world-base.webp` (Blue Marble, whole world) as its first image, so far-away origins show land.
  Saved flights carry `by` (the member id) and `v: 3` (typed flights; earlier saves are ignored); only that traveler sees them. `members.js` keeps one owner per browser
  (`mw-tour-<slug>-owner`): when a different traveler signs in there, the lists/field/flights on it are cleared first.
  Server side one browser = one traveler per expedition (`supabase-update-one-traveler-per-browser.txt`: trigger on
  member_devices), so a browser used for two names never saves into the other person's account.

## The "?" tab ("עזרה" / "Help"), on every tour (Matan, 26.12.2026)
- What the site is for and how to use it: before / in the field / every evening, photo exercises ("Shot" ticks one off; nothing is
  uploaded), Essentials (flights, ticking the lists, what saves by itself, calendar, home screen; `help-essentials`, with a "How it works"
  pill at the top of Essentials), phone photos and videos to roll.mw.photography, steps and questions. All its words and styles are in `assets/guide.js`
  (`window.MWGuide`, loaded before the page script); bump its `?v=` in every tour page when it changes. The page only calls it
  (`renderHelp`, `helpNudge`); the example exercise is the tour's own first one with a photo. Not in the vault.
- Before and during a trip, a small card on Today (never remove it, Matan 28.12.2026) and a gold dot on the tab point there, until it is opened or closed once on that
  device (`mw-tour-<slug>-help`); never after the trip, never in the admin's view-as. Direct link: `<tour>/#help` (works after sign-in).
- "How do I add a photo?" pill: only on the "Share your photos" card in Essentials (the album on roll.mw.photography).

## The 2027 layout (27.12.2026), same on every tour
- One shared layer on top of each page's own code: `assets/next.js` + `assets/next.css` (everything scoped under `html.nx`), fed by
  `window.MWX`, a small set of the page's own functions and state exposed just before `// ---------- start ----------`.
  Bump their `?v=` in every tour page when they change. A new tour copied from an existing folder has it all.
- Six tabs (Album and "?" back on the bar, Matan 28.12.2026; keep them visible on every tour): Today (`#today`, the opening tab), Map (`route`), Field, Essentials, Album (`#nx-album`, built in `next.js`, opens this tour's own album, `roll.mw.photography/<tour folder>`; the Essentials card and Help link there too), "?" (Help). Stories sits beside Field behind a switch
  (`#nx-seg`, steps away while scrolling); Leader opens from Today. The Stories and Leader tab buttons still exist, hidden.
- Today follows `tripState()`: before = countdown, "Ready for the trip" ring (flights added, each packing list, Help read),
  first-day card, leader card; during = today's plan, golden-light times (the hour after sunrise, the hour before sunset),
  sunset countdown, stay, look-for, today's exercise, tomorrow, the traveler's own record; after = recap totals + record.
- Map on phones: the day card and the day strip are one sheet at the foot of the map (swipe up/down = the card's chevron);
  kept simple (28.12.2026, she asked for tidy): folded = date + title on one line and one arrow, then the day numbers alone
  (no day pill, no close button, no side arrows, no dates under the numbers; the strip slides).
  story filters show their names. The floating back arrow shows on the map only. The opening flight plays on the first Map visit.
- Brand look (brand kit December 2026 + the tour pages on mw-phototours.com), all in `next.css`: thin headings in the cream-to-copper
  gradient, copper titles, amber only as light (lines, rings, bars; never text), icons in one ink, pills with a thin amber or copper
  line. The tabs are a dark glass pill with a thin copper line, the open tab a ring of light (the light bar was rejected 28.12.2026). The map follows it too: a fine amber route with a soft light, stops as dots
  the line passes through, names in pills, the chosen day as a ring of light.
  The older rooms follow it (28.12.2026): section headings thin in the gradient, card titles copper, outline buttons; a title on a
  header photo stays light (paper to cream). One background on every room, Leader included (warm black into night teal;
  the per-room tints and the light Leader page were dropped 28.12.2026).
- Flights block: one card per flight, departure-board style (CSS only, same `.fl` markup).
- Packing lists (`.ess` with `.chk`): progress bar + "Hide packed" (`mw-tour-<slug>-nxhide`, this device only).
- Field: each card shows its day(s) (`.nx-when`, opens that day on the map). "Seen" records the date in `fieldState.log[id] =
  {d, n}`; `n` is the traveler's own note (160 characters). It is part of the `field` state, so it syncs with the account.

## Rules
- Every expedition, now and future, has the same interface as Manas & Kaziranga (the reference): a UI change to
  one tour goes into all the others too (only the vault, the map data and the photos differ between them).
- Per-traveler trip: the vault may hold `personal: [{names, patch}]`. The page applies the first entry whose
  name's words all appear in the signed-in traveler's name (from `mw-tour-<slug>-member`): the patch merges into
  the trip (objects merge, arrays/values replace, null removes, `days` keyed by day number). Manas & Kaziranga
  uses it for each traveler's return flight from Guwahati. The trip starts in Delhi (the group meets in DEL arrivals,
  31.10 19:20); there is no group flight from Tel Aviv, each traveler adds their own flights.
- Day card on phones (< 760 px): opens small (day, date, title) so the map stays visible; the chevron or a tap on the
  card opens the full card (`cardFull`, kept while moving between days). Desktop always shows the full card. (17.11.2026)
- Map days: each day has its own frame (`steps[].bbox`); days in a row with the same frame are spread automatically
  (`spreadDays`). A park day can carry `spot: {lonlat, he, en}`: a marked, labelled place shown on that day only.
- The Flights block never shows a photo beside it (even if the vault has one); keep it that way in new tours.
- `iberian-lynx-2027/` (`lynx-2027`, 15–18.04.2027) is a copy of `iberian-lynx/` with its own code: dates moved, the
  November season text (lynx cubs, deer rut, weather) rewritten for April, no personal entries yet (1.12.2026). Group size "To be confirmed" and no meeting time
  (no 11:00, Time TBC) until monday has them; spring text checked against sources 1.12.2026.
- `tigers/` (`tigers-2027`, India Tigers, Bandhavgarh & Kanha, 26.3–3.4.2027), built 1.12.2026 from the website, PDF and monday:
  Sentinel-2 map layers (delhi, region, bandhavgarh, kanha), OSM road Kings Lodge → Kanha Earth Lodge, a flight-style line
  Delhi ⇄ the parks (domestic airport not confirmed yet), one spot per safari day spread across each park (zones not known yet),
  stories fact-checked. Build files: the session's `tigers-map/build/` (build_geo.py, build_trip.py, stories.py).
- `vietnam/` (`vietnam-2027`, Vietnam Wildlife & Culture, 13–24.5.2027, designed with Supreet Sahoo), built 10.12.2026 from the website,
  its brochure PDF and monday: Sentinel-2 layers (south, Cat Tien, Da Nang/Son Tra, north, Van Long, Hanoi), OSRM roads, flight lines
  SGN→DAD (17.5) and DAD→HAN (20.5), times/numbers TBC; hotels and nights 1–2 not known yet; Ma Da hides placed at the Dong Nai reserve HQ.
  Stories fact-checked 10.12.2026. Build files: the session's `vietnam-map/build/`. The 2028 Vietnam tour is not built.
- A new expedition: copy an existing tour folder as the template, give it its own vault/maps/photos,
  add it to `tours.json` with its `slug`, then Matan connects it once in `/admin`.
- Every new expedition must have the "?" (Help) tab from day one (Matan, 26.12.2026): how to use the site, and that the Field tab holds
  photo tasks the travelers carry out as part of the trip. It comes with the copied template (`assets/guide.js`, `renderHelp`); before
  publishing, open `<tour>/#help` in Hebrew and English and check that the tour has its own photo exercises in Field (one is the example there).
- Pages are Hebrew-first with English; check both and phone width before pushing.

- Photos added after a vault is locked: `<script id="covers" type="application/json">` on the tour page, `{stories|animals|exercises:
  {id: {photo, thumb, focus}}}`; `withCovers` fills only items with no photo. Ladakh uses it for Matan's Thiksey and Shanti Stupa photos.
- The 2027 layout went live 28.12.2026.

## Photo inspiration sheets (28.12.2026)
- `<tour>/inspiration/index.html`: frames, techniques and a shot list; opens without a code, so no personal details. Kerkini (Hebrew only,
  Omer Parchi's photos, credited) and Ladakh (Hebrew + English). A row on Today and at the top of Field opens it (`INSP` in `next.js`:
  add a tour there with its pictures, which also keeps the sheet on the phone for offline).

## Offline (in the field without signal)
- Each tour folder has `sw.js` (one line: `importScripts('../assets/sw-core.js')`); the page registers it. A new tour needs its own `sw.js`.
- `assets/sw-core.js`: the page from the network when there is signal and from the phone without; pictures, map layers, fonts and
  scripts from the phone first (unversioned files refreshed quietly); group shots kept once seen; other Supabase calls always online.
- `members.js` `keepOffline()`: once the expedition is open (and online), sends every map layer, photo, thumbnail and font the page uses,
  so the whole expedition opens later without signal. Bump `V` in sw-core.js to drop everything saved before.
- Essentials starts with a "Share your photos" card on every tour (`ess-roll`, built in `renderInfo`, not in the vault): link to
  roll.mw.photography, the shared photo dump, instead of WhatsApp; same sign-in as the tour page (same name and code). Hidden in the viewer. 14.12.2026.

## Smooth and clean on phones (21.12.2026, on every tour)
- Light mode (`body.lite`) is only for phones under 25 frames a second (median frame over 40 ms), and only for that visit
  (`sessionStorage`); the old "forever" flag in `localStorage` is removed on load. In light mode the top and bottom bars are solid.
- Frosted glass (backdrop blur) only on the top bar, the bottom tabs, the day card, the timeline and the pop-up; never on the
  small round map buttons or the story filters (solid `rgba(10,9,8,.82)`).
- While the camera flies by itself (`fly`, `flyOn`), the map's lines are drawn wider and softer (`FLY_WIDE`), so they are redrawn
  far less often on the way; they are redrawn sharp when the flight ends. A finger drag or pinch never gets the soft picture.
- Names on the map step aside (`declutter`, class `cov`): a plain map name fades under a stop's tag, a story pin, a count,
  the stories circle or the day's spot; an airport tag fades under a stop, the spot or the circle. Sizes are measured once at rest.
- Hover looks sit inside `@media (hover:hover)`; buttons have a small press (`:active`); no tap highlight.
- Story pins pop in with the Web Animations API (no forced re-measure); a route line that hasn't changed isn't rebuilt.
- `members.js` saves the expedition for offline in an idle moment, 14 s after opening (not during the opening flight).
- The change scripts: the session's `tools/polish_20261221.py` and `tools/polish_20261221_b.py`.
