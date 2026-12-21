/* Placement test, EF SET shape: reading + listening only, adaptive, one clock per
   section, 0-100 score per skill with the published CEFR mapping.
   Loaded after app.js and overrides the placement screens only. */
(function () {
  var EN = window.EN, UI = window.UI;
  if (!EN || !UI) return;

  var LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var PTS = { A1: 25, A2: 35, B1: 45, B2: 55, C1: 65 };
  var START = 2; /* B1 */
  var DAY_OF = { A1: 1, A2: 9, B1: 17, B2: 29, C1: 37 };
  /* published EF SET score -> CEFR mapping */
  var CEFR = [[0, 20, 'pre-A1'], [21, 30, 'A1'], [31, 40, 'A2'], [41, 50, 'B1'], [51, 60, 'B2'], [61, 70, 'C1'], [71, 100, 'C2']];
  function cefrOf(score) {
    for (var i = 0; i < CEFR.length; i++) { if (score >= CEFR[i][0] && score <= CEFR[i][1]) return CEFR[i][2]; }
    return score > 100 ? 'C2' : 'pre-A1';
  }
  var BAND = {
    A1: { title: 'من الأساسيات', canAr: 'بتفهم كلمات وجمل قصيرة عن نفسك وشغلك، وتعرّف نفسك في جمل بسيطة.', cannotAr: 'الكلام السريع والمواقف اللي فيها ضغط زي الانترفيو.' },
    A2: { title: 'أساس موجود', canAr: 'بتتكلم عن يومك وشغلك اللي فات، وبتسأل أسئلة واضحة، وبتفهم جمل قصيرة بسرعة عادية.', cannotAr: 'الكلام الطويل من غير تحضير، والنصوص التقنية الكبيرة.' },
    B1: { title: 'جاهز للانترفيو', canAr: 'بتدخل انترفيو حقيقي: تعرّف نفسك، تحكي مشكلة وحل، وتتكلم عن قوة وضعف بمثال.', cannotAr: 'الاستماع السريع، والدفاع عن رأيك تحت ضغط.' },
    B2: { title: 'مستوى شغل', canAr: 'بتتعامل مع نص تقني طويل ومواقف ضغط، وبتتفاوض وتعتذر بخطة واضحة.', cannotAr: 'الأداء في الاجتماعات الكبيرة، والإقناع في مواجهة اعتراض.' },
    C1: { title: 'مستوى متقدم', canAr: 'بتدير اجتماع وتلخّصه، وبتدافع عن موقفك تحت ضغط، وبتفهم نص طويل بسرعة طبيعية.', cannotAr: 'التلقائية في مواضيع برّه مجالك — بتيجي بالتفاعل الحقيقي مش بالتمرين.' },
    'pre-A1': { title: 'بداية', canAr: 'بتعرف كلمات منفصلة وجمل قصيرة جدًا.', cannotAr: 'أي كلام متصل.' }
  };

  /* ---------- reading: 5 texts, 5 items each ---------- */
  var READ = [
    { lvl: 'A2', title: 'A site visit', text: 'Ahmed works in the technical office of an electrical contractor in Zagazig. Every Monday he visits a site in Cairo to check the progress of the installation. He takes the bus at six in the morning and arrives at eight thirty. On site he checks the shop drawings against the work, writes a short report, and sends photos to his manager. He leaves at four to avoid the traffic. Last week he found two panels in the wrong place, so the team had to move them before the walls were finished.', items: [
      ['Where does Ahmed work?', ['On a site in Cairo', 'In a technical office', 'In a factory', 'At the consultant office'], 1],
      ['How does he travel to Cairo?', ['By car', 'By train', 'By bus', 'By taxi'], 2],
      ['What did he find last week?', ['A missing drawing', 'Two panels in the wrong place', 'A broken cable', 'A late delivery'], 1],
      ['Why does he leave at four?', ['To catch a train', 'To avoid the traffic', 'To finish a report', 'To meet his manager'], 1],
      ['How often does he visit the site?', ['Once a month', 'Every Monday', 'Every day', 'Twice a week'], 1]
    ] },
    { lvl: 'B1', title: 'One revision number', text: 'Most mistakes on site are not engineering mistakes. Two teams build from two different revisions of the same drawing, and a wall goes up in the wrong place. The rule that prevents this is simple: one drawing, one revision number, one date, one source. Every revision must be issued to everyone who builds from it, and the old one must be marked as superseded. When a site engineer is not sure which revision is current, the correct action is to stop and ask, not to guess. A ten-minute question costs far less than a demolished wall.', items: [
      ['What causes most site mistakes?', ['Wrong materials', 'Different revisions', 'Poor supervision', 'Bad weather'], 1],
      ['How must the old revision be marked?', ['Archived', 'Deleted', 'Superseded', 'Draft'], 2],
      ['What should an engineer do when unsure?', ['Build anyway', 'Stop and ask', 'Guess', 'Wait for the client'], 1],
      ['What costs less than a demolished wall?', ['A ten-minute question', 'A new drawing', 'A longer meeting', 'A second team'], 0],
      ['Who must receive every revision?', ['Only the site manager', 'Only the consultant', 'Everyone who builds from it', 'The client'], 2]
    ] },
    { lvl: 'B2', title: 'Cable sizing', text: 'Cable sizing is not only about current. You start with the load current from the load schedule, then choose a cable that carries it with a safety margin. Next you check the voltage drop over the actual length, because a long run can fail even when the current is correct. Finally you check the breaker setting so that the cable is protected. If any of the three checks fails, you go up one cable size and repeat. Engineers who skip the second check usually discover the problem at commissioning, when changing the cable is expensive.', items: [
      ['What do you start with?', ['The cable colour', 'The load current', 'The panel size', 'The breaker'], 1],
      ['Why check the voltage drop?', ['A long run can fail with correct current', 'It changes the cable type', 'It is optional', 'It protects the breaker'], 0],
      ['What do you do if a check fails?', ['Reduce the breaker', 'Go up one cable size', 'Ignore it', 'Change the load'], 1],
      ['When is the problem usually found if the second check is skipped?', ['At design', 'At the quotation', 'During the site visit', 'At commissioning'], 3],
      ['What does the breaker setting protect?', ['The cable', 'The client', 'The load schedule', 'The voltage'], 0]
    ] },
    { lvl: 'B2', title: 'The handover pack', text: 'A handover pack is what the client keeps after the job is finished. It is not a single document but a folder: as-built drawings, test certificates, the operating manuals, and the maintenance schedule. Contractors lose money on handover packs for one reason - they build the pack at the end, from memory, instead of collecting each certificate on the day it is issued. A simple rule fixes it: nothing leaves the site until its certificate is in the folder. The pack then takes an afternoon to assemble instead of three weeks.', items: [
      ['What is a handover pack?', ['A single contract', 'A folder of documents the client keeps', 'A drawing set for the site', 'A payment certificate'], 1],
      ['Which document is NOT part of the pack?', ['As-built drawings', 'Test certificates', 'The maintenance schedule', 'The staff list'], 3],
      ['Why do contractors lose money on packs?', ['They build them at the end from memory', 'The client refuses them', 'They are too short', 'They are written in English'], 0],
      ['What rule does the text suggest?', ['Nothing leaves the site until its certificate is in the folder', 'The pack is built every month', 'The client writes the pack', 'Only the manager signs it'], 0],
      ['How long does the pack take with that rule?', ['Three weeks', 'An afternoon', 'A month', 'A week'], 1]
    ] },
    { lvl: 'C1', title: 'Automation and judgement', text: 'What is happening in engineering offices is less dramatic than the headlines suggest. The tools are getting better at drafting, at checking clashes, at pulling quantities out of a model. What they are not doing is taking responsibility. Somebody still has to sign the drawing, and that somebody needs to understand why the numbers are what they are. The skill that appreciates fastest is therefore not speed of drafting but judgement, together with the ability to explain a decision to a client who is unhappy with it.', items: [
      ['What are the tools not doing?', ['Drafting', 'Checking clashes', 'Taking responsibility', 'Pulling quantities'], 2],
      ['Which skill gains value fastest?', ['Drafting speed', 'Judgement', 'Typing speed', 'Software knowledge'], 1],
      ['Who still has to sign the drawing?', ['Someone who understands the numbers', 'The software vendor', 'The client', 'The quantity surveyor'], 0],
      ['What is less dramatic than the headlines suggest?', ['The cost of the tools', 'The number of engineers', 'The client complaints', 'What is happening in offices'], 3],
      ['What does the text say about explaining a decision?', ['It matters more than drafting speed', 'It is the client job', 'It is no longer needed', 'It is a legal requirement'], 0]
    ] }
  ];

  /* ---------- listening: 7 clips, 2 items each ---------- */
  var L = [
    { audio: 'listen-1.mp3', lvl: 'A2', items: [
      ['When is the meeting?', ['Tuesday at nine', 'Tuesday at nine thirty', 'Thursday at nine thirty', 'Tuesday at ten'], 1],
      ['Where is the meeting?', ['On the ground floor', 'In the small room on the second floor', 'In the client office', 'At the site'], 1]
    ] },
    { audio: 'listen-2.mp3', lvl: 'A2', items: [
      ['How long does the trip take?', ['About fourteen minutes', 'About forty minutes', 'About four hours', 'About half an hour'], 1],
      ['How does he travel?', ['By train', 'By car', 'By bus', 'By taxi'], 2]
    ] },
    { audio: 'listen-3.mp3', lvl: 'A2', items: [
      ['What are the last four digits?', ['Four five six seven', 'Four five seven six', 'Five four six seven', 'Four six five seven'], 0],
      ['What are the first three digits after zero one zero?', ['Two two three', 'Two three two', 'Three two two', 'Two two two'], 0]
    ] },
    { audio: 'listen-4.mp3', lvl: 'B1', items: [
      ['Why was the panel schedule not finished?', ['The client changed two circuits', 'The team was on holiday', 'The printer broke', 'The consultant refused it'], 0],
      ['When will he send the revised version?', ['Tomorrow morning', 'Before noon', 'After the meeting', 'Next week'], 1]
    ] },
    { audio: 'listen-5.mp3', lvl: 'B1', items: [
      ['Why did the site visit move?', ['The site was closed', 'The consultant is not available on Wednesday', 'The client asked for Thursday', 'The team had a meeting'], 1],
      ['When is the visit now?', ['Wednesday', 'Thursday', 'Friday', 'Next week'], 1]
    ] },
    { audio: 'listen-6.mp3', lvl: 'B1', items: [
      ['What will he do if the keys arrive late?', ['Finish the payment screen', 'Call the client', 'Start the export feature', 'Go home'], 2],
      ['What is the deadline for the keys?', ['Two o clock', 'Noon', 'Three o clock', 'End of day'], 0]
    ] },
    { audio: 'listen-7.mp3', lvl: 'B2', items: [
      ['What is the voltage drop?', ['Three point two percent', 'Three point two volts', 'Two point three percent', 'Sixty percent'], 0],
      ['What does that mean for the cable?', ['It must be one size bigger', 'The existing size can stay', 'It must be replaced', 'It needs a new breaker'], 1]
    ] }
  ];

  function seedOf(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed = (seed + 0x6D2B79F5) >>> 0; var t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuf(q, key) {
    var idx = [], i, j, tmp, r = rng(seedOf(key));
    for (i = 0; i < q.o.length; i++) idx.push(i);
    for (i = idx.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; }
    var out = idx.map(function (k) { return q.o[k]; });
    q.o = out; q.a = idx.indexOf(q.a);
    return q;
  }
  READ.forEach(function (p, pi) {
    p.items.forEach(function (it) { shuf({ q: it[0], o: it[1], a: it[2] }, 'r' + pi + it[0]); });
  });
  L.forEach(function (c, ci) {
    c.items.forEach(function (it) { shuf({ q: it[0], o: it[1], a: it[2] }, 'l' + ci + it[0]); });
  });

  var SECS = [
    { id: 'reading', name: 'القراءة', nameEn: 'Reading', icon: '📖', limit: 720, hint: 'نصوص تقنية وأسئلة عليها' },
    { id: 'listening', name: 'الاستماع', nameEn: 'Listening', icon: '🎧', limit: 600, hint: 'تسمع مرة وتقدر تعيد مرتين' }
  ];

  /* ---------- engine ---------- */
  var S = null;
  function newRun() {
    S = { sec: 0, block: 0, item: 0, lvl: START, cur: null, answered: [], plays: 0,
      secEnd: Date.now() + SECS[0].limit * 1000 };
  }
  function blockPool() { return SECS[S.sec].id === 'reading' ? READ : L; }
  function pickBlock() {
    var pool = blockPool(), best = null, bestD = 99;
    pool.forEach(function (b) {
      if (b.used) return;
      var d = Math.abs(LV.indexOf(b.lvl) - S.lvl);
      if (d < bestD) { bestD = d; best = b; }
    });
    if (best) best.used = true;
    return best;
  }
  function curBlock() { return S.blk; }
  function nextItem() {
    if (!S.blk) { S.blk = pickBlock(); S.item = 0; }
    if (!S.blk) return null;
    var it = S.blk.items[S.item];
    if (!it) return null;
    return { q: it[0], o: it[1], a: it[2], lvl: S.blk.lvl, audio: S.blk.audio || null, text: S.blk.text || null, title: S.blk.title || null, skill: SECS[S.sec].id };
  }
  function cur() { if (!S.cur) S.cur = nextItem(); return S.cur; }
  function afterBlock() {
    var right = 0, total = 0;
    S.answered.forEach(function (a) { if (a.blk === S.blockKey) { total++; if (a.right) right++; } });
    var acc = total ? right / total : 0;
    if (acc >= 0.75) S.lvl = Math.min(LV.length - 1, S.lvl + 1);
    else if (acc <= 0.4) S.lvl = Math.max(0, S.lvl - 1);
    S.blockKey = null;
  }
  function advance() {
    S.item++;
    if (S.item >= S.blk.items.length) {
      afterBlock();
      S.blk = null; S.item = 0; S.cur = null;
      S.block++;
      var pool = blockPool(), used = 0;
      pool.forEach(function (b) { if (b.used) used++; });
      if (used >= pool.length) {
        S.sec++;
        if (S.sec >= SECS.length) return 'done';
        S.secEnd = Date.now() + SECS[S.sec].limit * 1000;
        S.lvl = START;
        return 'section';
      }
      return 'next';
    }
    S.cur = null;
    return 'next';
  }
  function answer(oi) {
    var q = cur();
    if (!q) return;
    var right = (oi === q.a);
    S.answered.push({ skill: q.skill, lvl: q.lvl, right: right, blk: S.blockKey });
    return right;
  }
  function setBlockKey() { if (!S.blockKey) S.blockKey = (S.blk ? S.blk.lvl + ':' + S.block : 'x' + S.block); }

  /* ---------- scoring ---------- */
  function skillScore(skill) {
    var items = S.answered.filter(function (a) { return a.skill === skill; });
    if (!items.length) return null;
    var sum = 0;
    items.forEach(function (a) {
      var p = PTS[a.lvl] || 35;
      sum += a.right ? p : Math.max(0, p - 12);
    });
    return Math.round(sum / items.length);
  }
  function summarise() {
    var r = skillScore('reading'), l = skillScore('listening');
    var parts = [r, l].filter(function (x) { return x !== null; });
    var overall = parts.length ? Math.round(parts.reduce(function (a, b) { return a + b; }, 0) / parts.length) : 0;
    var lvl = cefrOf(overall);
    var lo = cefrOf(Math.max(0, overall - 5)), hi = cefrOf(Math.min(100, overall + 5));
    return { reading: r, listening: l, overall: overall, level: lvl, lo: lo, hi: hi, answered: S.answered };
  }

  /* ---------- screens ---------- */
  UI.placeHtml = function () {
    if (!S) { newRun(); setBlockKey(); }
    var sec = SECS[S.sec], q = cur();
    var left = Math.max(0, Math.round((S.secEnd - Date.now()) / 1000));
    var mm = Math.floor(left / 60), ss = left % 60;
    var h = '<div class="screen">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><div><h2>' + UI.L('تحديد المستوى', 'Placement test') + '</h2>' +
      '<div class="sub">' + UI.L(sec.name, sec.nameEn) + ' · ' + UI.L('قسم ' + (S.sec + 1) + ' من 2', 'Section ' + (S.sec + 1) + ' of 2') + '</div></div>' +
      '<span class="tag" dir="ltr" id="ptimer">' + mm + ':' + (ss < 10 ? '0' + ss : ss) + '</span></div>' +
      '<div class="note small">' + UI.L('الوقت للقسم كله، مش للسؤال. الاختبار حوالي ٢٢ دقيقة.', 'The clock is for the whole section, not the item. About 22 minutes in total.') + '</div>';
    if (!q) { h += '</div></div>'; return h; }
    h += '<div class="pq" data-pq="1"><div class="sec">' + sec.icon + ' ' + UI.L(sec.name, sec.nameEn) + '</div>';
    if (q.text) h += '<div class="readText passage" style="margin:8px 0">' + UI.esc(q.text) + '</div>';
    if (q.audio) {
      h += '<div class="row" style="margin:8px 0"><audio id="plAudio" controls preload="auto" src="' + UI.esc(q.audio) + '"></audio>' +
        '<span class="note small" id="plPlays">' + UI.L('تقدر تسمع مرتين', 'Two plays') + '</span></div>';
    }
    h += '<div class="qt">' + UI.esc(q.q) + '</div>';
    q.o.forEach(function (o, oi) { h += '<button class="opt" data-pa2="' + oi + '">' + UI.esc(o) + '</button>'; });
    h += '</div></div></div>';
    return h;
  };

  UI.resultHtml = function () {
    var r = summarise();
    var day = DAY_OF[r.level] || 1;
    var unit = (window.UNITS || []).filter(function (u) { return u.days.indexOf(day) >= 0; })[0] || null;
    EN.state.placed = true;
    EN.state.introSeen = true;
    EN.state.cur = day;
    EN.state.startDate = EN.localDate();
    EN.state.viewDay = day;
    EN.state.placement = { score: r.overall, of: 100, level: r.level, hi: r.hi, day: day, v: 4 };
    var su = unit ? unit.n : 1;
    EN.state.viewUnit = su; EN.state.unit = su;
    EN.state.units = EN.state.units || {};
    for (var i = 1; i < su; i++) {
      var u = EN.state.units[i] = EN.state.units[i] || { attempts: 0, best: 0, passed: false, ans: {} };
      u.ans = u.ans || {};
      if (!u.passed) { u.passed = true; u.byPlacement = true; }
    }
    EN.save();

    var rtl = UI.lang === 'en' ? '' : ' dir="rtl"';
    var band = BAND[r.level] || BAND.B1;
    var h = '<div class="screen result">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><h2>' + UI.L('نتيجتك', 'Your result') + '</h2><span class="sub">0-100 · CEFR</span></div>' +
      '<div class="lvlbig">' + r.overall + '<span style="font-size:26px;opacity:.55">/100</span></div>' +
      '<div class="lvltitle"' + rtl + '>' + r.level + ' · ' + UI.esc(UI.L(band.title, band.title)) + '</div>' +
      '<div class="chips"><span class="chip on">' + UI.L('القراءة ', 'Reading ') + (r.reading === null ? '—' : r.reading) + '</span>' +
      '<span class="chip on">' + UI.L('الاستماع ', 'Listening ') + (r.listening === null ? '—' : r.listening) + '</span>' +
      '<span class="chip">' + UI.L('المدى: ', 'Range: ') + r.lo + ' - ' + r.hi + '</span></div></div>';

    h += '<div class="panel" style="--i:1"><div class="panelhead"><h2>' + UI.L('مستواك ده معناه إيه', 'What this level means') + '</h2><span class="sub">In plain words</span></div>' +
      '<div class="lvlcan"><div class="ct">' + UI.L('بتقدر تعمل ده', 'You can do this') + '</div><div class="cl"' + rtl + '>' + UI.esc(band.canAr) + '</div></div>' +
      '<div class="lvlcan no"><div class="ct">' + UI.L('اللي ناقصك', 'What you are missing') + '</div><div class="cl"' + rtl + '>' + UI.esc(band.cannotAr) + '</div></div>' +
      '<p class="note small"' + rtl + '>' + UI.L('الدرجة على سلم ٠–١٠٠ زي اختبارات المستوى المعتمدة، والتحويل لـ CEFR منشور مش تخمين.', 'The score uses a 0-100 scale like standardised level tests; the CEFR conversion is the published one.') + '</p></div>';

    h += '<div class="panel" style="--i:2"><div class="panelhead"><h2>' + UI.L('هتبدأ فين', 'Where you start') + '</h2><span class="sub">Start here</span></div>';
    if (unit) {
      h += '<div class="chips"><span class="chip on">' + UI.L('الوحدة ' + unit.n + ' من 10', 'Unit ' + unit.n + ' of 10') + '</span><span class="chip">' + unit.band + '</span><span class="chip">' + UI.L('يوم ' + day, 'Day ' + day) + '</span></div>' +
        '<div class="cando"' + rtl + '>' + UI.esc(UI.L(unit.canDoAr, unit.canDoEn)) + '</div>';
    }
    h += '<div class="row" style="margin-top:10px"><button class="btn primary wide" data-start="1">' + UI.L('ابدأ من هنا ›', 'Start here ›') + '</button></div></div>';

    h += '<div class="panel" style="--i:3"><div class="panelhead"><h2>' + UI.L('المهارات', 'Skills') + '</h2><span class="sub">Per skill</span></div>' +
      UI.skillRowHtml({ name: 'القراءة', hint: 'نصوص تقنية وأسئلة عليها', hintEn: 'Technical texts and questions', pct: r.reading }) +
      UI.skillRowHtml({ name: 'الاستماع', hint: 'تسمع مرة وتقدر تعيد مرتين', hintEn: 'Listen once, replay twice', pct: r.listening }) +
      '</div></div>';
    return h;
  };

  /* ---------- timer + clicks ---------- */
  var tick = null;
  function startTimer() {
    if (tick) clearInterval(tick);
    tick = setInterval(function () {
      var el = document.getElementById('ptimer');
      if (!el || !S) { clearInterval(tick); tick = null; return; }
      var left = Math.max(0, Math.round((S.secEnd - Date.now()) / 1000));
      var mm = Math.floor(left / 60), ss = left % 60;
      el.textContent = mm + ':' + (ss < 10 ? '0' + ss : ss);
      if (left <= 0) { clearInterval(tick); tick = null; nextSection(); }
    }, 1000);
  }
  function nextSection() {
    S.sec++;
    S.blk = null; S.item = 0; S.cur = null;
    if (S.sec >= SECS.length) { UI.go('result'); return; }
    S.secEnd = Date.now() + SECS[S.sec].limit * 1000;
    S.lvl = START;
    UI.render();
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!S) return;
    var btn = t.closest('[data-pa2]');
    if (!btn) return;
    if (S.locked) return;
    S.locked = true;
    var oi = parseInt(btn.getAttribute('data-pa2'), 10);
    var q = cur();
    answer(oi);
    var btns = document.querySelectorAll('[data-pa2]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      var o = parseInt(btns[i].getAttribute('data-pa2'), 10);
      if (o === q.a) btns[i].classList.add('right');
      else if (o === oi) btns[i].classList.add('wrong');
    }
    setTimeout(function () {
      S.locked = false;
      var r = advance();
      if (r === 'done') { UI.go('result'); return; }
      setBlockKey();
      UI.render();
    }, 380);
  }, true);

  var _render = UI.render;
  UI.render = function () {
    _render.apply(null, arguments);
    if (EN.state.view && EN.state.view.screen === 'placement') {
      var a = document.getElementById('plAudio');
      if (a) {
        S.plays = 0;
        a.addEventListener('play', function () {
          if (S.plays >= 2) { a.pause(); return; }
          S.plays++;
          var n = document.getElementById('plPlays');
          if (n) n.textContent = UI.L('سمعت ' + S.plays + ' من 2', 'Play ' + S.plays + ' of 2');
        });
      }
      startTimer();
    }
  };

  if (EN.state.placement && EN.state.placement.v !== 4) {
    EN.state.placed = false;
    delete EN.state.placement;
    EN.state.view = { screen: 'placement' };
    EN.save();
  }

  window.PLACEMENT_RUN = function () { return S; };
  UI.render();
})();
