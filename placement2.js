/* Adaptive placement test: 60 items, four sections, per-section timer.
   Loaded after app.js and overrides the placement screens only. */
(function () {
  var EN = window.EN, UI = window.UI;
  if (!EN || !UI) return;

  /* ---------- levels ---------- */
  var LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var START = 1; /* mid-A2 */
  var DAY_OF = { A1: 1, A2: 9, B1: 17, B2: 29, C1: 37 };
  var BAND = {
    A1: { title: 'من الأساسيات', canAr: 'بتفهم كلمات وجمل قصيرة عن نفسك وشغلك، وتعرّف نفسك في جمل بسيطة.', cannotAr: 'الكلام السريع والمواقف اللي فيها ضغط زي الانترفيو.' },
    A2: { title: 'أساس موجود', canAr: 'بتتكلم عن يومك وشغلك اللي فات، وبتسأل أسئلة واضحة، وبتفهم جمل قصيرة بسرعة عادية.', cannotAr: 'الكلام الطويل من غير تحضير، والنصوص التقنية الكبيرة.' },
    B1: { title: 'جاهز للانترفيو', canAr: 'بتدخل انترفيو حقيقي: تعرّف نفسك، تحكي مشكلة وحل، وتتكلم عن قوة وضعف بمثال.', cannotAr: 'الاستماع السريع، والدفاع عن رأيك تحت ضغط.' },
    B2: { title: 'مستوى شغل', canAr: 'بتتعامل مع نص تقني طويل ومواقف ضغط، وبتتفاوض وتعتذر بخطة واضحة.', cannotAr: 'الأداء في الاجتماعات الكبيرة، والإقناع في مواجهة اعتراض.' },
    C1: { title: 'مستوى متقدم', canAr: 'بتدير اجتماع وتلخّصه، وبتدافع عن موقفك تحت ضغط، وبتفهم نص طويل بسرعة طبيعية.', cannotAr: 'التلقائية في مواضيع برّه مجالك — بتيجي بالتفاعل الحقيقي مش بالتمرين.' }
  };

  /* ---------- bank ---------- */
  var G = [
    ['She ___ to work by bus every day.', ['go', 'goes', 'going', 'gone'], 1, 'A2'],
    ['They ___ the report last week.', ['finish', 'finished', 'have finished', 'finishing'], 1, 'A2'],
    ['This cable is ___ than the old one.', ['thick', 'thicker', 'thickest', 'more thick'], 1, 'A2'],
    ['If it ___ tomorrow, we will stop the work.', ['rains', 'will rain', 'rained', 'would rain'], 0, 'A2'],
    ['There ___ five people in my team.', ['is', 'are', 'have', 'has'], 1, 'A2'],
    ['I ___ here since 2020.', ['work', 'am working', 'have worked', 'worked'], 2, 'A2'],
    ['The report ___ yesterday by the consultant.', ['approved', 'was approved', 'is approving', 'has approved'], 1, 'B1'],
    ['By the time the client arrived, we ___ the drawings.', ['finished', 'have finished', 'had finished', 'finish'], 2, 'B1'],
    ['She asked me whether I ___ available on Monday.', ['am', 'was', 'will be', 'have been'], 1, 'B1'],
    ['If I ___ more time, I would practise every day.', ['have', 'had', 'will have', 'would have'], 1, 'B1'],
    ['He said he ___ the file the day before.', ['sent', 'has sent', 'had sent', 'sends'], 2, 'B1'],
    ["I'm looking forward to ___ from you.", ['hear', 'hearing', 'heard', 'be heard'], 1, 'B1'],
    ['The drawings ___ by the consultant before the site started.', ['had checked', 'had been checked', 'were checking', 'have checked'], 1, 'B2'],
    ['Not only ___ late, but he also forgot the file.', ['he was', 'was he', 'he is', 'is he'], 1, 'B2'],
    ["I'd rather you ___ that decision later.", ['make', 'made', 'will make', 'would make'], 1, 'B2'],
    ['The panel ___ before we install the sockets.', ['must earth', 'must be earthed', 'must been earthed', 'must earthing'], 1, 'B2'],
    ['It is the first time I ___ a BIM model.', ['use', 'used', 'have used', 'had used'], 2, 'B2'],
    ['Had we checked the revision, the wall ___ in the wrong place.', ['would not go', 'would not have gone', 'did not go', 'had not gone'], 1, 'C1'],
    ['The proposal, ___ was submitted late, still won the tender.', ['that', 'which', 'what', 'who'], 1, 'C1'],
    ['No sooner ___ the release than the client called.', ['we had started', 'had we started', 'we started', 'did we start'], 1, 'C1']
  ];
  var V = [
    ['A meeting that is postponed is ___.', ['cancelled', 'moved to a later time', 'shortened', 'repeated'], 1, 'A2'],
    ['Your ___ is the money you earn every month before any deductions.', ['allowance', 'gross salary', 'bonus', 'invoice'], 1, 'A2'],
    ['A ___ is a short daily meeting where each person says what they did and what is next.', ['stand-up', 'sprint', 'code review', 'workshop'], 0, 'A2'],
    ['If a task is ___, it is being worked on right now.', ['done', 'in progress', 'blocked', 'cancelled'], 1, 'A2'],
    ['A bug that appears only sometimes is ___.', ['critical', 'intermittent', 'cosmetic', 'fatal'], 1, 'B1'],
    ['The ___ lists how much cable and how many fittings the job needs.', ['bill of quantities', 'load schedule', 'shop drawing', 'method statement'], 0, 'B1'],
    ['To ___ a risk means to reduce its effect.', ['ignore', 'mitigate', 'accept', 'escalate'], 1, 'B1'],
    ['If you ___ a task, you take responsibility for finishing it.', ['hand over', 'take on', 'put off', 'write off'], 1, 'B1'],
    ['The design has a comfortable ___ for future extension.', ['margin', 'mark', 'measure', 'matter'], 0, 'B2'],
    ['If something is arguably true, it is ___.', ['definitely true', 'reasonable to argue', 'completely false', 'widely known'], 1, 'B2'],
    ["The consultant's comments were ___ : they changed the whole earthing layout.", ['minor', 'substantial', 'cosmetic', 'optional'], 1, 'B2'],
    ['To ___ a decision means to delay it until later.', ['defer', 'refer', 'differ', 'infer'], 0, 'B2'],
    ['The two documents are ___ : they say different things about the same date.', ['consistent', 'contradictory', 'complementary', 'consecutive'], 1, 'C1'],
    ['A ___ argument is one that convinces you because it is well supported.', ['compelling', 'compulsory', 'complacent', 'competitive'], 0, 'C1']
  ];
  var READ = [
    { lvl: 'A2', title: 'A site visit', text: 'Ahmed works in the technical office of an electrical contractor in Zagazig. Every Monday he visits a site in Cairo to check the progress of the installation. He takes the bus at six in the morning and arrives at eight thirty. On site he checks the shop drawings against the work, writes a short report, and sends photos to his manager. He leaves at four to avoid the traffic. Last week he found two panels in the wrong place, so the team had to move them before the walls were finished.', items: [
      ['Where does Ahmed work?', ['On a site in Cairo', 'In a technical office', 'In a factory', 'At the consultant office'], 1],
      ['How does he travel to Cairo?', ['By car', 'By train', 'By bus', 'By taxi'], 2],
      ['What did he find last week?', ['A missing drawing', 'Two panels in the wrong place', 'A broken cable', 'A late delivery'], 1],
      ['Why does he leave at four?', ['To catch a train', 'To avoid the traffic', 'To finish a report', 'To meet his manager'], 1]
    ] },
    { lvl: 'B1', title: 'One revision number', text: 'Most mistakes on site are not engineering mistakes. Two teams build from two different revisions of the same drawing, and a wall goes up in the wrong place. The rule that prevents this is simple: one drawing, one revision number, one date, one source. Every revision must be issued to everyone who builds from it, and the old one must be marked as superseded. When a site engineer is not sure which revision is current, the correct action is to stop and ask, not to guess. A ten-minute question costs far less than a demolished wall.', items: [
      ['What causes most site mistakes?', ['Wrong materials', 'Different revisions', 'Poor supervision', 'Bad weather'], 1],
      ['How must the old revision be marked?', ['Archived', 'Deleted', 'Superseded', 'Draft'], 2],
      ['What should an engineer do when unsure?', ['Build anyway', 'Stop and ask', 'Guess', 'Wait for the client'], 1],
      ['What costs less than a demolished wall?', ['A ten-minute question', 'A new drawing', 'A longer meeting', 'A second team'], 0]
    ] },
    { lvl: 'B2', title: 'Cable sizing', text: 'Cable sizing is not only about current. You start with the load current from the load schedule, then choose a cable that carries it with a safety margin. Next you check the voltage drop over the actual length, because a long run can fail even when the current is correct. Finally you check the breaker setting so that the cable is protected. If any of the three checks fails, you go up one cable size and repeat. Engineers who skip the second check usually discover the problem at commissioning, when changing the cable is expensive.', items: [
      ['What do you start with?', ['The cable colour', 'The load current', 'The panel size', 'The breaker'], 1],
      ['Why check the voltage drop?', ['A long run can fail with correct current', 'It changes the cable type', 'It is optional', 'It protects the breaker'], 0],
      ['What do you do if a check fails?', ['Reduce the breaker', 'Go up one cable size', 'Ignore it', 'Change the load'], 1],
      ['When is the problem usually found if the second check is skipped?', ['At design', 'At the quotation', 'During the site visit', 'At commissioning'], 3]
    ] },
    { lvl: 'C1', title: 'Automation and judgement', text: 'What is happening in engineering offices is less dramatic than the headlines suggest. The tools are getting better at drafting, at checking clashes, at pulling quantities out of a model. What they are not doing is taking responsibility. Somebody still has to sign the drawing, and that somebody needs to understand why the numbers are what they are. The skill that appreciates fastest is therefore not speed of drafting but judgement, together with the ability to explain a decision to a client who is unhappy with it.', items: [
      ['What are the tools not doing?', ['Drafting', 'Checking clashes', 'Taking responsibility', 'Pulling quantities'], 2],
      ['Which skill gains value fastest?', ['Drafting speed', 'Judgement', 'Typing speed', 'Software knowledge'], 1],
      ['Who still has to sign the drawing?', ['Someone who understands the numbers', 'The software vendor', 'The client', 'The quantity surveyor'], 0],
      ['What is less dramatic than the headlines suggest?', ['The cost of the tools', 'The number of engineers', 'The client complaints', 'What is happening in offices'], 3]
    ] }
  ];
  var L = [
    { audio: 'listen-1.mp3', lvl: 'A2', q: 'When is the meeting?', o: ['Tuesday at nine', 'Tuesday at nine thirty', 'Thursday at nine thirty', 'Tuesday at ten'], a: 1 },
    { audio: 'listen-2.mp3', lvl: 'A2', q: 'How long does the trip take?', o: ['About fourteen minutes', 'About forty minutes', 'About four hours', 'About half an hour'], a: 1 },
    { audio: 'listen-3.mp3', lvl: 'A2', q: 'What is the last part of the phone number?', o: ['Four five six seven', 'Four five seven six', 'Five four six seven', 'Four six five seven'], a: 0 },
    { audio: 'listen-4.mp3', lvl: 'B1', q: 'Why was the panel schedule not finished?', o: ['The client changed two circuits', 'The team was on holiday', 'The printer broke', 'The consultant refused it'], a: 0 },
    { audio: 'listen-5.mp3', lvl: 'B1', q: 'Why did the site visit move?', o: ['The site was closed', 'The consultant is not available on Wednesday', 'The client asked for Thursday', 'The team had a meeting'], a: 1 },
    { audio: 'listen-6.mp3', lvl: 'B1', q: 'What will he do if the keys arrive late?', o: ['Finish the payment screen', 'Call the client', 'Start the export feature', 'Go home'], a: 2 },
    { audio: 'listen-7.mp3', lvl: 'B2', q: 'What is the voltage drop?', o: ['Three point two percent', 'Three point two volts', 'Two point three percent', 'Sixty percent'], a: 0 },
    { audio: 'listen-8.mp3', lvl: 'B2', q: 'What does he prefer?', o: ['Compressing testing', 'Moving the release date', 'Keeping the date and cutting a feature', 'Adding more testers'], a: 2 },
    { audio: 'listen-9.mp3', lvl: 'C1', q: 'What was the real problem?', o: ['The design was wrong', 'Two teams used different revisions', 'The client changed the scope', 'The site team was slow'], a: 1 },
    { audio: 'listen-10.mp3', lvl: 'C1', q: 'What caused the delay?', o: ['A technical failure', 'A missing drawing', 'An undocumented decision', 'A late delivery'], a: 2 }
  ];

  function mk(list, skill) {
    return list.map(function (x) {
      return { skill: skill, q: x[0], o: x[1].slice(), a: x[2], lvl: x[3] };
    });
  }

  /* deterministic option shuffle, same idea as the course items */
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
  var BANK = { grammar: mk(G, 'grammar'), vocab: mk(V, 'vocab') };
  BANK.grammar.forEach(function (q, i) { shuf(q, 'g' + i + q.q); });
  BANK.vocab.forEach(function (q, i) { shuf(q, 'v' + i + q.q); });
  READ.forEach(function (p, pi) {
    p.items.forEach(function (it, i) { shuf({ q: it[0], o: it[1], a: it[2] }, 'r' + pi + i + it[0]); });
  });
  L.forEach(function (q, i) { shuf(q, 'l' + i + q.q); });

  var SECS = [
    { id: 'grammar', name: 'القواعد', nameEn: 'Grammar', icon: '✅', limit: 540, hint: 'الجملة الصح في موضعها' },
    { id: 'vocab', name: 'المفردات', nameEn: 'Vocabulary', icon: '🔧', limit: 360, hint: 'معنى كلمات مجالك' },
    { id: 'reading', name: 'القراءة', nameEn: 'Reading', icon: '📖', limit: 540, hint: 'نصوص تقنية وأسئلة عليها' },
    { id: 'listening', name: 'الاستماع', nameEn: 'Listening', icon: '🎧', limit: 360, hint: 'تسمع مرة وتقدر تعيد مرتين' }
  ];

  /* ---------- engine ---------- */
  var S = null;
  function newRun() {
    S = {
      sec: 0, idx: 0, lvl: START, streakR: 0, streakW: 0,
      answered: [], used: {}, passage: null,
      t0: Date.now(), secEnd: Date.now() + SECS[0].limit * 1000
    };
  }
  function pool(sec) {
    if (sec === 'grammar' || sec === 'vocab') return BANK[sec];
    if (sec === 'listening') return L;
    return null;
  }
  function pickItem(sec) {
    var p = pool(sec);
    if (!p) return null;
    for (var d = 0; d < LV.length; d++) {
      for (var sign = 0; sign < 2; sign++) {
        var want = S.lvl + (sign ? -d : d);
        if (sign === 0 && d === 0) { /* current level first */ }
        if (want < 0 || want >= LV.length) continue;
        for (var i = 0; i < p.length; i++) {
          var q = p[i];
          if (q.used) continue;
          if (LV.indexOf(q.lvl) === want) { q.used = true; return q; }
        }
      }
    }
    return null;
  }
  function pickPassage() {
    var best = null, bestD = 99;
    READ.forEach(function (p) {
      if (p.used) return;
      var d = Math.abs(LV.indexOf(p.lvl) - S.lvl);
      if (d < bestD) { bestD = d; best = p; }
    });
    if (best) best.used = true;
    return best;
  }
  function countFor(sec) {
    if (sec === 'grammar') return 20;
    if (sec === 'vocab') return 14;
    if (sec === 'reading') return 16;
    return 10;
  }
  function nextQuestion() {
    var sec = SECS[S.sec].id;
    if (sec === 'reading') {
      if (!S.passage) { S.passage = pickPassage(); S.passage.i = 0; }
      if (!S.passage) return null;
      var it = S.passage.items[S.passage.i];
      if (!it) return null;
      return { kind: 'reading', passage: S.passage, q: it[0], o: it[1], a: it[2], lvl: S.passage.lvl, skill: 'reading' };
    }
    var q = pickItem(sec);
    if (!q) return null;
    return { kind: sec, q: q.q, o: q.o, a: q.a, lvl: q.lvl, skill: sec, audio: q.audio || null };
  }
  function cur() {
    if (!S.cur) S.cur = nextQuestion();
    return S.cur;
  }
  function advance() {
    var sec = SECS[S.sec].id;
    if (sec === 'reading') {
      S.passage.i++;
      if (S.passage.i >= S.passage.items.length) { S.passage = null; }
    }
    S.cur = null;
    S.idx++;
    if (S.idx >= countFor(sec)) {
      S.sec++;
      S.idx = 0;
      S.passage = null;
      S.streakR = 0; S.streakW = 0;
      if (S.sec >= SECS.length) return 'done';
      S.secEnd = Date.now() + SECS[S.sec].limit * 1000;
      return 'section';
    }
    return 'next';
  }
  function answer(oi) {
    var q = cur();
    if (!q) return;
    var right = (oi === q.a);
    S.answered.push({ skill: q.skill, lvl: q.lvl, right: right });
    if (right) { S.streakR++; S.streakW = 0; } else { S.streakW++; S.streakR = 0; }
    if (S.streakR >= 3) { S.lvl = Math.min(LV.length - 1, S.lvl + 1); S.streakR = 0; }
    if (S.streakW >= 2) { S.lvl = Math.max(0, S.lvl - 1); S.streakW = 0; }
    return right;
  }

  /* ---------- result ---------- */
  function summarise() {
    var perLvl = {}, perSkill = {};
    S.answered.forEach(function (a) {
      perLvl[a.lvl] = perLvl[a.lvl] || { c: 0, t: 0 };
      perLvl[a.lvl].t++; if (a.right) perLvl[a.lvl].c++;
      perSkill[a.skill] = perSkill[a.skill] || { c: 0, t: 0 };
      perSkill[a.skill].t++; if (a.right) perSkill[a.skill].c++;
    });
    var ability = 0;
    LV.forEach(function (lv, i) {
      var p = perLvl[lv];
      if (p && p.t >= 2 && p.c / p.t >= 0.6) ability = Math.max(ability, i);
    });
    /* a range cannot sit above a skill he cannot do: cap it by the weakest skill */
    ['grammar', 'vocab', 'reading', 'listening'].forEach(function (k) {
      var items = S.answered.filter(function (a) { return a.skill === k; });
      if (items.length < 2) return;
      var best = 0, ok = false;
      LV.forEach(function (lv, i) {
        var set = items.filter(function (a) { return a.lvl === lv; });
        if (set.length >= 2 && set.filter(function (a) { return a.right; }).length / set.length >= 0.5) { best = Math.max(best, i); ok = true; }
      });
      ability = Math.min(ability, ok ? best : 0);
    });
    var acc = S.answered.length ? S.answered.filter(function (a) { return a.right; }).length / S.answered.length : 0;
    if (acc < 0.4 && ability > 0) ability--;
    var hi = Math.min(LV.length - 1, ability + 1);
    return { ability: ability, lo: LV[ability], hi: LV[hi], perSkill: perSkill, acc: acc, total: S.answered.length };
  }
  function skillRow(id, per) {
    var sec = SECS.filter(function (s) { return s.id === id; })[0];
    var p = per[id];
    var pct = p && p.t ? Math.round(p.c / p.t * 100) : null;
    return UI.skillRowHtml({ name: sec.name, hint: sec.hint, hintEn: sec.hint, pct: pct });
  }

  /* ---------- screens ---------- */
  UI.placeHtml = function () {
    if (!S) { newRun(); }
    var sec = SECS[S.sec], q = cur();
    var left = Math.max(0, Math.round((S.secEnd - Date.now()) / 1000));
    var mm = Math.floor(left / 60), ss = left % 60;
    var total = countFor(sec.id);
    var h = '<div class="screen">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><div><h2>' + UI.L('تحديد المستوى', 'Placement test') + '</h2>' +
      '<div class="sub">' + UI.L(sec.name, sec.nameEn) + ' · ' + UI.L('قسم ' + (S.sec + 1) + ' من 4', 'Section ' + (S.sec + 1) + ' of 4') + '</div></div>' +
      '<span class="tag" dir="ltr" id="ptimer">' + mm + ':' + (ss < 10 ? '0' + ss : ss) + '</span></div>' +
      '<div class="pbar"><i id="pbarFill" style="width:' + Math.round(S.idx / total * 100) + '%"></i></div>' +
      '<div class="note small">' + UI.L('سؤال ' + (S.idx + 1) + ' من ' + total + ' في القسم ده · الاختبار كله حوالي ٣٠ دقيقة', 'Item ' + (S.idx + 1) + ' of ' + total + ' in this section · about 30 minutes in total') + '</div>';
    if (!q) { h += '</div></div>'; return h; }
    h += '<div class="pq" data-pq="1"><div class="sec">' + sec.icon + ' ' + UI.L(sec.name, sec.nameEn) + '</div>';
    if (q.kind === 'reading') h += '<div class="readText passage" style="margin:8px 0">' + UI.esc(q.passage.text) + '</div>';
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
    var day = DAY_OF[r.lo] || 1;
    var unit = (window.UNITS || []).filter(function (u) { return u.days.indexOf(day) >= 0; })[0] || null;
    EN.state.placed = true;
    EN.state.introSeen = true;
    EN.state.cur = day;
    EN.state.startDate = EN.localDate();
    EN.state.viewDay = day;
    EN.state.placement = { score: r.total, of: r.total, level: r.lo, hi: r.hi, day: day, v: 3 };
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
    var h = '<div class="screen result">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><h2>' + UI.L('نتيجتك', 'Your result') + '</h2><span class="sub">Estimated range</span></div>' +
      '<div class="lvlbig" style="font-size:38px">' + r.lo + ' ' + UI.L('قوي', 'strong') + ' <span style="opacity:.45">/</span> ' + r.hi + ' ' + UI.L('ضعيف', 'weak') + '</div>' +
      '<div class="chips"><span class="chip on">' + UI.L(r.total + ' سؤال', r.total + ' items') + '</span>' +
      '<span class="chip">' + Math.round(r.acc * 100) + '%</span></div>' +
      '<p class="note small"' + rtl + '>' + UI.L('ده مدى مش رقم واحد: مستواك بين الاتنين، وأقرب لللي على الشمال. النتيجة من ٦٠ سؤال في أربع مهارات.', 'A range, not one label: you sit between the two, closer to the left one. Based on 60 items across four skills.') + '</p></div>';

    h += '<div class="panel" style="--i:1"><div class="panelhead"><h2>' + UI.L('مستواك ده معناه إيه', 'What this level means') + '</h2><span class="sub">In plain words</span></div>' +
      '<div class="lvlcan"><div class="ct">' + UI.L('بتقدر تعمل ده', 'You can do this') + '</div><div class="cl"' + rtl + '>' + UI.esc(BAND[r.lo].canAr) + '</div></div>' +
      '<div class="lvlcan no"><div class="ct">' + UI.L('اللي ناقصك', 'What you are missing') + '</div><div class="cl"' + rtl + '>' + UI.esc(BAND[r.hi].cannotAr) + '</div></div></div>';

    h += '<div class="panel" style="--i:2"><div class="panelhead"><h2>' + UI.L('هتبدأ فين', 'Where you start') + '</h2><span class="sub">Start here</span></div>';
    if (unit) {
      h += '<div class="chips"><span class="chip on">' + UI.L('الوحدة ' + unit.n + ' من 10', 'Unit ' + unit.n + ' of 10') + '</span><span class="chip">' + unit.band + '</span><span class="chip">' + UI.L('يوم ' + day, 'Day ' + day) + '</span></div>' +
        '<div class="cando"' + rtl + '>' + UI.esc(UI.L(unit.canDoAr, unit.canDoEn)) + '</div>';
    }
    h += '<div class="row" style="margin-top:10px"><button class="btn primary wide" data-start="1">' + UI.L('ابدأ من هنا ›', 'Start here ›') + '</button></div></div>';

    h += '<div class="panel" style="--i:3"><div class="panelhead"><h2>' + UI.L('المهارات', 'Skills') + '</h2><span class="sub">Per skill</span></div>';
    ['grammar', 'vocab', 'reading', 'listening'].forEach(function (id) { h += skillRow(id, r.perSkill); });
    h += '</div></div>';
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
      if (left <= 0) { clearInterval(tick); tick = null; nextSection(true); }
    }, 1000);
  }
  function nextSection(byTimer) {
    S.sec++; S.idx = 0; S.passage = null; S.cur = null; S.streakR = 0; S.streakW = 0;
    if (S.sec >= SECS.length) { UI.go('result'); return; }
    S.secEnd = Date.now() + SECS[S.sec].limit * 1000;
    UI.render();
  }
  var plays = 0;
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!S) return;
    if (t.closest('[data-pa2]')) {
      var oi = parseInt(t.closest('[data-pa2]').getAttribute('data-pa2'), 10);
      var q = cur();
      if (!q || S.locked) return;
      S.locked = true;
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
        if (r === 'section') { UI.render(); return; }
        UI.render();
      }, 380);
      return;
    }
    if (t.closest('#plAudio')) { /* handled below */ }
  }, true);

  var _render = UI.render;
  UI.render = function () {
    _render.apply(null, arguments);
    if (EN.state.view && EN.state.view.screen === 'placement') {
      var a = document.getElementById('plAudio');
      if (a) {
        plays = 0;
        a.addEventListener('play', function () {
          if (plays >= 2) { a.pause(); return; }
          plays++;
          var n = document.getElementById('plPlays');
          if (n) n.textContent = UI.L('سمعت ' + plays + ' من 2', 'Play ' + plays + ' of 2');
        });
      }
      startTimer();
    }
  };

  /* a result from the old 24-item test is not this test: ask once for the real one */
  if (EN.state.placement && EN.state.placement.v !== 3) {
    EN.state.placed = false;
    delete EN.state.placement;
    EN.state.view = { screen: 'placement' };
    EN.save();
  }

  window.PLACEMENT_RUN = function () { return S; };
  UI.render();
})();
