/* CEFR units, mastery gate and checkpoint flow. Loaded after app.js and re-renders home. */
(function () {
  var EN = window.EN, UI = window.UI, DAYS = EN.DAYS, UNITS = window.UNITS || [];
  if (!UNITS.length) return;

  var S = EN.state;
  S.units = S.units || {};
  S.unit = S.unit || 1;

  function uState(n) {
    var k = S.units[n];
    if (!k) k = S.units[n] = { attempts: 0, best: 0, passed: false, ans: {} };
    k.ans = k.ans || {};
    return k;
  }
  function unitByDay(d) {
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].days.indexOf(d) >= 0) return UNITS[i];
    return UNITS[0];
  }
  function currentUnit() {
    for (var i = 0; i < UNITS.length; i++) if (!uState(UNITS[i].n).passed) return UNITS[i];
    return UNITS[UNITS.length - 1];
  }
  function viewUnit() {
    var n = S.viewUnit || currentUnit().n;
    return UNITS.filter(function (u) { return u.n === n; })[0] || currentUnit();
  }
  function unlocked(u) {
    if (u.n === 1) return true;
    return !!uState(u.n - 1).passed;
  }
  function dayPractised(d) {
    var sc = EN.scoreDay(d);
    return sc && sc.all.t > 0 && sc.all.t === totalItems(d);
  }
  function totalItems(d) {
    var day = DAYS[d - 1], s = EN.sections(day), n = 0;
    Object.keys(s).forEach(function (k) { n += s[k].length; });
    return n;
  }
  function unitPractised(u) {
    var n = 0;
    u.days.forEach(function (d) { if (dayPractised(d)) n++; });
    return n;
  }
  function pick(arr, n, off) {
    var out = [];
    for (var i = 0; i < n && arr.length; i++) out.push(arr[(off + i) % arr.length]);
    return out;
  }
  /* One bucket per day per skill, then interleaved, so every attempt draws from
     all four days of the unit instead of the first day only. */
  function interleave(groups) {
    var out = [], max = 0, k, g;
    for (g = 0; g < groups.length; g++) max = Math.max(max, groups[g].length);
    for (k = 0; k < max; k++) {
      for (g = 0; g < groups.length; g++) if (groups[g][k]) out.push(groups[g][k]);
    }
    return out;
  }
  function checkpointItems(u, attempt) {
    var listen = [], vocab = [], read = [], quiz = [];
    u.days.forEach(function (dn) {
      var day = DAYS[dn - 1];
      listen.push((day.listen.qs || []).map(function (q) { return { sec: 'listen', q: q.q, o: q.o, a: q.a, day: dn }; }));
      read.push((day.read.qs || []).map(function (q) { return { sec: 'read', q: q.q, o: q.o, a: q.a, day: dn }; }));
      quiz.push((day.quiz || []).map(function (q) { return { sec: 'quiz', q: q.q, o: q.o, a: q.a, day: dn }; }));
      vocab.push((day.vocab || []).map(function (v, i) {
        var others = day.vocab.filter(function (x) { return x.en !== v.en; }).map(function (x) { return x.ar; });
        if (others.length < 2) return null;
        var opts = [v.ar, others[(i + attempt) % others.length], others[(i + attempt + 1) % others.length]];
        var rot = (i + attempt) % 3;
        opts = opts.slice(rot).concat(opts.slice(0, rot));
        return EN.shuffleQ({ sec: 'vocab', q: 'What does "' + v.en + '" mean?', o: opts, a: opts.indexOf(v.ar), day: dn },
          'ck' + dn + ':' + i + ':' + v.en);
      }).filter(Boolean));
    });
    var off = (attempt - 1) * 2;
    return pick(interleave(listen), 2, off).concat(pick(interleave(vocab), 4, off))
      .concat(pick(interleave(read), 2, off)).concat(pick(interleave(quiz), 2, off));
  }
  var PASS = 8, OF = 10;
  var SECNAME = {
    listen: ['الاستماع', 'Listening'], vocab: ['المفردات', 'Vocabulary'],
    read: ['القراءة', 'Reading'], quiz: ['القواعد', 'Grammar']
  };
  function secLabel(sec) {
    var m = SECNAME[sec] || [sec, sec];
    return UI.L(m[0], m[1]);
  }
  function passNeeded(n) { return Math.min(PASS, Math.max(1, Math.ceil(n * PASS / OF))); }

  /* viewDay: stay inside the unit being viewed */
  UI.viewDay = function () {
    var u = viewUnit();
    if (S.viewDay && u.days.indexOf(S.viewDay) >= 0) return S.viewDay;
    var first = null;
    for (var i = 0; i < u.days.length; i++) { if (!dayPractised(u.days[i])) { first = u.days[i]; break; } }
    return first || u.days[0];
  };

  /* ---------- home ---------- */
  UI.homeHtml = function () {
    var u = viewUnit();
    var d = UI.viewDay();
    if (u.days.indexOf(d) < 0) d = u.days[0];
    var day = DAYS[d - 1], us = uState(u.n), prac = unitPractised(u);
    var done = 0;
    UI.TASKS.forEach(function (t) { if (EN.dayState(d).done[t.id]) done++; });
    var lv = EN.levelEstimate();
    var nxt = null;
    for (var k = 0; k < UI.TASKS.length; k++) { if (!EN.dayState(d).done[UI.TASKS[k].id]) { nxt = UI.TASKS[k]; break; } }
    var allDone = EN.daysDone() >= EN.DAYS.length;

    var h = '<div class="screen"><div class="home"><div class="home-main">';

    /* ---------- today ---------- */
    h += '<div class="hero today">' +
      '<div class="chips">' +
      (allDone ? '<span class="chip on">' + UI.L('المسار كامل ✓', 'Course complete ✓') + '</span>' : '') +
      '<span class="chip' + (allDone ? '' : ' on') + '">' + UI.L('الوحدة ' + u.n + ' من ' + UNITS.length, 'Unit ' + u.n + ' of ' + UNITS.length) + '</span>' +
      '<span class="chip">' + u.band + '</span>' +
      '<span class="chip">' + UI.L('مستواك: ', 'Level: ') + UI.esc(lv.code) + '</span></div>' +
      (UI.lang === 'en'
        ? '<div class="cando">' + UI.esc(u.canDoEn) + '</div>'
        : '<div class="cando" dir="rtl">' + UI.esc(u.canDoAr) + '</div><div class="candoEn">' + UI.esc(u.canDoEn) + '</div>') +
      '<div class="dayline">' + (allDone
        ? UI.L('كل الأيام مفتوحة — ارجع لأي يوم من الشرايط تحت.', 'Every day is open - jump back into any of them below.')
        : UI.L('اليوم ' + d + ' · ' + day.theme, 'Day ' + d + ' · ' + day.themeEn)) + '</div>' +
      '<div class="todayfoot">' +
        (nxt
          ? '<button class="btn primary" data-open="' + nxt.id + '">' + UI.L(done ? 'كمّل: ' : 'ابدأ: ', done ? 'Continue: ' : 'Start: ') + UI.L(nxt.ar, nxt.en) + ' ›</button>'
          : '<span class="chip on">' + UI.L('خلصت مهام النهاردة ✓', 'All tasks done today ✓') + '</span>') +
        '<div class="todaycount"><b>' + done + '</b><span>/ ' + UI.TASKS.length + ' ' + UI.L('مهام النهاردة', 'tasks today') + '</span></div>' +
      '</div>' +
      '<div class="segbar">' + UI.TASKS.map(function (t) { return '<i class="seg' + (EN.dayState(d).done[t.id] ? ' on' : '') + '"></i>'; }).join('') + '</div>' +
    '</div>';

    /* what this unit lets you do, skill by skill */
    if (u.skills) {
      h += '<div class="panel unitSkills" style="--i:0"><div class="panelhead"><h2>' + UI.L('الوحدة دي بتقدر تعمل إيه', 'What this unit lets you do') + '</h2><span class="sub">Can-do</span></div>';
      [['listen', '\ud83c\udfa7', 'الاستماع', 'Listening'], ['read', '\ud83d\udcd6', 'القراءة', 'Reading'],
       ['speak', '\ud83c\udf99\ufe0f', 'الكلام', 'Speaking'], ['write', '\u270d\ufe0f', 'الكتابة', 'Writing']].forEach(function (row) {
        h += '<div class="uskill"><span class="uico">' + row[1] + '</span><span class="uname">' + UI.L(row[2], row[3]) + '</span><span class="uline">' + UI.esc(u.skills[row[0]]) + '</span></div>';
      });
      h += '</div>';
    }

    /* unit ladder */
    h += '<div class="sectlabel"><span>' + UI.L('الوحدات', 'Units') + '</span><i>' + UI.L(u.n + ' من ' + UNITS.length, u.n + ' of ' + UNITS.length) + '</i></div>';
    h += '<div class="strip">';
    UNITS.forEach(function (uu) {
      var st = uState(uu.n), cls = 'daychip unitchip';
      if (st.passed) cls += ' done';
      if (uu.n === u.n) cls += ' now';
      if (!unlocked(uu)) cls += ' locked';
      h += '<button class="' + cls + '" data-unit="' + uu.n + '"' + (unlocked(uu) ? '' : ' disabled') + '>' +
        '<b>' + (st.passed ? '✓' : uu.n) + '</b><small>' + uu.band + '</small></button>';
    });
    h += '</div>';

    /* day chips inside the unit */
    h += '<div class="sectlabel"><span>' + UI.L('أيام الوحدة ' + u.n, 'Days in unit ' + u.n) + '</span><i>' + prac + ' / ' + u.days.length + ' ' + UI.L('اتمرنت', 'practised') + '</i></div>';
    h += '<div class="strip daysrow">';
    u.days.forEach(function (dn) {
      var st = EN.dayState(dn), cls = 'daychip';
      if (st.completed) cls += ' done';
      if (dn === d) cls += ' now';
      h += '<button class="' + cls + '" data-day="' + dn + '"><b>' + dn + '</b><small>' + (st.completed ? '✓' : (dayPractised(dn) ? UI.L('اتمرن', 'started') : EN.DAYS[dn - 1].lvl)) + '</small></button>';
    });
    h += '</div>';

    /* day explanation card */
    h += '<div class="sectlabel"><span>' + UI.L('الشرح', 'Explanation') + '</span><i>' + UI.L('اقرا قبل ما تتمرن', 'read before you practise') + '</i></div>';
    h += '<button class="card explaincard" data-explain="read" style="--i:0">' +
      '<span class="ico">📘</span>' +
      '<span class="body"><span class="t">' + UI.L('شرح اليوم ' + d + ' مكتوب', 'Day ' + d + ' written explanation') + '</span>' +
      '<span class="l">' + UI.L('القاعدة، والكلمات والجمل الجاهزة، والنطق — بأمثلة وشرح عربي', 'The rule, the words and chunks, and the sounds - explained in Arabic with examples') + '</span>' +
      '<span class="meta"><span class="tag">' + UI.L('مكتوب + فيديو', 'text + video') + '</span></span></span>' +
      '<span class="state">›</span></button>';

    /* task cards */
    h += '<div class="sectlabel"><span>' + UI.L('مهام النهاردة', "Today's tasks") + '</span><i>' + done + ' / ' + UI.TASKS.length + '</i></div>';
    h += '<div class="cards">';
    UI.TASKS.forEach(function (t, i) {
      var isDone = !!EN.dayState(d).done[t.id], tag = '';
      if (t.id === 'listen' || t.id === 'vocab' || t.id === 'read' || t.id === 'quiz') tag = UI.scoreTag(t.id, d);
      if (t.id === 'review') { var rs = EN.revScore(d); if (rs.of) tag = '<span class="tag score">' + rs.c + '/' + rs.of + '</span>'; }
      if (t.id === 'write') { var wt = (EN.dayState(d).writing || '').trim(); if (wt) tag = '<span class="tag score">' + wt.split(/\s+/).length + ' ' + UI.L('كلمة', 'words') + '</span>'; }
      h += '<button class="card ' + (isDone ? 'done' : '') + '" style="--i:' + i + '" data-open="' + t.id + '">' +
        '<span class="ico">' + t.icon + '</span>' +
        '<span class="body"><span class="t">' + UI.L(t.ar, t.en) + '</span><span class="l">' + UI.L(t.line, t.lineEn) + '</span>' +
        '<span class="meta">' + tag + (isDone ? '<span class="tag" style="color:var(--mint);border-color:var(--mint-dim)">' + UI.L('تم', 'done') + '</span>' : '') + '</span></span>' +
        '<span class="state">' + (isDone ? '✓' : '›') + '</span></button>';
    });
    h += '</div>';

    /* checkpoint card (lives in the side rail, under the level panel) */
    var ck = '<div class="panel checkpoint" style="--i:9">' +
      '<div class="panelhead"><h2>' + UI.L('الشيك بوينت', 'Checkpoint') + '</h2><span class="sub">Mastery gate</span></div>';
    if (us.passed) {
      ck += '<p class="note">' + UI.L('الوحدة دي خلصت ✓ أحسن نتيجة ' + us.best + '/' + OF + '.', 'Unit cleared ✓ best score ' + us.best + '/' + OF + '.') + '</p>';
      if (u.n < UNITS.length) ck += '<button class="btn primary" data-unit="' + (u.n + 1) + '">' + UI.L('الوحدة اللي بعدها ›', 'Next unit ›') + '</button>';
    } else if (prac < u.days.length) {
      ck += '<p class="note">' + UI.L('مقفول لحد ما تتمرن على الأيام الأربعة: ' + prac + '/' + u.days.length + '.', 'Locked until you practise all four days: ' + prac + '/' + u.days.length + '.') + '</p>' +
        '<p class="note small">' + UI.L('الشرط: تجاوب كل أسئلة الاستماع والمفردات والقراءة والقواعد في كل يوم.', 'Requirement: answer every listening, vocabulary, reading and grammar item in each day.') + '</p>';
    } else {
      ck += '<p class="note">' + UI.L('جاهز. ١٠ أسئلة من الوحدة، لازم ' + PASS + ' صح عشان تعدّي.', 'Ready. Ten items from this unit, ' + PASS + ' correct to pass.') + '</p>' +
        (us.attempts ? '<p class="note small">' + UI.L('محاولات: ' + us.attempts + ' · أحسن نتيجة ' + us.best + '/' + OF, 'Attempts: ' + us.attempts + ' · best ' + us.best + '/' + OF) + '</p>' : '') +
        '<button class="btn primary" data-startcheck="1">' + UI.L(us.attempts ? 'أعد المحاولة بأسئلة مختلفة' : 'ابدأ الشيك بوينت', us.attempts ? 'Retry with different items' : 'Start checkpoint') + '</button>';
    }
    ck += '</div>';

    h += '</div><aside class="home-side">' + UI.progressPanel() + ck + '</aside></div></div>';
    return h;
  };

  /* ---------- checkpoint ---------- */
  UI.chk = null;
  function startCheckpoint() {
    var u = viewUnit(), us = uState(u.n);
    us.attempts++;
    us.ans = {};
    EN.save();
    UI.chk = { unit: u.n, items: checkpointItems(u, us.attempts), i: 0, ans: {} };
    UI.go('checkpoint');
  }
  UI.checkpointHtml = function () {
    var c = UI.chk;
    if (!c) return '<div class="screen"><div class="panel" style="--i:0"><p class="note">' +
      UI.L('الشيك بوينت ده مش مفتوح دلوقتي. ارجع للوحدة وابدأه تاني.', 'This checkpoint is not open. Go back to the unit and start it again.') +
      '</p><div class="row"><button class="btn primary" data-back="1">' + UI.L('رجوع', 'Back') + '</button></div></div></div>';
    var u = UNITS.filter(function (x) { return x.n === c.unit; })[0];
    var it = c.items[c.i], total = c.items.length;
    var h = '<div class="screen">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><div><h2>' + UI.L('شيك بوينت الوحدة ' + u.n, 'Unit ' + u.n + ' checkpoint') + '</h2>' +
      '<div class="sub">' + u.band + ' · ' + passNeeded(total) + '/' + total + '</div></div><span class="tag" dir="ltr">' + (c.i + 1) + ' / ' + total + '</span></div>' +
      (c.i === 0 ? '<div class="note small"' + (UI.lang === 'en' ? '' : ' dir="rtl"') + '>' + UI.esc(UI.L(u.canDoAr, u.canDoEn)) + '</div>' : '') +
      '<div class="pbar"><i id="pbarFill"></i></div>' +
      '<div class="pq" data-pq="1"><div class="sec">' + secLabel(it.sec) + ' · ' + UI.L('يوم', 'day') + ' ' + it.day + '</div>' +
      '<div class="qt">' + UI.esc(it.q) + '</div>';
    it.o.forEach(function (o, oi) { h += '<button class="opt" data-chk="' + oi + '">' + UI.esc(o) + '</button>'; });
    h += '</div></div></div>';
    return h;
  };
  UI.chkAnswer = function (oi) {
    var c = UI.chk;
    if (!c || !c.items[c.i]) { UI.go('home'); return; }
    var it = c.items[c.i];
    c.ans[c.i] = { given: oi, a: it.a };
    var opts = document.querySelectorAll('[data-chk]');
    for (var i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      var o = parseInt(opts[i].getAttribute('data-chk'), 10);
      if (o === it.a) opts[i].classList.add('right');
      else if (o === oi) opts[i].classList.add('wrong');
    }
    setTimeout(function () {
      c.i++;
      if (c.i >= c.items.length) UI.go('chkresult');
      else UI.render();
    }, 400);
  };
  UI.chkResultHtml = function () {
    var c = UI.chk;
    if (!c) return UI.checkpointHtml();
    var u = UNITS.filter(function (x) { return x.n === c.unit; })[0], us = uState(u.n);
    var correct = 0, total = c.items.length, need = passNeeded(total);
    Object.keys(c.ans).forEach(function (k) { if (c.ans[k].given === c.ans[k].a) correct++; });
    var pass = correct >= need;
    us.best = Math.max(us.best, correct);
    if (pass && !us.passed) { us.passed = true; if (u.n >= S.unit) S.unit = u.n + 1; }
    EN.save();

    var h = '<div class="screen result">';
    h += '<div class="panel" style="--i:0"><div class="bandmark">' + u.band + '</div><div class="panelhead"><h2>' + (pass ? UI.L('عدّيت ✓', 'Passed ✓') : UI.L('لسه', 'Not yet')) + '</h2><span class="sub">' + u.band + '</span></div>' +
      '<div class="lvlbig" style="color:' + (pass ? 'var(--mint)' : 'var(--amber)') + '">' + correct + '/' + total + '</div>' +
      '<p class="note">' + (pass
        ? UI.L('الوحدة دي اتقفلت. الهدف كان: ', 'Unit cleared. The goal was: ')
        : UI.L('محتاج ' + need + ' من ' + total + ' عشان تعدّي. الهدف: ', 'You need ' + need + ' of ' + total + ' to pass. The goal: ')) + '</p>' +
      '<p class="note"' + (UI.lang === 'en' ? '' : ' dir="rtl"') + '>' + UI.esc(UI.L(u.canDoAr, u.canDoEn)) + '</p>' +
      (pass ? '' : '<p class="note small">' + UI.L('أعد المحاولة بأسئلة مختلفة من نفس الوحدة، أو ارجع للأيام اللي جبت فيها أقل نتيجة.', 'Retry with different items from the same unit, or go back to the day with your lowest score.') + '</p>') +
      '</div>';
    if (pass && u.n < UNITS.length) {
      var nxt = UNITS[u.n];
      h += '<div class="panel" style="--i:1"><div class="panelhead"><h2>' + UI.L('الوحدة الجديدة', 'Next unit') + '</h2><span class="sub">' + nxt.band + '</span></div>' +
        '<p class="note"' + (UI.lang === 'en' ? '' : ' dir="rtl"') + '>' + UI.esc(UI.L(nxt.canDoAr, nxt.canDoEn)) + '</p>' +
        '<button class="btn primary wide" data-unit="' + nxt.n + '">' + UI.L('ابدأ الوحدة ' + nxt.n + ' ›', 'Start unit ' + nxt.n + ' ›') + '</button></div>';
    }
    if (pass && u.n >= UNITS.length) {
      h += '<div class="panel" style="--i:1"><p class="note">' + UI.L('وصلت لآخر وحدة. من هنا الطريق: تفاعل حقيقي مع ناس، وأسئلة أكبر من الكورس.', 'You reached the last unit. From here the path is real interaction and material bigger than this course.') + '</p></div>';
    }
    h += '<div class="panel" style="--i:2"><div class="row"><button class="btn ghost" data-unit="' + u.n + '">' + UI.L('رجوع للوحدة', 'Back to unit') + '</button>' +
      (pass ? '' : '<button class="btn primary" data-startcheck="1">' + UI.L('أعد المحاولة', 'Retry') + '</button>') + '</div></div>';
    h += '</div>';
    return h;
  };

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var un = t.closest('[data-unit]');
    if (un) {
      var n = parseInt(un.getAttribute('data-unit'), 10);
      S.viewUnit = n;
      var uu = UNITS.filter(function (x) { return x.n === n; })[0];
      if (uu) S.viewDay = uu.days[0];
      EN.save(); UI.go('home'); return;
    }
    var chk = t.closest('[data-chk]');
    if (chk) { UI.chkAnswer(parseInt(chk.getAttribute('data-chk'), 10)); return; }
    if (t.closest('[data-startcheck]')) { startCheckpoint(); return; }
  });

  UI.render();
})();
