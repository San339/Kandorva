/* Kandorva trip guide. Runs entirely in the visitor's browser: no server, no tracking, no made-up answers.
   Every reply comes from the facts below. Anything it does not know goes to WhatsApp. */
(function () {
  'use strict';
  var WA = '94741243475';
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var OUT = 'M78 22 C70 19 50 22 46 27 C43 33 58 47 57 57 C56 67 47 81 41 88 C35 95 23 92 22 99 C21 106 32 120 36 130 C39 141 45 151 43 162 C42 172 30 185 26 193 C23 202 21 203 22 214 C24 226 34 248 36 262 C38 276 34 287 34 298 C34 309 34 317 36 327 C38 336 41 346 44 356 C47 366 50 377 55 388 C60 398 67 414 75 421 C82 428 92 426 99 427 C105 429 107 434 114 433 C120 432 128 426 136 422 C144 419 153 415 162 412 C171 409 181 409 188 404 C195 399 197 389 204 382 C210 376 221 372 228 364 C235 357 242 351 245 336 C247 321 245 291 243 275 C240 260 235 252 230 244 C225 235 220 238 212 223 C204 208 189 170 181 154 C173 139 169 137 165 130 C161 124 161 121 157 115 C153 108 144 99 141 94 C138 88 142 86 138 81 C133 76 122 68 115 62 C107 56 100 51 94 44 C87 38 86 25 78 22 Z', VB = '8 8 240 440', XY = {"sigiriya": [132, 219], "dambulla": [120, 230], "anuradhapura": [94, 180], "polonnaruwa": [157, 221], "minneriya": [144, 212], "kandy": [119, 289], "nuwara": [134, 325], "horton": [136, 341], "ella": [162, 333], "adams": [105, 340], "yala": [201, 381], "udawalawe": [145, 379], "galle": [78, 418], "mirissa": [101, 427], "hikkaduwa": [66, 410], "bentota": [55, 381], "trincomalee": [178, 154], "arugam": [241, 337], "jaffna": [54, 40], "colombo": [39, 327], "negombo": [38, 298]};

  var TOURS = {
    beach: { n: 'Beach Tour', d: 6, u: 'tour-beach-tour.html', s: 'Bentota, Galle Fort and Mirissa, with whale watching' },
    cultural: { n: 'Cultural Tour', d: 7, u: 'tour-cultural-tour.html', s: 'The ancient cities, Sigiriya, Kandy and Colombo' },
    wildlife: { n: 'Wildlife Tour', d: 8, u: 'tour-wildlife-tour.html', s: 'Sigiriya, a Minneriya safari, tea country and Galle' },
    mini: { n: 'Mini Round Tour', d: 9, u: 'tour-mini-tour.html', s: 'Sigiriya, Kandy, Ella, a Yala safari and the coast' },
    highland: { n: 'Highland Tour', d: 11, u: 'tour-highland-tour.html', s: 'Kandy, Horton Plains, Ella, Yala and Mirissa' },
    round: { n: 'Round Tour', d: 14, u: 'tour-round-tour.html', s: 'The full circle, from the ancient cities to the south coast' }
  };
  var FIVE = ['cultural', 'wildlife', 'mini', 'highland', 'round'];

  /* m = best months (1-12), dr = rough drive from the airport, a = other names people type */
  var P = {
    sigiriya: { n: 'Sigiriya', w: 'The rock fortress', img: 35606860, alt: 'Sigiriya Rock from above', b: 'A 5th-century king built his palace on top of this rock. You climb past water gardens, wall paintings and the Mirror Wall to a wide view over the forest.', time: 'Half a day', m: [1, 2, 3, 4, 6, 7, 8, 9, 12], tip: 'Go at opening time, before the heat.', q: 'Why would a king build his home on a rock?', t: FIVE, r: 'post-why-you-must-visit-sigiriya-rock-fortress.html', dr: '4 hours', i: ['history', 'hills', 'first', 'family'], a: ['lion rock', 'sigiria', 'sigirya', 'pidurangala'] },
    dambulla: { n: 'Dambulla', w: 'The cave temples', b: 'Five caves filled with Buddha statues and painted ceilings, in use for about 2,000 years. It is close to Sigiriya, so most people see both.', time: '2 hours', m: [1, 2, 3, 4, 6, 7, 8, 9, 12], tip: 'Cover your shoulders and knees.', q: 'Who painted the cave ceilings?', t: FIVE, dr: '4 hours', i: ['history'], a: ['cave temple', 'cave temples', 'golden temple'] },
    anuradhapura: { n: 'Anuradhapura', w: 'The first great capital', b: 'A royal capital for well over a thousand years. Huge dagobas, old ponds and the sacred Sri Maha Bodhi tree still draw pilgrims every day.', time: 'Half to a full day', m: [1, 2, 3, 4, 6, 7, 8, 9, 12], tip: 'You walk barefoot at the shrines, so bring socks for hot stone.', q: 'How did this kingdom store water through the dry season?', t: ['cultural', 'mini', 'highland', 'round'], dr: '4 hours', i: ['history'], a: ['anuradapura', 'anuradhapuraya', 'sri maha bodhi'] },
    polonnaruwa: { n: 'Polonnaruwa', w: 'The medieval capital', img: 39339592, alt: 'Stone columns at Polonnaruwa', b: 'Palace ruins, temples and giant Buddha figures cut from one rock face. It is compact and flat, so it is easy to explore by bicycle.', time: 'Half a day', m: [1, 2, 3, 4, 6, 7, 8, 9, 12], tip: 'Hire a bicycle at the entrance.', q: 'Who carved the Gal Vihara Buddhas?', t: ['cultural', 'round'], dr: '5 hours', i: ['history'], a: ['polonaruwa', 'gal vihara'] },
    minneriya: { n: 'Minneriya', w: 'The elephant gathering', b: 'As the old reservoir shrinks in the dry season, large herds of wild elephants come to the fresh grass. A jeep safari is the way to see them.', time: 'An afternoon', m: [7, 8, 9, 10], tip: 'Herds sometimes move to nearby Kaudulla or Hurulu. Local guides know where they are that day.', q: 'Why do the elephants gather here?', t: FIVE, r: 'post-a-guide-to-sri-lanka-wildlife.html', dr: '4 to 5 hours', i: ['wildlife', 'family'], a: ['kaudulla', 'elephant gathering', 'the gathering', 'habarana'] },
    kandy: { n: 'Kandy', w: 'The last royal capital', img: 322437, alt: 'Kandy Lake', b: 'A lively hill city around a lake, and home of the Temple of the Tooth. The botanical gardens at Peradeniya are a short drive away.', time: '1 to 2 days', m: [1, 2, 3, 4, 7, 8, 12], tip: 'The Esala Perahera festival is usually in July or August. Book early.', q: 'What happens during the Esala Perahera?', t: FIVE, r: 'post-things-to-do-in-kandy-sri-lanka.html', dr: '3 to 4 hours', i: ['history', 'hills', 'first', 'family'], a: ['candy', 'temple of the tooth', 'tooth temple', 'peradeniya', 'perahera'] },
    nuwara: { n: 'Nuwara Eliya', w: 'Tea country', img: 38974699, alt: 'Tea estates in the hills', b: 'Cool, misty hills covered in tea. Visit a tea factory, taste it fresh, and walk around Gregory Lake in the town nicknamed Little England.', time: '1 to 2 days', m: [1, 2, 3, 4], tip: 'Bring a warm layer. Nights are cold.', q: 'How does a leaf become a cup of Ceylon tea?', t: ['wildlife', 'mini', 'highland', 'round'], r: 'post-exploring-sri-lankas-tea-country.html', dr: '5 to 6 hours', i: ['hills', 'tea', 'first'], a: ['nuwara', 'nuwaraeliya', 'nuwara eliya', 'tea country', 'little england', 'tea factory', 'tea plantation'] },
    horton: { n: 'Horton Plains', w: 'World’s End viewpoint', b: 'A high, open plateau with a loop walk to World’s End, where the ground drops away for hundreds of metres. Baker’s Falls is on the same path.', time: 'A morning', m: [1, 2, 3, 4], tip: 'Start at dawn. Cloud often covers the view by mid-morning.', q: 'What lives up here in the cloud forest?', t: ['mini', 'highland', 'round'], dr: '6 to 7 hours', i: ['hills', 'hiking'], a: ['horton plain', 'worlds end', 'world s end', 'bakers falls'] },
    ella: { n: 'Ella', w: 'The hill-country railway', img: 38974687, alt: 'Nine Arch Bridge near Ella', b: 'A small town of cafés and trails. Walk up Little Adam’s Peak, then watch a train cross the Nine Arch Bridge through the tea.', time: '2 days', m: [1, 2, 3, 4, 7, 8], tip: 'Reach the bridge early. Mornings are clearer and quieter.', q: 'When does the next train cross the bridge?', t: ['mini', 'highland', 'round'], r: 'post-things-to-do-in-ella-sri-lanka.html', dr: '6 to 7 hours', i: ['hills', 'hiking', 'tea', 'first', 'couple'], a: ['nine arch', 'nine arches', 'nine arch bridge', '9 arch', 'little adams peak', 'little adam s peak', 'ella rock'] },
    adams: { n: 'Adam’s Peak', w: 'The pilgrims’ mountain', b: 'Thousands of steps climbed at night to see the sunrise from a summit that several religions hold sacred. Lights and tea stalls line the path in season.', time: 'One night', m: [1, 2, 3, 4, 12], tip: 'The pilgrim season runs from the December full moon to the May full moon.', q: 'Whose footprint is at the top?', t: [], dr: '4 to 5 hours', i: ['hiking', 'history'], a: ['adams peak', 'adam s peak', 'sri pada', 'sripada'] },
    yala: { n: 'Yala', w: 'Leopard country', img: 31900999, alt: 'Wild elephants in Sri Lanka', b: 'The best-known safari park, with leopards, elephants, crocodiles, bears and many birds. You explore by jeep at dawn or in the late afternoon.', time: '1 day', m: [2, 3, 4, 5, 6, 7], tip: 'Some blocks close in the dry season. In 2026 Blocks 1 and 2 closed from mid-September to mid-October.', q: 'How do people here live alongside wild elephants?', t: ['mini', 'highland', 'round'], r: 'post-a-guide-to-sri-lanka-wildlife.html', dr: '5 to 6 hours', i: ['wildlife', 'first'], a: ['leopard', 'leopards', 'yala national park'] },
    udawalawe: { n: 'Udawalawe', w: 'Elephants all year', b: 'Open grassland around a reservoir where wild elephants are seen in every season. It is calmer than Yala and good for a first safari.', time: 'Half a day', m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], tip: 'The Elephant Transit Home nearby cares for orphaned calves and returns them to the wild.', q: 'How are orphaned elephants returned to the wild?', t: [], r: 'post-a-guide-to-sri-lanka-wildlife.html', dr: '4 to 5 hours', i: ['wildlife', 'family'], a: ['uda walawe', 'udawalawa', 'udawalawe national park'] },
    galle: { n: 'Galle Fort', w: 'The fort and the south', img: 27669331, pos: '50% 30%', alt: 'The clock tower in Galle Fort', b: 'A walled seaside town started by the Portuguese and rebuilt by the Dutch. Families still live among its cafés, galleries and old streets. Unawatuna beach is close by.', time: 'Half to a full day', m: [1, 2, 3, 4, 12], tip: 'Walk the ramparts at sunset.', q: 'What is different about the Portuguese and Dutch buildings?', t: ['wildlife', 'mini', 'highland', 'beach', 'round'], r: 'post-things-to-do-in-down-south-sri-lanka.html', dr: '2 to 3 hours', i: ['history', 'beach', 'couple', 'first', 'family'], a: ['galle', 'gale', 'gall', 'unawatuna', 'dutch fort', 'jungle beach'] },
    mirissa: { n: 'Mirissa', w: 'Whales and sunsets', img: 33190726, alt: 'Sri Lanka’s southern coast from above', b: 'A relaxed beach town on the south coast. Boats go out in the morning to look for blue whales, and Coconut Tree Hill is the place for sunset.', time: '2 days', m: [1, 2, 3, 4, 11, 12], tip: 'Choose a boat that keeps its distance from the whales.', q: 'Why do blue whales come so close to this coast?', t: ['highland', 'beach', 'round'], r: 'post-the-best-hidden-beaches-in-sri-lanka.html', dr: '3 hours', i: ['beach', 'whales', 'couple', 'first'], a: ['mirisa', 'coconut tree hill', 'weligama'] },
    hikkaduwa: { n: 'Hikkaduwa', w: 'Coral and surf', b: 'An easy-going beach town with a reef near the shore, sea turtles, beginner-friendly surf and plenty of places to eat.', time: '1 to 2 days', m: [1, 2, 3, 4, 11, 12], tip: 'Look at the turtles, but do not touch or feed them.', q: 'Where is the reef recovering?', t: ['mini'], dr: '2 to 3 hours', i: ['beach', 'surf', 'family'], a: ['hikka', 'hikaduwa'] },
    bentota: { n: 'Bentota', w: 'River and calm water', b: 'A long golden beach with water sports on a calm lagoon. The Madu River boat trip winds through mangroves and small islands nearby.', time: '1 to 2 days', m: [1, 2, 3, 4, 11, 12], tip: 'Do the river trip early or late, when it is cooler.', q: 'Who lives on the river islands?', t: ['beach'], dr: '2 hours', i: ['beach', 'family', 'couple'], a: ['madu river', 'benthota', 'beruwala'] },
    trincomalee: { n: 'Trincomalee', w: 'The east coast', b: 'Clear, calm water at Nilaveli and Uppuveli, snorkelling around Pigeon Island, and a Hindu temple on a cliff above the sea.', time: '2 to 3 days', m: [4, 5, 6, 7, 8, 9], tip: 'This is the beach to choose when the south coast has its rough season.', q: 'Why was this harbour fought over for centuries?', t: [], r: 'post-the-best-hidden-beaches-in-sri-lanka.html', dr: '6 hours', i: ['beach', 'whales', 'family'], a: ['trinco', 'nilaveli', 'uppuveli', 'pigeon island', 'trincomale'] },
    arugam: { n: 'Arugam Bay', w: 'The surf town', b: 'Sri Lanka’s best-known surf spot, with waves for beginners and experts, and a laid-back street of cafés behind the beach.', time: '2 to 4 days', m: [4, 5, 6, 7, 8, 9], tip: 'Kumana National Park is close, for birds and quieter safaris.', q: 'Which point suits a first-time surfer?', t: [], r: 'post-the-best-hidden-beaches-in-sri-lanka.html', dr: '7 to 8 hours', i: ['beach', 'surf'], a: ['arugam', 'arugambay', 'arugam bay'] },
    jaffna: { n: 'Jaffna', w: 'The Tamil north', b: 'A different side of the island: Nallur temple, a Dutch fort, quiet islands and some of the best crab curry in the country.', time: '2 to 3 days', m: [2, 3, 4, 5, 6, 7, 8], tip: 'The Nallur festival is usually in August.', q: 'What makes Jaffna food different?', t: [], dr: '7 hours', i: ['history', 'food'], a: ['yalpanam', 'nallur'] },
    colombo: { n: 'Colombo', w: 'The capital by the sea', img: 38319081, alt: 'Colombo’s skyline', b: 'Old markets like Pettah beside new towers. See Gangaramaya Temple and the National Museum, then eat by the sea at Galle Face Green.', time: '1 day', m: [1, 2, 3, 12], tip: 'It works best on your last day, close to the airport.', q: 'Which parts are colonial, and which are brand new?', t: ['cultural', 'wildlife', 'round'], dr: '1 hour', i: ['history', 'food', 'city'], a: ['pettah', 'galle face', 'lotus tower', 'gangaramaya'] },
    negombo: { n: 'Negombo', w: 'Beside the airport', b: 'A fishing town with a long beach, a busy fish market and old canals. It is the easiest first or last night after a long flight.', time: '1 night', m: [1, 2, 3, 12], tip: 'Visit the fish market in the morning.', q: 'Why is this town called Little Rome?', t: FIVE, dr: '30 minutes', i: ['beach'], a: ['negambo'] }
  };
  var KEYS = Object.keys(P);

  var INT = {
    beach: { l: 'beaches', re: /\b(beach(es)?|sea|ocean|swim(ming)?|snorkel(l)?ing|snorkel|diving|coast|sand|relax(ing)?)\b/ },
    whales: { l: 'whales and dolphins', re: /\b(whales?|dolphins?)\b/ },
    surf: { l: 'surfing', re: /\b(surf(ing|er|ers)?|waves)\b/ },
    wildlife: { l: 'wildlife', re: /\b(wild ?life|safaris?|animals?|elephants?|birds?|national parks?|bears?|crocodiles?)\b/ },
    hiking: { l: 'hiking', re: /\b(hik(e|es|ing)|trek(king)?|climb(ing)?|trails?|mountains?)\b/ },
    tea: { l: 'tea country', re: /\btea\b/ },
    hills: { l: 'hills and views', re: /\b(hills?|hill country|nature|views?|waterfalls?|scener?y|scenic|cool(er)? weather|highlands?)\b/ },
    history: { l: 'history and culture', re: /\b(histor(y|ic|ical)|cultur(e|al)|temples?|ruins?|ancient|heritage|unesco|museums?|buddhis[tm])\b/ },
    food: { l: 'food', re: /\b(food|eat(ing)?|curry|restaurants?|cuisine|kottu|hoppers?|spicy|vegetarian|vegan|halal)\b/ },
    family: { l: 'families', re: /\b(famil(y|ies)|kids?|child(ren)?|baby|toddler|parents|elderly)\b/ },
    couple: { l: 'couples', re: /\b(honeymoon|couples?|romantic|anniversary|wife|husband)\b/ }
  };

  var WASVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.7.1.2 1.9 3 4.7 4.1 1.7.7 2.4.8 3.3.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.2z"/></svg>';

  /* ---------- small helpers ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var prev = p[0]; p[0] = i; for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } }
    return p[b.length];
  }
  function waUrl(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function waLink(label, msg) { var a = el('a', 'kg-wa'); a.href = waUrl(msg); a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = WASVG; a.appendChild(document.createTextNode(label)); return a; }
  function join(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function photo(id, w) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w; }

  /* ---------- understanding ---------- */
  function findPlaces(s) {
    var hits = [], rest = ' ' + s + ' ';
    var names = [];
    KEYS.forEach(function (k) { [norm(P[k].n)].concat(P[k].a, [k]).forEach(function (a) { names.push([a, k]); }); });
    names.sort(function (a, b) { return b[0].length - a[0].length; });
    names.forEach(function (x) {
      var i = rest.indexOf(' ' + x[0] + ' ');
      if (i > -1) { hits.push([i, x[1]]); rest = rest.replace(' ' + x[0] + ' ', ' ' + x[0].replace(/./g, '_') + ' '); }
    });
    rest.trim().split(' ').forEach(function (tok) {
      if (tok.length < 6 || tok[0] === '_') return;
      var best = null, bd = 9;
      names.forEach(function (x) { if (x[0].length < 6 || x[0].indexOf(' ') > -1) return; var d = dist(tok, x[0]); if (d < bd) { bd = d; best = x[1]; } });
      if (best && bd <= (tok.length >= 8 ? 2 : 1)) hits.push([rest.indexOf(tok), best]);
    });
    hits.sort(function (a, b) { return a[0] - b[0]; });
    return hits.map(function (h) { return h[1]; }).filter(function (k, i, a) { return a.indexOf(k) === i; });
  }
  function findMonth(s) {
    if (/\b(christmas|new year|xmas)\b/.test(s)) return 12;
    var t = s.replace(/\bmay (i|we|be|you|need|have|want)\b/g, ' ');
    for (var i = 0; i < 12; i++) { var f = MON[i].toLowerCase(); if (new RegExp('\\b(' + f + '|' + f.slice(0, 3) + (i === 8 ? '|sept' : '') + ')\\b').test(t)) return i + 1; }
    return 0;
  }
  function findDays(s) {
    var W = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, a: 1 };
    var m = s.match(/\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|a) (day|night|week)s?\b/);
    if (!m) return 0;
    var n = W[m[1]] || +m[1];
    return m[2] === 'week' ? n * 7 : m[2] === 'night' ? n + 1 : n;
  }
  function findInterests(s) { return Object.keys(INT).filter(function (k) { return INT[k].re.test(s); }); }

  /* ---------- state ---------- */
  var root, log, input, trip = [], lastPlace = null, ask = null, plan = {}, asked = '';
  try { trip = (JSON.parse(sessionStorage.getItem('kg-trip')) || []).filter(function (k) { return P[k]; }); } catch (e) { trip = []; }

  /* ---------- output ---------- */
  function put(node) { log.appendChild(node); return node; }
  function say() { var b = el('div', 'kg-b'); Array.prototype.forEach.call(arguments, function (t) { var p = el('p'); if (typeof t === 'string') p.textContent = t; else p.appendChild(t); b.appendChild(p); }); return put(b); }
  function linkP(before, label, href, after) { var f = document.createDocumentFragment(); f.appendChild(document.createTextNode(before)); var a = el('a', '', label); a.href = href; if (/^https/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } f.appendChild(a); f.appendChild(document.createTextNode(after || '')); return f; }
  function chips(list) {
    var c = el('div', 'kg-chips');
    list.forEach(function (x) { var b = el('button', '', x[0]); b.type = 'button'; b.addEventListener('click', function () { user(x[0]); typeof x[1] === 'function' ? turn(x[1]) : turn(function () { answer(x[1] || x[0]); }); }); c.appendChild(b); });
    return put(c);
  }
  function user(t) { Array.prototype.forEach.call(log.querySelectorAll('.kg-chips'), function (c) { c.remove(); }); root.querySelector('.me').style.opacity = 0; root.querySelector('.at').textContent = ''; put(el('div', 'kg-u', t)); }
  function turn(fn) { var from = log.lastElementChild; fn(); requestAnimationFrame(function () { if (from) log.scrollTop = from.offsetTop - log.offsetTop - 10; }); }
  function pin(k) {
    lastPlace = k; var me = root.querySelector('.me'), at = root.querySelector('.at');
    if (!k) { me.style.opacity = 0; at.textContent = ''; return; }
    me.style.opacity = 1; me.style.transform = 'translate(' + XY[k][0] + 'px,' + XY[k][1] + 'px)'; at.textContent = P[k].n;
  }
  function tourLinks(p) {
    var t = el('p', 't');
    if (!p.t.length) { t.textContent = 'Not in a standard package, but any tour can be adjusted to include it.'; return t; }
    t.appendChild(document.createTextNode('On our '));
    p.t.forEach(function (k, i) { var a = el('a', '', TOURS[k].n.replace(' Tour', '')); a.href = TOURS[k].u; t.appendChild(a); t.appendChild(document.createTextNode(i < p.t.length - 2 ? ', ' : i === p.t.length - 2 ? ' and ' : '')); });
    t.appendChild(document.createTextNode(p.t.length > 1 ? ' tours.' : ' tour.'));
    if (p.r) { t.appendChild(document.createTextNode(' ')); var r = el('a', '', 'Read our guide'); r.href = p.r; t.appendChild(r); }
    return t;
  }
  function card(k) {
    var p = P[k], c = el('article', 'kg-card');
    if (p.img) { var im = el('img'); im.src = photo(p.img, 800); im.alt = p.alt; im.width = 376; im.height = 158; im.decoding = 'async'; if (p.pos) im.style.objectPosition = p.pos; im.addEventListener('error', function () { im.remove(); }); c.appendChild(im); }
    var b = el('div', 'in'); c.appendChild(b);
    b.appendChild(el('h3', '', p.n)); b.appendChild(el('p', 'w', p.w)); b.appendChild(el('p', '', p.b));
    var dl = el('dl'); [['Time', p.time], ['Drive', 'About ' + p.dr + ' from the airport'], ['Tip', p.tip]].forEach(function (x) { dl.appendChild(el('dt', '', x[0])); dl.appendChild(el('dd', '', x[1])); }); b.appendChild(dl);
    var yr = el('ol', 'kg-yr'); yr.setAttribute('role', 'img'); yr.setAttribute('aria-label', p.m.length === 12 ? 'Good all year' : 'Best months: ' + join(p.m.map(function (m) { return MON[m - 1]; })));
    MON.forEach(function (m, i) { yr.appendChild(el('li', p.m.indexOf(i + 1) > -1 ? 'on' : '', m[0])); }); b.appendChild(yr);
    var q = el('p', 'q'); q.appendChild(el('b', '', 'Ask your driver: ')); q.appendChild(document.createTextNode(p.q)); b.appendChild(q);
    b.appendChild(tourLinks(p));
    var add = el('button', 'kg-add'); add.type = 'button'; add.dataset.k = k; add.addEventListener('click', function () { var i = trip.indexOf(k); i > -1 ? trip.splice(i, 1) : trip.push(k); sync(); }); b.appendChild(add);
    put(c); sync();
  }
  function list(keys) {
    var u = el('ul', 'kg-list');
    keys.forEach(function (k) { var li = el('li'), b = el('button'); b.type = 'button'; b.appendChild(el('b', '', P[k].n)); b.appendChild(el('span', '', P[k].w)); b.addEventListener('click', function () { user(P[k].n); turn(function () { place(k); }); }); li.appendChild(b); u.appendChild(li); });
    put(u);
  }
  function tourList(keys) {
    var u = el('ul', 'kg-list');
    keys.forEach(function (k) { var t = TOURS[k], li = el('li'), a = el('a'); a.href = t.u; a.appendChild(el('b', '', t.n + ', ' + t.d + ' days')); a.appendChild(el('span', '', t.s)); li.appendChild(a); u.appendChild(li); });
    put(u);
  }
  function sync() {
    try { sessionStorage.setItem('kg-trip', JSON.stringify(trip)); } catch (e) { /* private mode */ }
    Array.prototype.forEach.call(root.querySelectorAll('.kg-add'), function (b) { var on = trip.indexOf(b.dataset.k) > -1; b.setAttribute('aria-pressed', on); b.textContent = on ? 'In your trip. Tap to remove' : 'Add to my trip'; });
    Array.prototype.forEach.call(root.querySelectorAll('.d'), function (d) { d.classList.toggle('s', trip.indexOf(d.dataset.k) > -1); d.setAttribute('r', trip.indexOf(d.dataset.k) > -1 ? 8 : 5); });
    var bar = root.querySelector('.kg-trip'); bar.hidden = !trip.length;
    if (trip.length) {
      var names = trip.map(function (k) { return P[k].n; });
      bar.querySelector('b').textContent = trip.length + (trip.length > 1 ? ' places' : ' place') + ' in your trip';
      bar.querySelector('span').textContent = names.join(', ');
      bar.querySelector('a').href = waUrl('Hello Kandorva, I used the trip guide on your website. I would like to visit ' + join(names) + '. Can you suggest a route and a price?');
    }
  }

  /* ---------- replies ---------- */
  var MENU = [['Places to see', menuPlaces], ['Best place for my month', askMonth], ['Help me pick a tour', askDays], ['Visa and travel tips', menuTips]];
  function next(extra) { chips((extra || []).concat([['Places to see', menuPlaces], ['Help me pick a tour', askDays], ['Talk to a person', person]]).slice(0, 4)); }
  function place(k) {
    pin(k); card(k);
    var near = KEYS.filter(function (x) { return x !== k; }).sort(function (a, b) { return d2(a, k) - d2(b, k); }).slice(0, 2);
    say('Close by: ' + join(near.map(function (x) { return P[x].n; })) + '.');
    next(near.map(function (x) { return [P[x].n, function () { place(x); }]; }));
  }
  function d2(a, b) { var x = XY[a][0] - XY[b][0], y = XY[a][1] - XY[b][1]; return x * x + y * y; }
  function menuPlaces() {
    say('What do you enjoy? Or type the name of any place.');
    chips([['Famous places first', famous], ['History and temples', 'history'], ['Beaches', 'beaches'], ['Wildlife', 'wildlife'], ['Hills and tea', 'hills'], ['Hiking', 'hiking'], ['Surfing', 'surfing'], ['With children', 'kids']]);
  }
  function famous() { say('These are the places most first-time visitors choose. Tap one for a short summary.'); list(KEYS.filter(function (k) { return P[k].i.indexOf('first') > -1; })); next([['Best place for my month', askMonth]]); }
  function askMonth() { say('Which month are you travelling?'); chips(MON.map(function (m) { return [m, function () { month(findMonth(m.toLowerCase())); }]; })); }
  function coast(m) {
    if (m === 12 || m <= 3) return 'The south and west coasts are at their best, and so is most of the island. The east coast is wetter early in the season.';
    if (m === 4) return 'April is warm almost everywhere. The south coast is still good and the east coast is starting. The Sinhala and Tamil New Year is mid-month, so some shops close.';
    if (m >= 5 && m <= 9) return 'Go east for beaches. The south and west coasts have rougher seas and more rain, while the ancient cities stay mostly dry.';
    return 'This is a changeable time between seasons, with showers in many areas, often later in the day. ' + (m === 11 ? 'The south coast improves towards December.' : 'Keep plans flexible.');
  }
  function month(m, ints) {
    plan.month = m;
    var ks = KEYS.filter(function (k) { return P[k].m.indexOf(m) > -1; });
    if (ints && ints.length) { var f = ks.filter(function (k) { return ints.some(function (i) { return P[k].i.indexOf(i) > -1; }); }); if (f.length) ks = f; else ints = null; }
    var rank = function (k) { return (P[k].i.indexOf('first') > -1 ? 2 : 0) + (12 - P[k].m.length) / 4; };
    ks.sort(function (a, b) { return rank(b) - rank(a); });
    say(coast(m), 'Good choices in ' + MON[m - 1] + (ints && ints.length ? ' for ' + join(ints.map(function (i) { return INT[i].l; })) : '') + ':');
    list(ks.slice(0, 7)); next();
  }
  function interest(ints) {
    var ks = KEYS.map(function (k) { return [k, ints.filter(function (i) { return P[k].i.indexOf(i) > -1; }).length]; }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[1] - a[1]; }).map(function (x) { return x[0]; });
    var head = 'For ' + join(ints.map(function (i) { return INT[i].l; })) + ', start with these:';
    if (ints.indexOf('beach') > -1 || ints.indexOf('surf') > -1 || ints.indexOf('whales') > -1) say('The coasts take turns. The south and west are best from December to March, and the east from April to September.', head); else say(head);
    if (ints[0] === 'food' && ints.length === 1) say(linkP('Rice and curry, hoppers and kottu are everywhere. ', 'Read our food guide', 'post-exploring-sri-lankan-food-culture.html', '.'));
    list(ks.slice(0, 7)); next([['Best place for my month', askMonth]]);
  }
  var FIT = { beach: { beach: 5, highland: 3, round: 3, mini: 2, wildlife: 1 }, wildlife: { wildlife: 4, mini: 3.8, highland: 3.8, round: 3.8, cultural: 1.5, beach: .5 }, history: { cultural: 5, round: 4, highland: 3, mini: 3, wildlife: 2, beach: .5 }, hills: { highland: 5, round: 4, mini: 3.4, wildlife: 2.2 }, all: { round: 5, highland: 4.5, mini: 4.2, wildlife: 3, cultural: 3, beach: 1.5 } };
  FIT.whales = FIT.surf = FIT.couple = FIT.beach; FIT.hiking = FIT.tea = FIT.hills; FIT.food = FIT.history; FIT.family = FIT.all;
  function askDays() { ask = 'days'; plan = { month: plan.month }; say('How many days do you have in Sri Lanka?'); chips([['6 or 7 days', function () { askLike(7); }], ['8 or 9 days', function () { askLike(9); }], ['10 to 12 days', function () { askLike(12); }], ['2 weeks or more', function () { askLike(14); }], ['Less than 6', function () { pick(5, ['all']); }]]); }
  function askLike(d) { ask = null; plan.days = d; say('What matters most to you?'); chips([['History', 'history'], ['Wildlife', 'wildlife'], ['Beaches', 'beach'], ['Hills and tea', 'hills'], ['A bit of everything', 'all']].map(function (x) { return [x[0], function () { pick(d, [x[1]]); }]; })); }
  function pick(d, ints) {
    ask = null;
    var ks = Object.keys(TOURS).filter(function (k) { return TOURS[k].d <= d; });
    var msg = 'Hello Kandorva, I used the trip guide on your website. I have ' + (d >= 14 ? d + ' days or more' : 'about ' + d + ' days') + (ints[0] !== 'all' ? ' and I like ' + join(ints.map(function (i) { return INT[i].l; })) : '') + (plan.month ? ', travelling in ' + MON[plan.month - 1] : '') + '. ';
    if (!ks.length) { say('Our shortest package is the Beach Tour, at 6 days. For a shorter stay we can plan something just for you. Send us your dates.'); put(waLink('Ask for a short trip', msg + 'Can you plan a short trip for me?')); return next(); }
    ks.sort(function (a, b) { return sc(b) - sc(a); });
    function sc(k) { return ints.reduce(function (n, i) { return n + ((FIT[i] || FIT.all)[k] || 0); }, 0) / ints.length - (d - TOURS[k].d) * .12; }
    say('For ' + d + (d >= 14 ? ' days or more' : ' days') + ', I would look at the ' + TOURS[ks[0]].n + ' first.' + (ks[1] ? ' The second one is a good alternative.' : ''));
    tourList(ks.slice(0, 2));
    say('Every tour can be adjusted, so you can swap or add places.');
    put(waLink('Ask about the ' + TOURS[ks[0]].n, msg + 'Can you tell me more about the ' + TOURS[ks[0]].n + '?'));
    next();
  }
  function menuTips() { say('What would you like to know?'); chips([['Do I need a visa?', visa], ['Is the Ella train running?', train], ['What is included?', included], ['What does it cost?', price], ['What should I wear at temples?', dress], ['Airport pickup', transfer]]); }
  function visa() { say('Most visitors need an Electronic Travel Authorization (ETA), and you should get it online before you fly. Since May 2026 the 30-day tourist ETA is free for citizens of 40 countries, but you still have to apply.', linkP('Rules change, so check the official site: ', 'eta.gov.lk', 'https://www.eta.gov.lk', '. Make sure the address ends in .gov.lk.')); next([['More travel tips', menuTips]]); }
  function train(pl) {
    if (pl && pl.length && pl.every(function (k) { return ['galle', 'hikkaduwa', 'bentota', 'mirissa', 'colombo', 'negombo', 'jaffna', 'trincomalee', 'anuradhapura', 'polonnaruwa'].indexOf(k) > -1; })) {
      say('There is a railway to some of these towns, and the coastal line from Colombo to Galle runs beside the sea. I don’t have today’s timetable, so please ask us or check with Sri Lanka Railways.'); put(waLink('Ask about the train', 'Hello Kandorva, I have a question about the train to ' + join(pl.map(function (k) { return P[k].n; })) + '. ')); return next();
    }
    pin('ella'); say('Partly. In mid-December 2026 there was no train from Colombo or Kandy to Ella, because parts of the hill line were still closed after Cyclone Ditwah.', 'The most scenic part, from Nanu Oya (beside Nuwara Eliya) to Ella, reopened in June 2026 and runs every day. Your driver can take you to Nanu Oya, then meet you in Ella with your bags.', 'Please ask us for the latest before you book.'); put(waLink('Ask about the train', 'Hello Kandorva, is the train from Nanu Oya to Ella running on my dates? I am travelling in ')); next([['Tell me about Ella', function () { place('ella'); }]]); }
  function price() { say('I can’t quote prices, because they depend on your dates, group size and hotels. Send those to us and we reply with a clear price and no hidden fees.'); put(waLink('Ask for a price', 'Hello Kandorva, I would like a price.\nDates: \nNumber of people: \nPlaces I want to see: ' + trip.map(function (k) { return P[k].n; }).join(', '))); next([['What is included?', included]]); }
  function included() { say('Packages include a private air-conditioned car or van, an English-speaking driver, airport pickup and drop, listed hotels, highway charges, parking fees and bottled water.', 'Entrance tickets and jeep safaris can be added, depending on the price option you choose.'); next([['What does it cost?', price]]); }
  function dress() { say('Cover your shoulders and knees, and take off your shoes and hat before you enter. Light trousers and socks help on hot stone.', 'Please don’t pose with your back to a Buddha statue.'); next([['More travel tips', menuTips]]); }
  function transfer() { say(linkP('Yes. Airport pickup and drop are part of every package. You can also book a transfer on its own, on the ', 'airport transfers page', 'transfers.html', '. Your driver meets you with a name board.')); next(); }
  function money() { say('The currency is the Sri Lankan rupee. Towns have cash machines, and most hotels and larger restaurants take cards. Carry some cash for small shops, tips and village stops.'); next([['More travel tips', menuTips]]); }
  function sim() { say('You can buy a local SIM with data in the arrivals hall at Colombo airport, or use an eSIM if your phone supports it. Have your passport with you.'); next([['More travel tips', menuTips]]); }
  function customise() { say('Yes. We can change hotels, add days or swap activities on any tour. Add the places you like to your trip here, then send us the list.'); next(); }
  function safety() { say('Most trips are trouble-free, and you travel with your own driver. Use normal care with valuables, drink bottled water, and swim only where locals say it is safe, because currents can be strong.', 'Check your own government’s travel advice before you book.', 'In an emergency in Sri Lanka, call 119 for police or 1990 for an ambulance.'); next([['More travel tips', menuTips]]); }
  function emergency() { say('If this is an emergency in Sri Lanka, call 1990 for an ambulance or 119 for police now. The tourist police number is 1912.', 'If you are travelling with us, call your driver too, or our team on +94 74 124 3475.'); put(waLink('Message our team', 'Hello Kandorva, I need help now. ')); }
  function person() { say('Our team can help on WhatsApp, on +94 74 124 3475. You can also email teamkandorva@gmail.com.'); put(waLink('Open WhatsApp', asked ? 'Hello Kandorva, I have a question: ' + asked : trip.length ? 'Hello Kandorva, I would like to visit ' + join(trip.map(function (k) { return P[k].n; })) + '. Can you help me plan it?' : 'Hello Kandorva, I would like help planning a trip to Sri Lanka.')); }
  function unknown(raw) { asked = raw; say('I don’t have a good answer for that, and I would rather not guess. Our team will know.'); put(waLink('Send this question on WhatsApp', 'Hello Kandorva, I have a question: ' + raw)); chips(MENU); }

  function answer(raw) {
    var s = norm(raw), has = function (re) { return re.test(s); };
    if (!s) return unknown(raw);
    if (has(/\b(emergency|accident|ambulance|police|robbed|stolen|hospital|injured|lost my passport)\b/)) return emergency();
    var pl = findPlaces(s), mo = findMonth(s), d = findDays(s), ints = findInterests(s);
    if (ask === 'days' && !d && /^\d{1,2}$/.test(s)) d = +s;
    if (has(/\b(human|real person|person|agent|someone|whatsapp|call you|phone number|contact|email)\b/)) return person();
    if (has(/\b(visa|eta|passport|entry requirements?)\b/)) return visa();
    if (has(/\b(trains?|railway)\b/)) return train(pl);
    if (has(/\b(price|prices|cost|costs|how much|rates?|budget|cheap|expensive|quote|discount)\b/)) return price();
    if (has(/\b(included?|includes|inclusions?)\b/)) return included();
    if (has(/\b(customi[sz]e|custom|adjust|change the (tour|itinerary)|flexible)\b/)) return customise();
    if (has(/\b(wear|dress|clothes|clothing|shoes|shorts|skirt|barefoot)\b/)) return dress();
    if (has(/\b(airport|transfers?|pick ?up)\b/) && !pl.length) return transfer();
    if (has(/\b(currency|rupees?|cash|atms?|money|exchange|tip|tips|tipping)\b/)) return money();
    if (has(/\b(sim|esim|wifi|internet|mobile data|roaming)\b/)) return sim();
    if (has(/\b(safe|safety|dangerous|crime|scams?)\b/)) return safety();
    if (d && !pl.length) { if (mo) plan.month = mo; return ints.length || d < 6 ? pick(d, ints.length ? ints : ['all']) : askLike(d); }
    if (!pl.length && has(/\b(which|what|best|recommend|suggest|pick|choose) .*\b(tours?|packages?|itinerar(y|ies))\b|^(tours?|packages?|itinerar(y|ies))$/)) return askDays();
    if (!pl.length && lastPlace && !mo && !ints.length && has(/\b(there|it|that place)\b/)) pl = [lastPlace];
    if (pl.length) {
      var k = pl[0], p = P[k];
      if (pl.length === 1 && has(/\b(when|best time|best month|season|weather|rain|rainy|monsoon)\b/) || pl.length === 1 && mo) {
        pin(k);
        var ok = !mo || p.m.indexOf(mo) > -1, mt = p.m.length === 12 ? 'It is good all year.' : 'The best months are ' + join(p.m.map(function (m) { return MON[m - 1]; })) + '.';
        say(mo ? (ok ? 'Yes, ' + MON[mo - 1] + ' is a good month for ' + p.n + '.' : MON[mo - 1] + ' is not the best month for ' + p.n + '. You can still go, but the weather or wildlife may be less reliable.') : 'For ' + p.n + ':', mt);
        return next([['More about ' + p.n, function () { place(k); }]].concat(ok ? [] : [['Better in ' + MON[mo - 1], function () { month(mo); }]]));
      }
      if (pl.length === 1 && has(/\b(how long|how many days|how much time)\b/)) { pin(k); say('For ' + p.n + ', plan ' + p.time[0].toLowerCase() + p.time.slice(1) + '.'); return next([['More about ' + p.n, function () { place(k); }]]); }
      if (has(/\b(how far|distance|drive|get to|get there|travel time|how do i get|from)\b/)) {
        pin(k); say(join(pl.slice(0, 3).map(function (x) { return P[x].n + ' is about ' + P[x].dr + ' by road from the airport'; })) + '.', 'Traffic and weather change this' + (pl.length > 1 ? ', and we can tell you the time between two places when we plan your route.' : '. Your driver will plan the day around it.'));
        return next([['More about ' + p.n, function () { place(k); }]]);
      }
      if (pl.length === 1) return place(k);
      pl.slice(0, 3).forEach(card); pin(k);
      say('You can visit ' + (pl.length > 2 ? 'all of these' : 'both') + ' in one trip. Add them to your trip and we will plan the road between them.');
      return next();
    }
    if (mo) return month(mo, ints);
    if (has(/\b(when|best time|best month|season|weather|rain|rainy|monsoon|climate)\b/)) { say('Sri Lanka works all year, but the coasts take turns. The south and west are best from December to March, and the east from April to September.'); return askMonth(); }
    if (ints.length) return interest(ints);
    if (has(/\b(famous|destinations?|places?|attractions?|sights?|must see|visit|see|first time|recommend|suggest|where)\b/)) return famous();
    if (has(/^(hi|hello|hey|ayubowan|vanakkam|good (morning|afternoon|evening))\b/)) { say('Ayubowan! Where would you like to go?'); return chips(MENU); }
    if (has(/\b(thanks?|thank you|great|perfect|ok|okay|cool)\b/)) { say('You’re welcome. Enjoy planning, and message us when you are ready.'); return next(); }
    if (has(/\b(tours?|packages?|trip|plan|itinerary)\b/)) return askDays();
    if (has(/\b(are you|bot|robot|ai|real)\b/)) { say('I’m the automatic guide for Kandorva’s chauffeur tours, not a person. For anything I can’t answer, our team is on WhatsApp.'); return next(); }
    unknown(raw);
  }

  /* ---------- panel ---------- */
  function build() {
    root = el('section', 'kg'); root.id = 'trip-guide'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Kandorva trip guide');
    root.innerHTML = '<header class="kg-head"><div><h2>Trip guide</h2><p class="sub">Quick, automatic answers for your chauffeur tour</p></div><p class="at" aria-hidden="true"></p>' +
      '<svg class="kg-map" viewBox="' + VB + '" aria-hidden="true"><path class="l" d="' + OUT + '"/>' + KEYS.map(function (k) { return '<circle class="d" data-k="' + k + '" cx="' + XY[k][0] + '" cy="' + XY[k][1] + '" r="5"/>'; }).join('') + '<circle class="me" r="15" style="opacity:0"/></svg>' +
      '<button class="kg-x" type="button" aria-label="Close trip guide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header>' +
      '<div class="kg-log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation"></div>' +
      '<div class="kg-trip" hidden><p><b></b><span></span></p></div>' +
      '<form class="kg-form"><input type="text" name="q" autocomplete="off" maxlength="300" enterkeyhint="send" placeholder="Try “beaches in July”" aria-label="Ask about Sri Lanka"><button type="submit">Ask</button></form>';
    document.body.appendChild(root);
    log = root.querySelector('.kg-log'); input = root.querySelector('input');
    root.querySelector('.kg-trip').appendChild(waLink('Send list', ''));
    root.querySelector('.kg-x').addEventListener('click', close);
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    root.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ''; user(v); turn(function () { answer(v); }); });
    say('Ayubowan! Kandorva runs private chauffeur tours. I can give you a short idea of the famous places, the best months to go, and which tour fits.', 'Pick one, or type a question.');
    chips(MENU); sync();
  }
  var opener;
  function open(from) { opener = from || null; if (!root) build(); root.hidden = false; document.documentElement.classList.add('kg-open'); if (window.matchMedia('(min-width:561px)').matches) input.focus(); else root.querySelector('.kg-x').focus({ preventScroll: true }); }
  function close() { root.hidden = true; document.documentElement.classList.remove('kg-open'); if (opener) opener.focus({ preventScroll: true }); }
  window.KandorvaGuide = { open: open, close: close };
})();
