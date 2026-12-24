/* Core: state, scoring, level estimate, progress report. Rule-based, no model. */
(function () {
  var LS = 'en_practice_v3';
  var DAYS = window.COURSE_DAYS || [];
  var LQ = window.LISTEN_QS || {};

  DAYS.forEach(function (d) {
    if ((!d.listen.qs || !d.listen.qs.length) && LQ[d.d]) d.listen.qs = LQ[d.d];
    if (!d.listen.qs) d.listen.qs = [];
  });

  /* The source keyed most items on the first option, so the display order is
     permuted per item. The permutation is seeded from the question itself, so it
     is identical on every load and saved answers stay valid. */
  function seedOf(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) >>> 0;
      var t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleQ(q, key) {
    if (!q || !q.o || q.o.length < 2) return q;
    var idx = [], i, j, tmp, r = rng(seedOf(key));
    for (i = 0; i < q.o.length; i++) idx.push(i);
    for (i = idx.length - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; }
    var opts = idx.map(function (k) { return q.o[k]; });
    q.o = opts;
    q.a = idx.indexOf(q.a);
    return q;
  }
  DAYS.forEach(function (d) {
    (d.quiz || []).forEach(function (q, i) { shuffleQ(q, 'q' + d.d + ':' + i + ':' + q.q); });
    ((d.read && d.read.qs) || []).forEach(function (q, i) { shuffleQ(q, 'r' + d.d + ':' + i + ':' + q.q); });
    (d.listen.qs || []).forEach(function (q, i) { shuffleQ(q, 'l' + d.d + ':' + i + ':' + q.q); });
  });
  if (window.PLACEMENT && window.PLACEMENT.sections) {
    window.PLACEMENT.sections.forEach(function (sec, si) {
      (sec.items || []).forEach(function (q, i) { shuffleQ(q, 'p' + si + ':' + i + ':' + q.q); });
    });
  }
  function daySig(day) {
    var parts = [];
    (day.quiz || []).forEach(function (q) { parts.push(q.q + '|' + q.o.join('|') + '|' + q.a); });
    ((day.read && day.read.qs) || []).forEach(function (q) { parts.push(q.q + '|' + q.o.join('|') + '|' + q.a); });
    (day.listen.qs || []).forEach(function (q) { parts.push(q.q + '|' + q.o.join('|') + '|' + q.a); });
    (day.vocab || []).forEach(function (v) { parts.push(v.en + '|' + v.ar); });
    var str = parts.join('#'), h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function localDate(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function load() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
  var state = load();
  state.days = state.days || {};
  state.streak = state.streak || { n: 0, last: null };
  state.placed = !!state.placed;
  state.cur = state.cur || 1;
  if (!state.startDate) state.startDate = localDate();
  function save() { try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {} }

  /* Answers are stored by option position. When a day's items change, the old
     positions no longer mean anything, so only that day's answers are cleared -
     done flags, writing and the streak stay. */
  /* the placement bands were recalibrated on 21 Dec: recompute the stored result
     from his score instead of asking him to sit the test again */
  if (state.placement && !state.placement.v && window.PLACEMENT && window.PLACEMENT.bandFor) {
    var pb = window.PLACEMENT.bandFor(state.placement.score);
    state.placement = { score: state.placement.score, of: state.placement.of || 24, level: pb.level, day: pb.day, v: 2 };
    state.cur = pb.day;
    state.viewDay = pb.day;
    var psu = 1;
    (window.UNITS || []).forEach(function (u) { if (u.days.indexOf(pb.day) >= 0) psu = u.n; });
    state.viewUnit = psu;
    state.unit = psu;
    state.units = state.units || {};
    for (var pui = 1; pui < psu; pui++) {
      var puo = state.units[pui] = state.units[pui] || { attempts: 0, best: 0, passed: false, ans: {} };
      puo.ans = puo.ans || {};
      if (!puo.passed) { puo.passed = true; puo.byPlacement = true; }
    }
    save();
  }

  state.sig = state.sig || {};
  DAYS.forEach(function (d) {
    var sig = daySig(d), prev = state.sig[d.d];
    state.sig[d.d] = sig;
    if (prev && prev !== sig && state.days[d.d]) {
      state.days[d.d].ans = {};
      if (state.days[d.d].rev) state.days[d.d].rev.ans = {};
    }
  });
  save();

  function dayState(d) {
    var k = state.days[d];
    if (!k) k = state.days[d] = { done: {}, ans: {} };
    k.done = k.done || {}; k.ans = k.ans || {};
    return k;
  }

  function vocabQs(day) {
    var items = day.vocab || [], out = [];
    for (var i = 0; i < items.length; i++) {
      var others = [];
      for (var j = 0; j < items.length; j++) if (j !== i) others.push(items[j].ar);
      if (!others.length) continue;
      var a = others[i % others.length], b = others[(i + 1) % others.length];
      if (b === a) b = others[(i + 2) % others.length] || a;
      var opts = [items[i].ar, a, b], rot = i % 3;
      opts = opts.slice(rot).concat(opts.slice(0, rot));
      var vq = { q: 'What does "' + items[i].en + '" mean?', o: opts, a: opts.indexOf(items[i].ar) };
      out.push(shuffleQ(vq, 'v' + day.d + ':' + i + ':' + items[i].en));
    }
    return out;
  }

  function sections(day) {
    return { listen: day.listen.qs || [], vocab: vocabQs(day), read: day.read.qs || [], quiz: day.quiz || [] };
  }

  function scoreDay(d) {
    var day = DAYS[d - 1]; if (!day) return null;
    var s = sections(day), ans = dayState(d).ans, out = {}, tot = { c: 0, t: 0 };
    Object.keys(s).forEach(function (k) {
      var items = s[k], c = 0, n = 0;
      items.forEach(function (q, i) {
        var given = ans[k + i];
        if (given !== undefined) { n++; if (given === q.a) c++; }
      });
      out[k] = { c: c, t: n };
      tot.c += c; tot.t += n;
    });
    out.all = tot;
    return out;
  }
  function answeredIn(d, sec) {
    var day = DAYS[d - 1]; if (!day) return 0;
    var list = sections(day)[sec] || [], ans = dayState(d).ans, n = 0;
    list.forEach(function (q, i) { if (ans[sec + i] !== undefined) n++; });
    return n;
  }

  function todayDay() {
    var a = new Date(state.startDate + 'T00:00:00').getTime();
    var b = new Date(localDate() + 'T00:00:00').getTime();
    var passed = Math.max(0, Math.floor((b - a) / 86400000));
    return Math.min(DAYS.length, Math.max(1, state.cur + passed));
  }

  function streakNow() {
    var s = state.streak; if (!s.last) return 0;
    var y = localDate(new Date(new Date(localDate() + 'T00:00:00').getTime() - 86400000));
    return (s.last === localDate() || s.last === y) ? s.n : 0;
  }

  function overall() {
    var sec = { listen: { c: 0, t: 0 }, vocab: { c: 0, t: 0 }, read: { c: 0, t: 0 }, quiz: { c: 0, t: 0 } };
    var c = 0, t = 0;
    DAYS.forEach(function (day) {
      var sc = scoreDay(day.d);
      Object.keys(sec).forEach(function (k) { sec[k].c += sc[k].c; sec[k].t += sc[k].t; });
      c += sc.all.c; t += sc.all.t;
    });
    return { sec: sec, c: c, t: t, pct: t ? Math.round(c / t * 100) : null };
  }

  function levelEstimate() {
    var o = overall();
    if (o.t < 10) return { code: state.placement ? state.placement.level : '—', pct: o.pct,
      note: 'التقدير ده بيتبني من إجاباتك اليومية. جاوب ١٠ أسئلة على الأقل عشان يبدأ يبان.',
      noteEn: 'This estimate builds from your daily answers. Answer at least 10 items for it to start showing.' };
    var p = o.pct, code;
    if (p < 40) code = 'A1';
    else if (p < 55) code = 'A2';
    else if (p < 70) code = 'B1';
    else if (p < 85) code = 'B2';
    else code = 'C1';
    var note = 'تقدير بقاعدة حسابية من إجاباتك (' + o.c + ' صح من ' + o.t + '). مش نموذج ذكاء اصطناعي.';
    var noteEn = 'Rule-based estimate from your answers (' + o.c + ' correct of ' + o.t + '). Not an AI model.';
    if (o.t < 20 && (code === 'B2' || code === 'C1')) {
      code = 'B1';
      note += ' لسه مبدئي: جاوب ٢٠ سؤال عشان يتثبت.';
      noteEn += ' Still provisional: 20 answered items locks it in.';
    }
    /* cap: the estimate cannot exceed the band of the next unit to clear */
    var U = window.UNITS || [];
    if (U.length) {
      var passed = 0;
      U.forEach(function (u) { if (state.units && state.units[u.n] && state.units[u.n].passed) passed = Math.max(passed, u.n); });
      var capU = U.filter(function (u) { return u.n === Math.min(U.length, passed + 1); })[0];
      var rank = function (b) {
        if (!b) return 1;
        if (b.indexOf('C1') === 0) return 5;
        if (b.indexOf('B2') === 0) return 4;
        if (b.indexOf('B1') === 0) return 3;
        if (b.indexOf('A2') === 0) return 2;
        return 1;
      };
      var order = ['A1', 'A2', 'B1', 'B2', 'C1'];
      var capRank = capU ? rank(capU.band) : 1;
      if (order.indexOf(code) > capRank - 1 && order.indexOf(code) > -1) {
        code = order[Math.max(0, capRank - 1)];
        note += ' السقف الحالي بيحدده الشيك بوينت اللي عدّيته.';
        noteEn += ' The current cap comes from the checkpoint you have cleared.';
      }
    }
    return { code: code, pct: p, note: note, noteEn: noteEn };
  }

  function skills() {
    var o = overall(), names = { listen: 'الاستماع', vocab: 'المفردات', read: 'القراءة', quiz: 'القواعد' },
      namesEn = { listen: 'Listening', vocab: 'Vocabulary', read: 'Reading', quiz: 'Grammar' },
      hints = { listen: 'أسئلة على اللي بتسمعه', vocab: 'معنى كلمات مجالك', read: 'أسئلة على نص قصير', quiz: 'الجملة الصح في موضعها' },
      hintsEn = { listen: 'Questions on what you hear', vocab: 'What your field words mean', read: 'Questions on a short text', quiz: 'The right sentence in place' }, arr = [];
    Object.keys(names).forEach(function (k) {
      var s = o.sec[k];
      arr.push({ key: k, name: names[k], nameEn: namesEn[k], hint: hints[k], hintEn: hintsEn[k],
        pct: s.t ? Math.round(s.c / s.t * 100) : null, c: s.c, t: s.t });
    });
    return arr;
  }
  function weakStrong() {
    var arr = skills().filter(function (x) { return x.pct !== null; });
    if (arr.length < 2) return { weak: null, strong: null };
    arr.sort(function (a, b) { return a.pct - b.pct; });
    /* a two-point gap is noise, not a priority: only call one skill weaker when
       the gap is wide enough to act on */
    if (arr[arr.length - 1].pct - arr[0].pct < 5) return { weak: null, strong: null };
    return { weak: arr[0], strong: arr[arr.length - 1] };
  }
  function daysDone() {
    var n = 0;
    DAYS.forEach(function (d) { if (dayState(d.d).completed) n++; });
    return n;
  }

  function reportText() {
    var lv = levelEstimate(), ws = weakStrong(), o = overall(), lines = [];
    lines.push('ENGLISH PROGRESS - Mohamed Nashat - ' + localDate());
    lines.push('Site: english daily drills (' + DAYS.length + ' days, path A1 to C1)');
    lines.push('Days completed: ' + daysDone() + '/' + DAYS.length + ' | current day: ' + todayDay() + ' | streak: ' + streakNow());
    if (state.placement) lines.push('Placement test: ' + state.placement.score + '/' + state.placement.of + ' -> ' + state.placement.level + ' (started at day ' + state.placement.day + ')');
    lines.push('Level estimate (rule-based from my scores, not a model): ' + lv.code + (o.pct === null ? '' : ' - ' + o.pct + '% overall'));
    lines.push('Skills: ' + skills().map(function (x) { return x.nameEn + ' ' + (x.pct === null ? '-' : x.pct + '%'); }).join(' | '));
    var last = [];
    DAYS.forEach(function (d) {
      var sc = scoreDay(d.d);
      if (sc.all.t) last.push('d' + d.d + ' ' + Math.round(sc.all.c / sc.all.t * 100) + '%');
    });
    lines.push('Scores by day: ' + (last.length ? last.slice(-10).join(' | ') : 'none yet'));
    if (ws.weak && ws.strong) lines.push('Weakest: ' + ws.weak.nameEn + ' (' + ws.weak.pct + '%) | Strongest: ' + ws.strong.nameEn + ' (' + ws.strong.pct + '%)');
    var sp = 0, li = 0;
    DAYS.forEach(function (d) { if (dayState(d.d).done.speak) sp++; if (dayState(d.d).done.listen) li++; });
    lines.push('Speaking tasks done: ' + sp + ' | listening tasks done: ' + li);
    lines.push('Please review this and re-plan my week.');
    return lines.join('\n');
  }

  /* spaced review: words from 3, 7 and 14 days back */
  function reviewItems(d) {
    var out = [], seen = {};
    [3, 7, 14].forEach(function (back) {
      var day = DAYS[d - 1 - back];
      if (!day || !day.vocab) return;
      day.vocab.slice(0, 2).forEach(function (v, i) {
        if (seen[v.en]) return; seen[v.en] = 1;
        var others = day.vocab.filter(function (x) { return x.en !== v.en; }).map(function (x) { return x.ar; });
        if (others.length < 2) return;
        var opts = [v.ar, others[(i + 1) % others.length], others[(i + 2) % others.length]];
        var rot = out.length % 3;
        opts = opts.slice(rot).concat(opts.slice(0, rot));
        var rq = { q: 'What does "' + v.en + '" mean?', o: opts, a: opts.indexOf(v.ar), from: day.d };
        out.push(shuffleQ(rq, 'rv' + d + ':' + out.length + ':' + v.en));
      });
    });
    return out.slice(0, 6);
  }
  function revState(d) {
    var st = dayState(d);
    st.rev = st.rev || { ans: {} };
    return st.rev;
  }
  function revScore(d) {
    var items = reviewItems(d), ans = revState(d).ans, c = 0, t = 0;
    items.forEach(function (q, i) { if (ans[i] !== undefined) { t++; if (ans[i] === q.a) c++; } });
    return { c: c, t: t, of: items.length };
  }

  window.EN = {
    LS: LS, DAYS: DAYS, state: state, save: save, localDate: localDate, dayState: dayState,
    sections: sections, scoreDay: scoreDay, answeredIn: answeredIn, vocabQs: vocabQs,
    todayDay: todayDay, streakNow: streakNow, overall: overall, levelEstimate: levelEstimate, shuffleQ: shuffleQ,
    skills: skills, weakStrong: weakStrong, daysDone: daysDone, reportText: reportText,
    reviewItems: reviewItems, revState: revState, revScore: revScore
  };
})();
/* UI helpers, home screen, placement flow. */
(function () {
  var EN = window.EN;
  var UI = window.UI = {};

  UI.TASKS = [
    { id: 'review', icon: '🔁', ar: 'مراجعة', en: 'Review', line: 'كلمات من أيام فاتت، بتكرار متباعد', lineEn: 'Words from earlier days, spaced out' },
    { id: 'listen', icon: '🎧', ar: 'الاستماع', en: 'Listening', line: 'تفهم كلام بسرعة طبيعية من غير ما تترجم في دماغك', lineEn: 'Understand speech at natural speed, without translating in your head' },
    { id: 'shadow', icon: '🗣️', ar: 'الترديد', en: 'Shadowing', line: 'تقلد اللحن والسرعة، فتتكلم أسرع وأوضح', lineEn: 'Copy the rhythm and speed, so you speak faster and clearer' },
    { id: 'chunks', icon: '🧩', ar: 'جمل جاهزة', en: 'Chunks', line: 'تتكلم بلوكات كاملة بدل ما تركّب كلمة كلمة', lineEn: 'Speak in whole blocks instead of building word by word' },
    { id: 'speak', icon: '🎙️', ar: 'سؤال الكلام', en: 'Speaking', line: 'تجاوب تحت وقت، تسمع نفسك، وتصحح', lineEn: 'Answer under a timer, hear yourself, then fix it' },
    { id: 'vocab', icon: '🔧', ar: 'مصطلحات مجالك', en: 'Vocabulary', line: 'كلمات السوفتوير والكهربا اللي بتتسأل في الانترفيو', lineEn: 'The software and electrical words interviewers ask' },
    { id: 'read', icon: '📖', ar: 'قراءة', en: 'Reading', line: 'تفهم نص تقني وتجاوب على أسئلته', lineEn: 'Read a technical text and answer on it' },
    { id: 'quiz', icon: '✅', ar: 'قواعد', en: 'Grammar', line: 'الجملة الصح تحت الضغط', lineEn: 'The right sentence, under pressure' },
    { id: 'write', icon: '✍️', ar: 'كتابة', en: 'Writing', line: 'تكتب ٥ جمل وتنسخهم لـ Instinct', lineEn: 'Write five sentences and send them to Instinct' }
  ];

  /* ---- language mode ---- */
  var LANG_KEY = 'en_ui_lang';
  UI.lang = (function () {
    try { var v = localStorage.getItem(LANG_KEY); if (v === 'ar' || v === 'en') return v; } catch (e) {}
    var lv = EN.state.placement ? EN.state.placement.level : null;
    return (lv && lv !== 'A1' && lv !== 'A2') ? 'en' : 'ar';
  })();
  UI.L = function (ar, en) { return UI.lang === 'en' ? en : ar; };
  UI.setLang = function (l) {
    UI.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    EN.state.lang = l; EN.save();
  };
  UI.PINTRO_EN = 'A real placement check: reading and listening sections that get harder as you answer correctly. About 22 minutes. Take your time; mistakes cost nothing.';
  UI.skillName = function (n) {
    var m = { 'الاستماع': 'Listening', 'المفردات': 'Vocabulary', 'القراءة': 'Reading', 'القواعد': 'Grammar' };
    return UI.lang === 'en' ? (m[n] || n) : n;
  };
  UI.INSTR = {
    listen: 'Listen once without the text. Answer the questions, then open the transcript and compare. Aim for three listens.',
    shadow: 'Listen, then say it out loud at the same speed and rhythm, immediately. Three times before you record yourself.',
    chunks: 'Learn these as whole blocks, by ear, not by translation.',
    speak: 'Speak until the timer ends. Listen to yourself once, type what you said in the box, then tap Ask Instinct so it gets corrected.',
    vocab: 'Hear the word, read the meaning, then test yourself below.',
    read: 'Read the text, then answer the questions.',
    quiz: 'Grammar and vocabulary from today. This is what feeds your grammar score.'
  };

  UI.esc = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  UI.sayBtn = function (text, label, rate, cls) {
    return '<button class="btn ' + (cls || 'small') + '" data-say="' + encodeURIComponent(text) + '" data-rate="' + (rate || 1) + '">' + label + '</button>';
  };

  /* ---- speech ---- */
  var synth = window.speechSynthesis, voice = null;
  function pick() {
    if (!synth) return;
    var vs = synth.getVoices() || [], prefs = ['en-GB', 'en-US', 'en-AU', 'en'];
    for (var p = 0; p < prefs.length && !voice; p++) {
      for (var i = 0; i < vs.length; i++) {
        if ((vs[i].lang || '').toLowerCase().indexOf(prefs[p].toLowerCase()) === 0) { voice = vs[i]; break; }
      }
    }
  }
  if (synth) { pick(); synth.onvoiceschanged = pick; }
  UI.speak = function (text, rate) {
    if (!synth) { alert('المتصفح ده مش بيدعم النطق الآلي. استخدم Safari أو Chrome.'); return; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = rate || 1;
    if (voice) u.voice = voice;
    synth.speak(u);
  };
  UI.stop = function () { if (synth) synth.cancel(); };

  /* ---- recorder ---- */
  var rec = null, chunks = [];
  UI.toggleRecord = function (btn, audio) {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      alert('التسجيل مش مدعوم في المتصفح ده. افتح الموقع من Safari أو Chrome.');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        audio.src = URL.createObjectURL(new Blob(chunks, { type: chunks[0] && chunks[0].type || 'audio/webm' }));
        audio.classList.add('show');
        btn.textContent = UI.L('🎙️ سجّل تاني','🎙️ Record again');
        stream.getTracks().forEach(function (t) { t.stop(); });
      };
      rec.start();
      btn.textContent = UI.L('⏹️ وقّف التسجيل','⏹️ Stop recording');
    }).catch(function () {
      alert('الموقع مش قادر يفتح الميكروفون. اسمح بالوصول للمايك من إعدادات المتصفح وجرّب تاني.');
    });
  };

  /* ---- timer ---- */
  var tid = null;
  UI.runTimer = function (sec, btn, out) {
    if (tid) { clearInterval(tid); tid = null; }
    var left = sec; out.textContent = left; out.classList.add('live'); btn.textContent = UI.L('⏹ وقّف','⏹ Stop');
    tid = setInterval(function () {
      left--; out.textContent = left > 0 ? left : 0;
      if (left <= 0) {
        clearInterval(tid); tid = null; out.classList.remove('live');
        btn.textContent = UI.L('▶ ابدأ الكلام','▶ Start speaking'); out.textContent = UI.L('⏰ خلص الوقت','⏰ Time is up');
        setTimeout(function () { out.textContent = sec; }, 2500);
      }
    }, 1000);
  };

  /* ---- quiz ---- */
  UI.quizHtml = function (sec, qs, d) {
    var h = '', ans = EN.dayState(d).ans;
    qs.forEach(function (q, i) {
      var chosen = ans[sec + i];
      h += '<div class="q">' + (i + 1) + '. ' + UI.esc(q.q) + '</div>';
      q.o.forEach(function (o, oi) {
        var cls = 'opt';
        if (chosen !== undefined) {
          if (oi === q.a) cls += ' right';
          else if (oi === chosen) cls += ' wrong';
        }
        h += '<button class="' + cls + '" data-sec="' + sec + '" data-i="' + i + '" data-o="' + oi + '" data-a="' + q.a + '"' + (chosen !== undefined ? ' disabled' : '') + '>' + UI.esc(o) + '</button>';
      });
      h += '<div class="fb">' + (chosen === undefined ? '' : (chosen === q.a ? UI.L('✅ صح','✅ Correct') : UI.L('❌ الإجابة الصح بالأخضر','❌ The correct answer is in green'))) + '</div>';
    });
    return h;
  };
  UI.scoreTag = function (sec, d) {
    var sc = EN.scoreDay(d)[sec], day = EN.DAYS[d - 1];
    var total = ((EN.sections(day)[sec] || []).length) || 0;
    if (!total) return '';
    return '<span class="tag score" id="tag-' + sec + '">' + sc.c + '/' + total + '</span>';
  };

  /* ---- header ---- */
  UI.header = function () {
    var lv = EN.levelEstimate(), st = EN.streakNow();
    document.getElementById('streakNum').textContent = st;
    document.getElementById('levelNum').textContent = lv.code;
    document.querySelector('.stat').className = 'stat' + (st > 0 ? ' hot' : '');
    var stat2 = document.querySelectorAll('.stat')[1];
    if (stat2) stat2.className = 'stat lvl';
    document.documentElement.lang = UI.lang === 'en' ? 'en' : 'ar';
    document.documentElement.dir = UI.lang === 'en' ? 'ltr' : 'rtl';
    document.getElementById('brandName').textContent = UI.L('إنجليزي', 'English');
    document.getElementById('streakLbl').textContent = UI.L('ستريك', 'streak');
    document.getElementById('levelLbl').textContent = UI.L('مستوى', 'level');
    var lb = document.getElementById('langBtn');
    if (lb) lb.textContent = UI.L('EN', 'عربي');
    var d = UI.viewDay();
    var uu = (window.UNITS || []).filter(function (u) { return u.days.indexOf(d) >= 0; })[0];
    var uTxt = uu ? UI.L('الوحدة ' + uu.n + ' · ', 'Unit ' + uu.n + ' · ') : '';
    document.getElementById('subline').textContent = uTxt + UI.L('اليوم ' + d, 'Day ' + d);
    var done = 0;
    UI.TASKS.forEach(function (t) { if (EN.dayState(d).done[t.id]) done++; });
    document.getElementById('dayProgress').style.width = Math.round(done / UI.TASKS.length * 100) + '%';
  };

  UI.viewDay = function () {
    var v = EN.state.viewDay || EN.todayDay();
    return Math.min(EN.DAYS.length, Math.max(1, v));
  };

  /* ---- home ---- */
  UI.homeHtml = function () {
    var d = UI.viewDay(), day = EN.DAYS[d - 1], today = EN.todayDay();
    var lv = EN.levelEstimate(), done = 0;
    UI.TASKS.forEach(function (t) { if (EN.dayState(d).done[t.id]) done++; });

    var h = '<div class="screen"><div class="home"><div class="home-main">';
    h += '<div class="hero"><h1 dir="rtl">' + UI.esc(day.theme) + '</h1>' +
      '<div class="themeEn">' + UI.esc(day.themeEn) + '</div>' +
      '<div class="chips"><span class="chip on">Level ' + UI.esc(day.lvl) + '</span>' +
      '<span class="chip">' + done + '/' + UI.TASKS.length + ' ' + UI.L('مهام','tasks') + '</span>' +
      '<span class="chip">' + UI.L('مستواك: ','Level: ') + UI.esc(lv.code) + '</span></div>' +
      (d < today ? '<div class="dayline">' + UI.L('دي مراجعة ليوم فات · مهمة النهاردة اليوم ','Reviewing an earlier day · today is day ') + today + '</div>' : '') +
      (function () {
        var nx = null;
        for (var k = 0; k < UI.TASKS.length; k++) { if (!EN.dayState(d).done[UI.TASKS[k].id]) { nx = UI.TASKS[k]; break; } }
        if (!nx) return '<div class="row" style="margin-top:12px"><span class="chip on">' + UI.L('خلصت كل مهام اليوم ✓','All tasks done today ✓') + '</span></div>';
        return '<div class="row" style="margin-top:12px"><button class="btn primary" data-open="' + nx.id + '">' +
          UI.L(done ? 'كمّل: ' : 'ابدأ: ', done ? 'Continue: ' : 'Start: ') + UI.L(nx.ar, nx.en) + ' ›</button></div>';
      })() +
      '<div class="segbar">' + UI.TASKS.map(function (t) {
        return '<i class="seg' + (EN.dayState(d).done[t.id] ? ' on' : '') + '"></i>';
      }).join('') + '</div>' +
      '</div>';

    /* day strip */
    h += '<div class="strip">';
    var from = Math.max(1, d - 4), to = Math.min(EN.DAYS.length, d + 9);
    for (var i = from; i <= to; i++) {
      var st = EN.dayState(i), cls = 'daychip';
      if (st.completed) cls += ' done';
      if (i === d) cls += ' now';
      if (i > today) cls += ' locked';
      h += '<button class="' + cls + '" data-day="' + i + '"' + (i > today ? ' disabled' : '') + '><b>' + i + '</b><small>' + (st.completed ? '✓' : (i === today ? UI.L('النهاردة','today') : EN.DAYS[i - 1].lvl)) + '</small></button>';
    }
    h += '</div>';

    /* task cards */
    h += '<div class="cards">';
    UI.TASKS.forEach(function (t, i) {
      var isDone = !!EN.dayState(d).done[t.id];
      var tag = '';
      if (t.id === 'listen' || t.id === 'vocab' || t.id === 'read' || t.id === 'quiz') tag = UI.scoreTag(t.id, d);
      if (t.id === 'review') { var rs = EN.revScore(d); if (rs.of) tag = '<span class="tag score">' + rs.c + '/' + rs.of + '</span>'; }
      if (t.id === 'write') { var wt = (EN.dayState(d).writing || '').trim(); if (wt) tag = '<span class="tag score">' + wt.split(/\s+/).length + ' ' + UI.L('كلمة','words') + '</span>'; }
      h += '<button class="card ' + (isDone ? 'done' : '') + '" style="--i:' + i + '" data-open="' + t.id + '">' +
        '<span class="ico">' + t.icon + '</span>' +
        '<span class="body"><span class="t">' + UI.L(t.ar, t.en) + '</span><span class="l">' + UI.L(t.line, t.lineEn) + '</span>' +
        '<span class="meta">' + tag + (isDone ? '<span class="tag" style="color:var(--mint);border-color:var(--mint-dim)">' + UI.L('تم','done') + '</span>' : '') + '</span></span>' +
        '<span class="state">' + (isDone ? '✓' : '›') + '</span></button>';
    });
    h += '</div>';

    h += '</div><aside class="home-side">' + UI.progressPanel() + '</aside></div></div>';
    return h;
  };

  UI.progressPanel = function () {
    var lv = EN.levelEstimate(), sk = EN.skills(), ws = EN.weakStrong();
    var rtl = UI.lang === 'en' ? 'ltr' : 'rtl';
    var daysN = EN.daysDone(), daysT = EN.DAYS.length;
    var dpct = daysT ? Math.round(daysN / daysT * 100) : 0;
    var st = EN.streakNow();
    var h = '<div class="panel levelpanel" style="--i:8">';
    h += '<div class="panelhead"><h2>' + UI.L('مستواك وتقدمك', 'Your level and progress') + '</h2><span class="sub">Level</span></div>';
    h += '<div class="lvlrow">' +
      '<div class="biglevel"><span class="lvlcode">' + lv.code + '</span><span class="note">' + (lv.pct === null ? UI.L('لسه بيتبني', 'still building') : lv.pct + UI.L('% إجمالي', '% overall')) + '</span></div>' +
      '<div class="courseprog">' +
        '<div class="cbar"><i style="width:' + dpct + '%"></i></div>' +
        '<div class="cmix"><span><b>' + daysN + '</b> / ' + daysT + ' ' + UI.L('يوم', 'days') + '</span>' +
        '<span><b>' + st + '</b> ' + UI.L('ستريك', 'streak') + '</span></div>' +
      '</div>' +
    '</div>';
    h += '<p class="note small" dir="' + rtl + '">' + UI.esc(UI.L(lv.note, lv.noteEn || lv.note)) + '</p>';
    sk.forEach(function (s) { h += UI.skillRowHtml(s); });
    if (ws.weak && ws.strong) {
      h += '<p class="note small">' + UI.L('أقوى حاجة: ', 'Strongest: ') + UI.skillName(ws.strong.name) + ' (' + ws.strong.pct + '%). ' +
        UI.L('أضعف حاجة: ', 'Weakest: ') + UI.skillName(ws.weak.name) + ' (' + ws.weak.pct + '%)' + UI.L(' — دي أولوية الأسبوع الجاي.', ' - your priority for next week.') + '</p>';
    } else if (lv.pct !== null) {
      h += '<p class="note small">' + UI.L('المهارات الأربعة قريبة من بعض (' + lv.pct + '%) — مفيش نقطة ضعف واضحة لسه.', 'All four skills sit within a few points of each other (' + lv.pct + '%) - no clear weak spot yet.') + '</p>';
    }
    h += '<div class="report">' +
      '<div class="reporthead"><span class="reporticon">📄</span>' +
      '<div><div class="rt">' + UI.L('تقرير تقدمي', 'My progress report') + '</div>' +
      '<div class="rs">' + UI.L('جاهز تبعته لـ Instinct', 'Ready to send to Instinct') + '</div></div>' +
      '<button class="btn small ghost" data-rep="1">' + UI.L('شوف التقرير', 'Show report') + '</button></div>' +
      '<div class="reportbody" id="reportBody"><textarea id="reportBox" readonly rows="8"></textarea></div>' +
      '<div class="row"><button class="btn small primary" id="copyReport">' + UI.L('📋 انسخ', '📋 Copy') + '</button>' +
      '<button class="btn small ghost" id="openTg">' + UI.L('افتح تيليجرام', 'Open Telegram') + '</button></div>' +
      '<div class="note small tiny2">' + UI.L('مفيش ذكاء اصطناعي جوه الصفحة — النص بيتنسخ وتبعته بنفسك.', 'No AI inside this page - the text is copied and you send it yourself.') + '</div>';
    h += '</div>';
    h += '</div>';
    return h;
  };

  /* one skill bar: name + what it measures, colour by strength, % at the end */
  UI.skillRowHtml = function (s) {
    var pct = (s.pct === null || s.pct === undefined) ? null : s.pct;
    var col = pct === null ? 'var(--line2)' : (pct < 40 ? 'var(--red)' : (pct < 70 ? 'var(--amber)' : 'var(--mint)'));
    return '<div class="skillrow">' +
      '<span class="sname"><b>' + UI.skillName(s.name) + '</b><i class="hint">' + UI.esc(UI.L(s.hint || '', s.hintEn || s.hint || '')) + '</i></span>' +
      '<span class="bar"><i data-w="' + (pct === null ? 0 : pct) + '" style="background:' + col + '"></i></span>' +
      '<span class="pct">' + (pct === null ? '—' : pct + '%') + '</span></div>';
  };

  UI.wireProgress = function () {
    /* bars fill on every screen that shows them, not only where the report sits */
    var bars = document.querySelectorAll('.bar i[data-w]');
    setTimeout(function () {
      for (var i = 0; i < bars.length; i++) bars[i].style.width = bars[i].getAttribute('data-w') + '%';
    }, 120);
    var box = document.getElementById('reportBox');
    if (!box) return;
    box.value = EN.reportText();
    var cb = document.getElementById('copyReport');
    if (cb) cb.addEventListener('click', function () {
      box.select(); try { box.setSelectionRange(0, box.value.length); } catch (e) {}
      var done = function () { cb.textContent = UI.L('✅ اتنسخ','✅ Copied'); setTimeout(function () { cb.textContent = UI.L('📋 انسخ التقرير','📋 Copy report'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.value).then(done, function () { document.execCommand('copy'); done(); });
      else { document.execCommand('copy'); done(); }
    });
    var tg = document.getElementById('openTg');
    if (tg) tg.addEventListener('click', function () { window.location.href = 'tg://'; });
    var rp = document.querySelector('[data-rep]');
    if (rp) rp.addEventListener('click', function () {
      var body = document.getElementById('reportBody');
      if (!body) return;
      var open = body.classList.toggle('open');
      rp.textContent = open ? UI.L('اخفي التقرير', 'Hide report') : UI.L('شوف التقرير', 'Show report');
    });
  };

  /* ---- onboarding: what this site is, before the placement test ---- */
  UI.introHtml = function () {
    var rows = [
      ['الموقع ده إيه؟', 'تمرين إنجليزي يومي لمهندس شغال: استماع، ترديد، جمل جاهزة، كلام بمؤقت، مصطلحات مجالك، قراءة، قواعد، مراجعة، وكتابة. مش كورس كامل — ده تدريب قصير كل يوم.'],
      ['اليوم = ٩ مهام', 'كل يوم فيه ٩ مهام صغيرة، كل واحدة ٣–٥ دقايق. مش لازم تحلها كلها صح؛ المهم تسمع وتتكلم كل يوم.'],
      ['الوحدة = ٤ أيام + شيك بوينت', 'كل ٤ أيام بيكمّلوا وحدة، وفي آخرها شيك بوينت ١٠ أسئلة من الأربعة أيام. لو عدّيت ٨ صح، بتفتح الوحدة اللي بعدها.'],
      ['اختبار المستوى', 'قسمين: قراءة واستماع، والأسئلة بتصعب كل ما تجاوب صح. حوالي ٢٢ دقيقة، وبيحدد تبدأ من أنهي يوم. مفيش عقاب على الغلط.'],
      ['بعد الاختبار', 'هتشوف مستواك، وبتقدر تعمل إيه ولسه محتاج إيه، وهتبدأ من اليوم المناسب ليك. وبعد كده الموقع بيقيس تقدمك من إجاباتك اليومية لوحده.']
    ];
    var h = '<div class="screen"><div class="panel" style="--i:0">' +
      '<div class="panelhead"><div><h2>' + UI.L('قبل ما نبدأ', 'Before you start') + '</h2><div class="sub">How this works</div></div></div>' +
      '<div class="intro">';
    rows.forEach(function (row) {
      h += '<div class="introRow"><div class="it">' + UI.esc(row[0]) + '</div><div class="il">' + UI.esc(row[1]) + '</div></div>';
    });
    h += '</div>' +
      '<button class="btn primary wide" data-intro="1">' + UI.L('يلا نبدأ ›', 'Start ›') + '</button>' +
      '<div class="note small tiny2" dir="rtl">الصوت بيشتغل بصوت المتصفح. لو الميكروفون اتقفل، اسمح بالوصول من إعدادات المتصفح. ومفيش ذكاء اصطناعي جوه الصفحة — بتنسخ تقريرك وتبعته لـ Instinct بنفسك.</div>' +
      '</div></div>';
    return h;
  };

  /* ---- placement ---- */
  var P = window.PLACEMENT;
  UI.place = { i: 0, answers: {}, items: [] };
  UI.buildPlacement = function () {
    var items = [];
    P.sections.forEach(function (s) {
      s.items.forEach(function (it, idx) {
        items.push({ sec: s.id, secName: s.name, secNameEn: s.nameEn || s.name, secIcon: s.icon, passage: s.passage || null, q: it.q, o: it.o, a: it.a, say: it.say || null });
      });
    });
    UI.place.items = items;
    UI.place.i = 0;
    UI.place.answers = {};
  };

  UI.placeHtml = function () {
    if (!UI.place.items.length) UI.buildPlacement();
    var it = UI.place.items[UI.place.i], total = UI.place.items.length;
    var h = '<div class="screen">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><div><h2>' + UI.L('تحديد المستوى','Placement test') + '</h2>' +
      '<div class="sub">Placement assessment</div></div><span class="tag" dir="ltr">' + (UI.place.i + 1) + ' / ' + total + '</span></div>' +
      (UI.place.i === 0 ? '<div class="note small">' + UI.esc(UI.L(P.intro, UI.PINTRO_EN)) + '</div>' : '') +
      '<div class="pbar"><i id="pbarFill"></i></div>';
    h += '<div class="pq" data-pq="1">' +
      '<div class="sec">' + it.secIcon + ' ' + UI.L(it.secName, it.secNameEn) + '</div>';
    if (it.passage) h += '<div class="readText passage" style="margin:8px 0">' + UI.esc(it.passage) + '</div>';
    if (it.say) h += '<div class="row" style="margin:8px 0">' + UI.sayBtn(it.say, UI.L('▶ اسمع','▶ Listen'), 1, 'blue') + '<span class="note small">' + UI.L('اسمع مرة واحدة (تقدر تسمع تاني مرة بس)','Listen once (you can replay it once)') + '</span></div>';
    h += '<div class="qt">' + UI.esc(it.q) + '</div>';
    it.o.forEach(function (o, oi) {
      h += '<button class="opt" data-pa="' + oi + '">' + UI.esc(o) + '</button>';
    });
    h += '</div></div></div>';
    return h;
  };

  UI.placeAnswer = function (oi) {
    var it = UI.place.items[UI.place.i];
    UI.place.answers[UI.place.i] = { given: oi, a: it.a, sec: it.sec };
    var opts = document.querySelectorAll('[data-pa]');
    for (var i = 0; i < opts.length; i++) {
      opts[i].disabled = true;
      if (parseInt(opts[i].getAttribute('data-pa'), 10) === it.a) opts[i].classList.add('right');
      else if (parseInt(opts[i].getAttribute('data-pa'), 10) === oi) opts[i].classList.add('wrong');
    }
    setTimeout(function () {
      UI.place.i++;
      if (UI.place.i >= UI.place.items.length) UI.go('result');
      else UI.render();
    }, 420);
  };

  UI.resultHtml = function () {
    var total = UI.place.items.length, correct = 0, per = {};
    P.sections.forEach(function (s) { per[s.id] = { c: 0, t: 0, name: s.name, nameEn: s.nameEn || s.name }; });
    Object.keys(UI.place.answers).forEach(function (k) {
      var a = UI.place.answers[k];
      per[a.sec].t++;
      if (a.given === a.a) { correct++; per[a.sec].c++; }
    });
    var band = P.bandFor ? P.bandFor(correct) : P.bands[0];
    var pct = total ? Math.round(correct / total * 100) : 0;

    EN.state.placed = true;
    EN.state.cur = band.day;
    EN.state.startDate = EN.localDate();
    EN.state.viewDay = band.day;
    EN.state.placement = { score: correct, of: total, level: band.level, day: band.day, v: 2 };
    /* route the unit ladder to the band we placed into: the earlier units count as
       cleared, so the first unit he sees is the one his level belongs to */
    var startUnit = 1;
    (window.UNITS || []).forEach(function (u) { if (u.days.indexOf(band.day) >= 0) startUnit = u.n; });
    EN.state.viewUnit = startUnit;
    EN.state.unit = startUnit;
    EN.state.units = EN.state.units || {};
    for (var ui = 1; ui < startUnit; ui++) {
      var us = EN.state.units[ui] = EN.state.units[ui] || { attempts: 0, best: 0, passed: false, ans: {} };
      us.ans = us.ans || {};
      if (!us.passed) { us.passed = true; us.byPlacement = true; }
    }
    EN.save();

    var day = EN.DAYS[band.day - 1];
    var unit = (window.UNITS || []).filter(function (u) { return u.days.indexOf(band.day) >= 0; })[0] || null;
    var rtl = UI.lang === 'en' ? '' : ' dir="rtl"';

    var h = '<div class="screen result">';
    h += '<div class="panel" style="--i:0"><div class="panelhead"><h2>' + UI.L('نتيجتك', 'Your result') + '</h2><span class="sub">Assessment result</span></div>' +
      '<div class="lvlbig">' + band.level + '</div>' +
      '<div class="lvltitle"' + rtl + '>' + UI.esc(UI.L(band.title, band.titleEn || band.title)) + '</div>' +
      '<div class="chips"><span class="chip on">' + UI.L(correct + ' من ' + total + ' صح', correct + ' of ' + total + ' correct') + '</span>' +
      '<span class="chip">' + pct + '%</span></div>' +
      '<p class="note"' + rtl + '>' + UI.esc(UI.L(band.msg, band.msgEn || band.msg)) + '</p></div>';

    /* what the level means, in plain words */
    h += '<div class="panel" style="--i:1"><div class="panelhead"><h2>' + UI.L('مستواك ده معناه إيه', 'What this level means') + '</h2><span class="sub">In plain words</span></div>';
    if (band.canAr) {
      h += '<div class="lvlcan"><div class="ct">' + UI.L('بتقدر تعمل ده', 'You can do this') + '</div><div class="cl"' + rtl + '>' + UI.esc(band.canAr) + '</div></div>' +
        '<div class="lvlcan no"><div class="ct">' + UI.L('لسه محتاج تشتغل على', 'Still to work on') + '</div><div class="cl"' + rtl + '>' + UI.esc(band.cannotAr) + '</div></div>';
    }
    h += '<p class="note small"' + rtl + '>' + UI.L('ده تقييم من ٢٤ سؤال بس. بعد أول أسبوع، مستوى الموقع بيتبني من نتايجك اليومية لوحده.', 'This is a 24-item estimate only. After the first week the level comes from your daily scores.') + '</p></div>';

    /* where you start, said as unit + day, with that unit's goal */
    h += '<div class="panel" style="--i:2"><div class="panelhead"><h2>' + UI.L('هتبدأ فين', 'Where you start') + '</h2><span class="sub">Start here</span></div>';
    if (unit) {
      h += '<div class="chips"><span class="chip on">' + UI.L('الوحدة ' + unit.n + ' من 10', 'Unit ' + unit.n + ' of 10') + '</span>' +
        '<span class="chip">' + unit.band + '</span>' +
        '<span class="chip">' + UI.L('يوم ' + band.day, 'Day ' + band.day) + '</span></div>' +
        '<div class="cando"' + rtl + '>' + UI.esc(UI.L(unit.canDoAr, unit.canDoEn)) + '</div>' +
        '<p class="note small">' + UI.L('أول يوم عندك: ', 'Your first day: ') + UI.esc(UI.lang === 'en' ? day.themeEn : day.theme + ' — ' + day.themeEn) + '</p>';
    }
    h += '<div class="row" style="margin-top:10px"><button class="btn primary wide" data-start="1">' +
      UI.L('ابدأ من هنا ›', 'Start here ›') + '</button></div></div>';

    /* per-skill bars */
    h += '<div class="panel" style="--i:3"><div class="panelhead"><h2>' + UI.L('تفصيل المهارات', 'Skills breakdown') + '</h2><span class="sub">Per skill</span></div>';
    Object.keys(per).forEach(function (k) {
      var p = per[k], pctS = p.t ? Math.round(p.c / p.t * 100) : 0;
      var hint = { grammar: ['الجملة الصح في موضعها', 'The right sentence in place'],
        vocab: ['معنى كلمات مجالك', 'What your field words mean'],
        reading: ['أسئلة على نص قصير', 'Questions on a short text'],
        listening: ['أسئلة على اللي بتسمعه', 'Questions on what you hear'] }[k] || ['', ''];
      h += UI.skillRowHtml({ name: p.name, hint: hint[0], hintEn: hint[1], pct: pctS });
    });
    h += '</div>';
    h += '</div>';
    return h;
  };

})();
/* Task screens, events, boot. */
(function () {
  var EN = window.EN, UI = window.UI;
  var DAYS = EN.DAYS;

  function taskMeta(id) { return UI.TASKS.filter(function (t) { return t.id === id; })[0]; }

  function scoreLine(sec, d) {
    var sc = EN.scoreDay(d)[sec];
    var total = ((EN.sections(EN.DAYS[d - 1])[sec] || []).length) || 0;
    if (!total) return '';
    return '<span class="score" id="score-' + sec + '">' + sc.c + '/' + total + UI.L(' صح',' correct') + '</span>';
  }

  var PAIRS = [['ship', 'sheep'], ['bad', 'bed'], ['think', 'sink'], ['three', 'tree'], ['live', 'leave'], ['full', 'fool'], ['work', 'walk'], ['hat', 'hot'], ['thin', 'thing'], ['west', 'vest'], ['cat', 'cut'], ['pull', 'pool']];
  function pronHtml(d) {
    var h = '', start = (d * 3) % PAIRS.length;
    for (var i = 0; i < 4; i++) {
      var p = PAIRS[(start + i) % PAIRS.length];
      h += '<div class="row" style="margin:8px 0;justify-content:space-between">' +
        '<span class="en" style="font-weight:700">' + p[0] + ' / ' + p[1] + '</span>' +
        '<span class="row">' + UI.sayBtn(p[0] + ', ' + p[1], '▶ ' + UI.L('اسمع','Listen'), 1) +
        UI.sayBtn(p[0] + ', ' + p[0] + ', ' + p[1], '🐢 ' + UI.L('بطيء','Slow'), 0.6) + '</span></div>';
    }
    return h;
  }

  var TG_BOT = 'https://t.me/instinct_telegram_bot';
  function reqData(kind) {
    var d = UI.viewDay(), day = DAYS[d - 1];
    var un = (window.UNITS || []).filter(function (u) { return u.days.indexOf(day.d) >= 0; })[0];
    var isWrite = kind === 'write';
    var text = (isWrite ? EN.dayState(d).writing : EN.dayState(d).speakText) || '';
    return {
      date: EN.localDate(),
      unit: un ? un.n : '-', band: un ? un.band : '',
      canDoAr: un ? un.canDoAr : '', canDoEn: un ? un.canDoEn : '',
      day: day.d,
      type: isWrite ? UI.L('كتابة', 'Writing') : UI.L('كلام', 'Speaking'),
      prompt: isWrite ? day.themeEn : day.speak.en,
      doLine: isWrite
        ? UI.L('اكتب ٥ جمل عن موضوع اليوم باستخدام ٣ جمل جاهزة. الوقت المتوقع: ٥ دقايق.', 'Write five sentences on the day topic using three of the chunks. About 5 minutes.')
        : UI.L('اتكلم ' + day.speak.sec + ' ثانية بدون توقف، وبعدين اكتب اللي قلته. الوقت المتوقع: دقيقتين.', 'Speak for ' + day.speak.sec + ' seconds without stopping, then type what you said. About 2 minutes.'),
      text: text
    };
  }
  function bodyText(kind) {
    var r = reqData(kind), t = r.text.trim();
    if (t.length > 600) t = t.slice(0, 600) + ' [...]';
    if (!t) t = '(empty)';
    return 'Date: ' + r.date + '\n' +
      'Unit ' + r.unit + ' (' + r.band + ') - ' + r.canDoEn + '\n' +
      'Day ' + r.day + ' · ' + r.type + '\n' +
      'Prompt: ' + r.prompt + '\n' +
      'Task: ' + r.doLine + '\n\n' +
      (kind === 'write' ? 'My writing:' : 'What I said:') + '\n' + t + '\n\n' +
      'Please correct my English and tell me what to fix.';
  }
  function tgHref(kind) { return TG_BOT + '?text=' + encodeURIComponent(bodyText(kind)); }
  UI.bodyText = bodyText; UI.tgHref = tgHref;
  function reqCard(kind) {
    var r = reqData(kind), t = r.text.trim();
    var shown = t ? UI.esc(t.length > 220 ? t.slice(0, 220) + '…' : t) : UI.L('لسه فاضي', 'empty');
    return '<div class="reqcard"><div class="reqhead">' + UI.L('الرسالة اللي هتتبعت', 'The message that will be sent') + '</div>' +
      '<div class="reqrow"><span>' + UI.L('التاريخ', 'Date') + '</span><b>' + r.date + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('الوحدة', 'Unit') + '</span><b dir="ltr" style="text-align:left">' + r.unit + ' · ' + r.band + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('الهدف', 'Can-do') + '</span><b dir="rtl">' + UI.esc(r.canDoAr) + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('اليوم', 'Day') + '</span><b>' + r.day + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('نوع المهمة', 'Task') + '</span><b>' + r.type + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('السؤال', 'Prompt') + '</span><b dir="ltr" style="text-align:left">' + UI.esc(r.prompt) + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('المطلوب', 'Do this') + '</span><b>' + UI.esc(r.doLine) + '</b></div>' +
      '<div class="reqrow"><span>' + UI.L('نصّك', 'Your text') + '</span><b dir="ltr" style="text-align:left">' + shown + '</b></div>' +
      '</div>';
  }
  UI.reqCard = reqCard;

  function taskBody(id, day) {
    var d = day.d, h = '';
    if (id === 'review') {
      var items = EN.reviewItems(d), rs = EN.revScore(d), rev = EN.revState(d);
      h += '<div class="panel" style="--i:1"><div class="note">' + UI.L('مراجعة متباعدة: كلمات رجعتلك من أيام ٣ و٧ و١٤ يوم. دي اللي بتثبّت الكلام في الذاكرة.', 'Spaced review: words coming back from 3, 7 and 14 days ago. This is what makes them stick.') + '</div>';
      if (!items.length) {
        h += '<p class="note">' + UI.L('لسه مفيش كلمات قديمة كفاية. كمّل يومين وهتلاقي مراجعة هنا.', 'Not enough past words yet. Two more days and this fills up.') + '</p>';
      } else {
        h += '<div class="qline">' + UI.L('النتيجة','Score') + ' <span class="score" id="score-review">' + rs.c + '/' + rs.of + UI.L(' صح',' correct') + '</span></div>';
        items.forEach(function (q, i) {
          var chosen = rev.ans[i];
          h += '<div class="q">' + (i + 1) + '. ' + UI.esc(q.q) + ' <span class="tag">' + UI.L('يوم','day') + ' ' + q.from + '</span></div>';
          q.o.forEach(function (o, oi) {
            var cls = 'opt';
            if (chosen !== undefined) { if (oi === q.a) cls += ' right'; else if (oi === chosen) cls += ' wrong'; }
            h += '<button class="' + cls + '" data-rev="' + i + '" data-o="' + oi + '" data-a="' + q.a + '"' + (chosen !== undefined ? ' disabled' : '') + '>' + UI.esc(o) + '</button>';
          });
          h += '<div class="fb">' + (chosen === undefined ? '' : (chosen === q.a ? UI.L('✅ صح','✅ Correct') : UI.L('❌ الإجابة الصح بالأخضر','❌ The correct answer is in green'))) + '</div>';
        });
      }
      h += '</div>';
    }
    if (id === 'write') {
      var saved = EN.dayState(d).writing || '';
      var chunks = (day.chunks || []).slice(0, 3).map(function (c) { return c.en; });
      h += '<div class="panel" style="--i:1">' +
        '<div class="note">' + UI.L('اكتب ٥ جمل عن النهاردة: استخدم ٣ جمل من الجمل الجاهزة، وموضوع اليوم. الكتابة هي اللي بتكشف اللي انت فاكره إنك عارفه.', 'Write five sentences about today: use three of the chunks and the day topic. Writing exposes what you only think you know.') + '</div>' +
        '<div class="chips">' + chunks.map(function (c) { return '<span class="chip">' + UI.esc(c) + '</span>'; }).join('') + '</div>' +
        '<textarea id="writeBox" class="writebox" rows="6" placeholder="' + UI.L('اكتب هنا بالإنجليزي...','Write here in English...') + '">' + UI.esc(saved) + '</textarea>' +
        '<div class="row" style="margin-top:8px;justify-content:space-between"><span class="note small" id="writeCount">' + (saved.trim() ? saved.trim().split(/\s+/).length : 0) + ' ' + UI.L('كلمة','words') + '</span>' +
        '<span class="row"><button class="btn small ghost" data-copywrite="1">' + UI.L('📋 انسخ','📋 Copy') + '</button>' +
        '<button class="btn small" data-done="write">' + UI.L('علّم كمنجز','Mark done') + '</button></span></div>' +
        reqCard('write') +
        '<button class="btn primary wide" data-tg="write" style="margin-top:10px">' + UI.L('✉️ اسأل الـ AI','✉️ Ask the AI') + '</button>' +
        '<div class="note small">' + UI.L('بيفتح تلجرام والرسالة جاهزة — انت بس بتدوس إرسال. ولو التطبيق مسح النص، استخدم «انسخ».', 'Opens Telegram with the message ready - you still tap send. If the client drops the prefill, use Copy.') + '</div>' +
        '</div>';
    }
    if (id === 'listen') {
      h += '<div class="panel" style="--i:1"><div class="note">' + UI.esc(UI.L(day.listen.note || '', UI.INSTR.listen)) + '</div>' +
        '<div class="row" style="margin-top:10px">' + UI.sayBtn(day.listen.text, UI.L('▶ استمع','▶ Listen'), 1, 'primary') +
        UI.sayBtn(day.listen.text, UI.L('🐢 بطيء','🐢 Slow'), 0.72) + UI.sayBtn(day.listen.text, UI.L('⚡ سريع','⚡ Fast'), 1.28) +
        '<button class="btn small ghost" data-stop="1">' + UI.L('⏸ وقف','⏸ Stop') + '</button></div>' +
        '<div class="row" style="margin-top:8px"><button class="btn small ghost" data-toggle="listenText">' + UI.L('👁 شوف النص','👁 Transcript') + '</button></div>' +
        '<div class="listenText" id="listenText"><strong>' + UI.esc(day.listen.title) + '</strong><br>' + UI.esc(day.listen.text) + '</div>' +
        '<div class="note small" style="margin-top:10px">' + UI.L('اسمع الأول من غير نص. جاوب، وبعدين افتح النص وقارن. الهدف ٣ مرات سماع.','Listen first without the text. Answer, then open the transcript and compare. Three listens is the target.') + '</div>' +
        '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-explain="read">' + UI.L('📘 نقاط الاستماع', '📘 Listening notes') + '</button></div></div>';
      h += '<div class="panel" style="--i:2"><div class="qline">' + UI.L('أسئلة الاستماع','Listening questions') + ' ' + scoreLine('listen', d) + '</div>' +
        '<div class="quiz" data-sec="listen">' + UI.quizHtml('listen', day.listen.qs || [], d) + '</div></div>';
    }
    if (id === 'shadow') {
      h += '<div class="panel" style="--i:1"><div class="note">' + UI.L('اسمع الجملة، وبعدين قولها بصوت عالي بنفس السرعة واللحن فورًا. ٣ مرات قبل ما تسجل نفسك.', UI.INSTR.shadow) + '</div>';
      (day.shadow || []).forEach(function (s, i) {
        h += '<div class="shadow-item"><div class="s">' + (i + 1) + '. ' + UI.esc(s) + '</div>' +
          '<div class="row">' + UI.sayBtn(s, UI.L('▶ اسمع','▶ Listen'), 1) + UI.sayBtn(s, UI.L('🐢 بطيء','🐢 Slow'), 0.7) +
          '<button class="btn small" data-rec="1">' + UI.L('🎙️ سجّل','🎙️ Record') + '</button></div><audio controls preload="none"></audio></div>';
      });
      h += '<div class="shadow-item"><div class="note">' + UI.L('أصوات: اسمع الفرق بين الكلمتين، وقولهم ورا بعض. ده اللي بيخلي نطقك مفهوم مش غريب.', 'Sounds: hear the difference between the two words, then say them back to back. This is what makes your pronunciation clear.') + '</div>' + pronHtml(day.d) + '</div>';
      h += '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-explain="read">' + UI.L('📘 نقاط النطق بالتفصيل', '📘 The pronunciation notes') + '</button></div>';
      h += '</div>';
    }
    if (id === 'chunks') {
      h += '<div class="panel" style="--i:1"><div class="note">' + UI.L('جمل جاهزة تتكلم بيها كوحدة واحدة بدل ما تركّب كلمة كلمة. احفظها بالسمع مش بالترجمة.', UI.INSTR.chunks) + '</div>';
      (day.chunks || []).forEach(function (c) {
        h += '<div class="chunk"><div class="en-line"><span class="say">' + UI.esc(c.en) + '</span>' + UI.sayBtn(c.en, '▶', 1, 'small ghost') + '</div>' +
          '<div class="ar" dir="rtl">' + UI.esc(c.ar) + '</div><div class="ex">' + UI.esc(c.ex) + '</div></div>';
      });
      h += '</div>';
    }
    if (id === 'speak') {
      var sec = day.speak.sec || 60;
      h += '<div class="panel" style="--i:1"><div class="q-en">' + UI.esc(day.speak.en) + '</div>' +
        '<div class="q-ar" dir="rtl">' + UI.esc(day.speak.ar) + '</div>' +
        '<div class="timerBox"><div class="timerNum" id="timerNum">' + sec + '</div>' +
        '<div class="row center"><button class="btn primary" data-timer="' + sec + '">' + UI.L('▶ ابدأ الكلام','▶ Start speaking') + '</button>' +
        '<button class="btn small" data-rec="1">' + UI.L('🎙️ سجّل نفسك','🎙️ Record yourself') + '</button></div><audio controls preload="none"></audio></div>' +
        '<div class="note small">' + UI.L('اتكلم لحد ما المؤقت يخلص. اسمع نفسك مرة، واكتب اللي قلته تحت، وبعدين دوس «اسأل Instinct» عشان يتصحح.', UI.INSTR.speak) + '</div>' +
        '<textarea id="speakBox" class="writebox" rows="3" placeholder="' + UI.L('اكتب هنا اللي قلته (اختياري) عشان يتبعت لـ Instinct مع السؤال','Optional: type what you said so it can be sent to Instinct with the question') + '">' + UI.esc(EN.dayState(d).speakText || '') + '</textarea>' +
        '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-copy="speak">' + UI.L('📋 انسخ','📋 Copy') + '</button>' +
        '<button class="btn small ghost" data-sent="1">' + UI.L('📤 بعتّه','📤 Sent it') + '</button></div>' +
        reqCard('speak') +
        '<button class="btn primary wide" data-tg="speak" style="margin-top:10px">' + UI.L('✉️ اسأل الـ AI','✉️ Ask the AI') + '</button>' +
        '<div class="note small">' + UI.L('بيفتح تلجرام والرسالة جاهزة — انت بس بتدوس إرسال. ولو التطبيق مسح النص، استخدم «انسخ».', 'Opens Telegram with the message ready - you still tap send. If the client drops the prefill, use Copy.') + '</div></div>';
    }
    if (id === 'vocab') {
      h += '<div class="panel" style="--i:1"><div class="note">' + UI.L('مصطلحات مجالك. اسمع الكلمة، اقرا معناها، وبعدين اختبر نفسك تحتها.', UI.INSTR.vocab) + '</div>';
      (day.vocab || []).forEach(function (v) {
        h += '<div class="vocab"><div class="row" style="justify-content:space-between"><span class="w">' + UI.esc(v.en) + '</span>' + UI.sayBtn(v.en, '▶', 0.95, 'small ghost') + '</div>' +
          '<div class="ar" dir="rtl">' + UI.esc(v.ar) + '</div><div class="ex">' + UI.esc(v.ex) + '</div></div>';
      });
      h += '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-explain="read">' + UI.L('📘 كل كلمة: امتى تستخدمها والغلط الشائع', '📘 Every word: when to use it, and the common slip') + '</button></div>';
      h += '</div>';
      h += '<div class="panel" style="--i:2"><div class="qline">' + UI.L('اختبار المفردات','Vocabulary check') + ' ' + scoreLine('vocab', d) + '</div>' +
        '<div class="quiz" data-sec="vocab">' + UI.quizHtml('vocab', EN.vocabQs(day), d) + '</div></div>';
    }
    if (id === 'read') {
      h += '<div class="panel" style="--i:1"><div class="readText"><strong>' + UI.esc(day.read.title) + '</strong><br>' + UI.esc(day.read.text) + '</div>' +
        '<div class="row" style="margin-top:10px">' + UI.sayBtn(day.read.text, UI.L('▶ اسمع النص','▶ Listen to the text'), 1) + '</div></div>';
      h += '<div class="panel" style="--i:2"><div class="qline">' + UI.L('أسئلة القراءة','Reading questions') + ' ' + scoreLine('read', d) + '</div>' +
        '<div class="quiz" data-sec="read">' + UI.quizHtml('read', day.read.qs || [], d) + '</div></div>';
    }
    if (id === 'quiz') {
      var xg = (UI.explainFor ? UI.explainFor(d) : null);
      if (xg && xg.gram) {
        h += '<div class="panel xrule" style="--i:1"><div class="panelhead"><h2>' + UI.L('القاعدة قبل الاختبار', 'The rule first') + '</h2><span class="sub">Rule</span></div>' +
          (xg.gram.title ? '<div class="xtitle" dir="rtl">' + UI.xfmt(xg.gram.title) + '</div>' : '') +
          (xg.gram.intro ? '<p class="xpara" dir="rtl">' + UI.xfmt(xg.gram.intro) + '</p>' : '') +
          ((xg.gram.rules || []).length ? '<ul class="xlist" dir="rtl">' + xg.gram.rules.slice(0, 4).map(function (r) { return '<li>' + UI.xfmt(r) + '</li>'; }).join('') + '</ul>' : '') +
          '<button class="btn small ghost" data-explain="read">' + UI.L('📘 الشرح كامل', '📘 Full explanation') + '</button></div>';
      }
      h += '<div class="panel" style="--i:2"><div class="note">' + UI.L('قواعد ومصطلحات من النهاردة. الاختبار ده هو اللي بيحسب جزء القواعد في مستواك.', UI.INSTR.quiz) + '</div>' +
        '<div class="qline">' + UI.L('النتيجة','Score') + ' ' + scoreLine('quiz', d) + '</div>' +
        '<div class="quiz" data-sec="quiz">' + UI.quizHtml('quiz', day.quiz || [], d) + '</div></div>';
    }
    return h;
  }

  function taskHtml(id) {
    var d = UI.viewDay(), day = DAYS[d - 1], t = taskMeta(id);
    var idx = UI.TASKS.map(function (x) { return x.id; }).indexOf(id);
    var isDone = !!EN.dayState(d).done[id];
    var next = UI.TASKS[idx + 1];
    var h = '<div class="screen">';
    h += '<div class="taskhead"><button class="backbtn" data-back="1" aria-label="back">' + UI.L('›','‹') + '</button>' +
      '<div class="th"><div class="k">' + (function () {
        var uu = (window.UNITS || []).filter(function (u) { return u.days.indexOf(d) >= 0; })[0];
        var uTxt = uu ? UI.L('الوحدة ' + uu.n + ' · ', 'Unit ' + uu.n + ' · ') : '';
        return uTxt + UI.L('اليوم ' + d + ' · مهمة ' + (idx + 1) + ' من ' + UI.TASKS.length, 'Day ' + d + ' · task ' + (idx + 1) + ' of ' + UI.TASKS.length);
      })() + '</div>' +
      '<div class="n">' + t.icon + ' ' + UI.L(t.ar, t.en) + '</div></div>' +
      '<button class="btn small ' + (isDone ? 'primary' : '') + '" data-done="' + id + '">' + UI.L(isDone ? '✓ تم' : 'علّم كمنجز', isDone ? '✓ Done' : 'Mark done') + '</button></div>';
    h += '<div class="hero" style="padding:12px 14px"><div class="themeEn">' + t.en + '</div><div class="note small" style="margin-top:4px">' + UI.L(t.line, t.lineEn) + '</div></div>';
    h += taskBody(id, day);
    h += '<div class="taskfoot">' + (next
      ? '<button class="btn ghost" data-next="' + next.id + '">' + UI.L('التالي: ','Next: ') + UI.L(next.ar, next.en) + ' ›</button>'
      : '<button class="btn ghost" data-back="1">' + UI.L('رجوع للنهاردة ›','Back to today ›') + '</button>') + '</div>';
    h += '</div>';
    return h;
  }

  function render() {
    var app = document.getElementById('app');
    var v = EN.state.view || { screen: 'home' };
    UI.header();
    if (!EN.state.introSeen) { EN.state.view = v = { screen: 'intro' }; }
    else if (!EN.state.placed && v.screen !== 'result') { EN.state.view = v = { screen: 'placement' }; }
    /* a saved view of intro/placement is stale once they are behind him */
    else if (v.screen === 'intro' || v.screen === 'placement') { EN.state.view = v = { screen: 'home' }; }
    if (v.screen === 'intro') app.innerHTML = UI.introHtml();
    else if (v.screen === 'placement') app.innerHTML = UI.placeHtml();
    else if (v.screen === 'checkpoint' && UI.checkpointHtml) app.innerHTML = UI.checkpointHtml();
    else if (v.screen === 'chkresult' && UI.chkResultHtml) app.innerHTML = UI.chkResultHtml();
    else if (v.screen === 'result') app.innerHTML = UI.resultHtml();
    else if (v.screen === 'explain' && UI.explainHtml) app.innerHTML = UI.explainHtml();
    else if (v.screen === 'task') app.innerHTML = taskHtml(v.task || 'listen');
    else app.innerHTML = UI.homeHtml();
    UI.wireProgress();
    var now = document.querySelector('.daychip.now');
    if (now && now.scrollIntoView) { try { now.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
    var pf = document.getElementById('pbarFill');
    if (pf) setTimeout(function () { pf.style.width = Math.round((UI.place.i / UI.place.items.length) * 100) + '%'; }, 60);
    window.scrollTo(0, 0);
  }
  UI.render = render;
  UI.go = function (screen, task) {
    EN.state.view = { screen: screen, task: task || null };
    render();
  };

  /* ---- completion ---- */
  function markDone(d, id, on) {
    var st = EN.dayState(d);
    if (on) st.done[id] = true; else delete st.done[id];
    var all = true;
    UI.TASKS.forEach(function (t) { if (!st.done[t.id]) all = false; });
    if (all && !st.completed) {
      st.completed = EN.localDate();
      var s = EN.state.streak;
      var y = EN.localDate(new Date(new Date(st.completed + 'T00:00:00').getTime() - 86400000));
      s.n = (s.last === y) ? s.n + 1 : 1;
      s.last = st.completed;
      EN.save(); render(); celebrate(d); return;
    }
    EN.save(); render();
  }

  function celebrate(d) {
    var div = document.createElement('div');
    div.className = 'celebrate';
    div.innerHTML = '<div class="box"><div class="tick">✓</div><h2>' + UI.L('خلصت اليوم ' + d, 'Day ' + d + ' complete') + '</h2>' +
      '<p>' + UI.L('ستريك ' + EN.streakNow() + ' يوم ورا بعض.<br>انسخ تقرير تقدمك وابعته لـ Instinct عشان يظبط خطة الأسبوع الجاي.', EN.streakNow() + ' days in a row.<br>Copy your progress report and send it to Instinct so next week gets planned.') + '</p>' +
      '<button class="btn primary" id="closeCel" style="margin-top:14px">' + UI.L('تمام','Done') + '</button></div>';
    document.body.appendChild(div);
    div.addEventListener('click', function (ev) { if (ev.target.id === 'closeCel' || ev.target === div) div.remove(); });
  }

  /* ---- events ---- */
  document.addEventListener('click', function (e) {
    var t = e.target;

    if (t.closest('#langBtn')) { UI.setLang(UI.lang === 'en' ? 'ar' : 'en'); render(); return; }

    if (t.closest('[data-intro]')) {
      EN.state.introSeen = true;
      UI.go(EN.state.placed ? 'home' : 'placement');
      EN.save();
      return;
    }

    var say = t.closest('[data-say]');
    if (say) { UI.speak(decodeURIComponent(say.getAttribute('data-say')), parseFloat(say.getAttribute('data-rate')) || 1); return; }
    if (t.closest('[data-stop]')) { UI.stop(); return; }

    var tg = t.closest('[data-toggle]');
    if (tg) { var b = document.getElementById(tg.getAttribute('data-toggle')); if (b) b.classList.toggle('show'); return; }

    var open = t.closest('[data-open]');
    if (open) { UI.go('task', open.getAttribute('data-open')); return; }

    if (t.closest('[data-back]')) { UI.go('home'); return; }

    var nx = t.closest('[data-next]');
    if (nx) { UI.go('task', nx.getAttribute('data-next')); return; }

    var dayb = t.closest('[data-day]');
    if (dayb) {
      EN.state.viewDay = parseInt(dayb.getAttribute('data-day'), 10);
      EN.save(); render(); return;
    }

    var dn = t.closest('[data-done]');
    if (dn) { var id = dn.getAttribute('data-done'), d = UI.viewDay(); markDone(d, id, !EN.dayState(d).done[id]); return; }

    var rc = t.closest('[data-rec]');
    if (rc) {
      var host = rc.closest('.shadow-item') || rc.closest('.timerBox') || rc.closest('.panel');
      var audio = host ? host.querySelector('audio') : null;
      if (audio) UI.toggleRecord(rc, audio);
      return;
    }

    var tm = t.closest('[data-timer]');
    if (tm) { UI.runTimer(parseInt(tm.getAttribute('data-timer'), 10), tm, document.getElementById('timerNum')); return; }

    var cp = t.closest('[data-copy]');
    if (cp) {
      var day = DAYS[UI.viewDay() - 1];
      var un = (window.UNITS || []).filter(function (u) { return u.days.indexOf(day.d) >= 0; })[0];
      var txt = 'UNIT ' + (un ? un.n + ' (' + un.band + ') - ' + un.canDoEn : '-') + '\n' +
        'SPEAKING TASK - day ' + day.d + ' (' + day.speak.sec + 's): ' + day.speak.en + '\n' +
        'WHAT I SAID: ' + ((EN.dayState(UI.viewDay()).speakText || '').trim() || '(not typed)') + '\n' +
        'Please correct my English and tell me what to fix.';
      var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); cp.textContent = UI.L('✅ اتنسخ','✅ Copied'); } catch (err) {}
      ta.remove(); setTimeout(function () { cp.textContent = UI.L('📋 انسخ السؤال','📋 Copy question'); }, 1800); return;
    }

    var sent = t.closest('[data-sent]');
    if (sent) { markDone(UI.viewDay(), 'speak', !EN.dayState(UI.viewDay()).done.speak); return; }

    var rv = t.closest('[data-rev]');
    if (rv) {
      var ri = parseInt(rv.getAttribute('data-rev'), 10), ro = parseInt(rv.getAttribute('data-o'), 10), ra = parseInt(rv.getAttribute('data-a'), 10);
      var rday = UI.viewDay(), rev = EN.revState(rday);
      if (rev.ans[ri] !== undefined) return;
      rev.ans[ri] = ro; EN.save();
      var rwrap = rv.closest('.panel');
      rwrap.querySelectorAll('[data-rev="' + ri + '"]').forEach(function (x) {
        x.disabled = true;
        if (parseInt(x.getAttribute('data-o'), 10) === ra) x.classList.add('right');
      });
      if (ro !== ra) rv.classList.add('wrong');
      var rfb = rwrap.querySelectorAll('.fb')[ri];
      if (rfb) rfb.textContent = (ro === ra) ? UI.L('✅ صح','✅ Correct') : UI.L('❌ الإجابة الصح بالأخضر','❌ The correct answer is in green');
      var rsl = document.getElementById('score-review');
      if (rsl) { var rs2 = EN.revScore(rday); rsl.textContent = rs2.c + '/' + rs2.of + UI.L(' صح',' correct'); rsl.classList.remove('pop'); void rsl.offsetWidth; rsl.classList.add('pop'); }
      return;
    }

    var tg = t.closest('[data-tg]');
    if (tg) {
      window.open(tgHref(tg.getAttribute('data-tg')), '_blank');
      return;
    }

    var cw = t.closest('[data-copywrite]');
    if (cw) {
      var wb = document.getElementById('writeBox');
      var wday = DAYS[UI.viewDay() - 1];
      var wun = (window.UNITS || []).filter(function (u) { return u.days.indexOf(wday.d) >= 0; })[0];
      if (wb && wb.value.trim()) {
        wb.value = 'UNIT ' + (wun ? wun.n + ' (' + wun.band + ') - ' + wun.canDoEn : '-') + '\n' +
          'WRITING TASK - day ' + wday.d + ': ' + wday.themeEn + '\n' + wb.value.trim() +
          '\nPlease correct my English and tell me what to fix.';
        EN.dayState(UI.viewDay()).writing = wb.value;
        EN.save();
      }
      if (wb) {
        wb.select(); try { wb.setSelectionRange(0, wb.value.length); } catch (e) {}
        try { document.execCommand('copy'); } catch (e2) {}
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(wb.value).catch(function () {});
        cw.textContent = UI.L('✅ اتنسخ','✅ Copied');
        setTimeout(function () { cw.textContent = UI.L('📋 انسخ','📋 Copy'); }, 1800);
      }
      return;
    }

    var pa = t.closest('[data-pa]');
    if (pa) { UI.placeAnswer(parseInt(pa.getAttribute('data-pa'), 10)); return; }

    if (t.closest('[data-start]')) { EN.state.view = { screen: 'home' }; render(); return; }

    var opt = t.closest('.opt');
    if (opt && opt.hasAttribute('data-sec')) {
      var sec = opt.getAttribute('data-sec'), i = parseInt(opt.getAttribute('data-i'), 10), d2 = UI.viewDay();
      var st = EN.dayState(d2);
      if (st.ans[sec + i] !== undefined) return;
      var given = parseInt(opt.getAttribute('data-o'), 10), right = parseInt(opt.getAttribute('data-a'), 10);
      st.ans[sec + i] = given;
      EN.save();
      var wrap = opt.closest('.quiz');
      wrap.querySelectorAll('[data-i="' + i + '"]').forEach(function (x) {
        x.disabled = true;
        if (parseInt(x.getAttribute('data-o'), 10) === right) x.classList.add('right');
      });
      if (given !== right) opt.classList.add('wrong');
      var fbs = wrap.querySelectorAll('.fb');
      if (fbs[i]) fbs[i].textContent = (given === right) ? UI.L('✅ صح','✅ Correct') : UI.L('❌ الإجابة الصح بالأخضر','❌ The correct answer is in green');
      var sl = document.getElementById('score-' + sec);
      if (sl) {
        var sc = EN.scoreDay(d2)[sec];
        var totSec = ((EN.sections(DAYS[d2 - 1])[sec]) || []).length;
        sl.textContent = sc.c + '/' + totSec + UI.L(' صح',' correct');
        sl.classList.remove('pop'); void sl.offsetWidth; sl.classList.add('pop');
      }
      var tag = document.getElementById('tag-' + sec);
      if (tag) { var sc2 = EN.scoreDay(d2)[sec]; tag.textContent = sc2.c + '/' + sc2.t; }
      var box = document.getElementById('reportBox');
      if (box) box.value = EN.reportText();
      return;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'speakBox') {
      var sd = UI.viewDay();
      EN.dayState(sd).speakText = e.target.value;
      EN.save();
      return;
    }
    if (e.target && e.target.id === 'writeBox') {
      var d = UI.viewDay(), st = EN.dayState(d);
      st.writing = e.target.value;
      EN.save();
      var c = document.getElementById('writeCount');
      var n = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
      if (c) c.textContent = n + ' ' + UI.L('كلمة','words');
    }
  });

  if (!DAYS.length) document.getElementById('app').innerHTML = '<p style="color:#ff6b6b">المحتوى مش محمّل.</p>';
  else render();
})();
