/* Day explanation screen: written teaching per day, plus a video slot.
   Loaded after app.js; overrides nothing except adding the explain screen. */
(function () {
  var EN = window.EN, UI = window.UI;
  if (!EN || !UI) return;
  var DATA = window.DAY_EXPLAIN || {};
  var mode = 'read';

  /* Arabic prose with inline English: [[like this]] becomes an LTR run. */
  function fmt(s) {
    var out = UI.esc(s == null ? '' : String(s));
    return out.replace(/\[\[([^\]]+)\]\]/g, function (m, p1) {
      return '<bdi class="en-in" dir="ltr">' + p1 + '</bdi>';
    });
  }
  UI.xfmt = fmt;
  UI.explainFor = function (d) { return DATA[d] || null; };

  function secLabel(t) { return '<div class="sectlabel"><span>' + t + '</span><i>Day</i></div>'; }

  function videoBlock(x) {
    var v = x.video || { status: 'coming' };
    var h = '<div class="panel xvideo" style="--i:1">';
    h += '<div class="panelhead"><h2>' + UI.L('شرح بالفيديو', 'Video explanation') + '</h2><span class="sub">Video</span></div>';
    if (v.status === 'ready' && v.url) {
      h += '<div class="vidwrap"><iframe src="' + UI.esc(v.url) + '" title="' + UI.esc(v.title || '') + '" allowfullscreen loading="lazy"></iframe></div>';
      if (v.title) h += '<p class="note small">' + UI.esc(v.title) + '</p>';
      if (v.source) h += '<p class="note small">' + UI.L('المصدر: ', 'Source: ') + UI.esc(v.source) + '</p>';
    } else {
      h += '<div class="vidbox"><div class="vidplay">▶</div><div class="vidt">' + UI.L('الفيديو لسه مجهز', 'The video slot is ready') + '</div>' +
        '<div class="vids">' + UI.L('قريبًا', 'Coming soon') + '</div></div>' +
        '<p class="note small">' + UI.L('مكان الفيديو محجوز لشرح معتمد على نفس نقطة اليوم بالظبط. مش بنحط رابط إلا لما نتأكد إنه بيشرح النقطة دي.', 'The slot is held for a video that teaches this exact point. No link goes in until it is checked against the day.') + '</p>';
    }
    h += '</div>';
    return h;
  }

  function gramBlock(g) {
    var h = '<div class="panel xgram" style="--i:1">';
    h += '<div class="panelhead"><h2>' + UI.L('القاعدة', 'The rule') + '</h2><span class="sub">Grammar &amp; structure</span></div>';
    if (g.title) h += '<div class="xtitle" dir="rtl">' + fmt(g.title) + '</div>';
    if (g.intro) h += '<p class="xpara" dir="rtl">' + fmt(g.intro) + '</p>';
    if (g.rules && g.rules.length) {
      h += '<ul class="xlist" dir="rtl">' + g.rules.map(function (r) { return '<li>' + fmt(r) + '</li>'; }).join('') + '</ul>';
    }
    if (g.table && g.table.rows && g.table.rows.length) {
      h += '<div class="xtablewrap"><table class="xtable" dir="ltr"><thead><tr>' +
        g.table.head.map(function (c) { return '<th>' + UI.esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        g.table.rows.map(function (row) {
          return '<tr>' + row.map(function (c) { return '<td>' + UI.esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    if (g.ex && g.ex.length) {
      h += '<div class="xexs">' + g.ex.map(function (e) {
        return '<div class="xex"><div class="xe" dir="ltr">' + UI.esc(e.en) + '</div><div class="xa" dir="rtl">' + fmt(e.ar) + '</div></div>';
      }).join('') + '</div>';
    }
    if (g.trap) h += '<div class="xtrap" dir="rtl"><b>' + UI.L('الغلطة الشائعة: ', 'Common mistake: ') + '</b>' + fmt(g.trap) + '</div>';
    h += '</div>';
    return h;
  }

  function itemRow(it) {
    var h = '<div class="xitem">';
    h += '<div class="xhead"><span class="xw" dir="ltr">' + UI.esc(it.en) + '</span>' +
      '<span class="xm" dir="rtl">' + fmt(it.ar || '') + '</span></div>';
    if (it.use) h += '<div class="xrow" dir="rtl"><span class="xk">' + UI.L('امتى تستخدمها', 'When to use it') + '</span><span class="xv">' + fmt(it.use) + '</span></div>';
    if (it.trap) h += '<div class="xrow" dir="rtl"><span class="xk">' + UI.L('معناها مش', 'What it does not mean') + '</span><span class="xv">' + fmt(it.trap) + '</span></div>';
    if (it.wrong || it.right) {
      h += '<div class="xwr">' +
        '<div class="xwrong" dir="ltr"><span>✗</span>' + UI.esc(it.wrong || '') + '</div>' +
        '<div class="xright" dir="ltr"><span>✓</span>' + UI.esc(it.right || '') + '</div></div>';
    }
    h += '</div>';
    return h;
  }

  function wordsBlock(x) {
    var h = '<div class="panel xwords" style="--i:2">';
    h += '<div class="panelhead"><h2>' + UI.L('الكلمات والجمل الجاهزة', 'Words and chunks') + '</h2><span class="sub">Vocabulary</span></div>';
    if (x.wordsIntro) h += '<p class="xpara" dir="rtl">' + fmt(x.wordsIntro) + '</p>';
    (x.vocab || []).forEach(function (v) { h += itemRow(v); });
    if (x.chunksIntro) h += '<p class="xpara" dir="rtl" style="margin-top:12px">' + fmt(x.chunksIntro) + '</p>';
    (x.chunks || []).forEach(function (c) { h += itemRow(c); });
    h += '</div>';
    return h;
  }

  function pronBlock(p) {
    var h = '<div class="panel xpron" style="--i:3">';
    h += '<div class="panelhead"><h2>' + UI.L('النطق والاستماع', 'Pronunciation and listening') + '</h2><span class="sub">Sound</span></div>';
    if (p.intro) h += '<p class="xpara" dir="rtl">' + fmt(p.intro) + '</p>';
    (p.points || []).forEach(function (pt) {
      h += '<div class="xpoint"><div class="xpt" dir="rtl">' + fmt(pt.ar) + '</div>' +
        (pt.en ? '<div class="xpe" dir="ltr">' + UI.esc(pt.en) + '</div>' : '') +
        (pt.say ? '<div class="row" style="margin-top:6px">' + UI.sayBtn(pt.say, UI.L('▶ اسمع', '▶ Listen'), 1) + '</div>' : '') +
        '</div>';
    });
    h += '</div>';
    return h;
  }

  UI.explainHtml = function () {
    var d = UI.viewDay(), day = EN.DAYS[d - 1], x = DATA[d];
    var uu = (window.UNITS || []).filter(function (u) { return u.days.indexOf(d) >= 0; })[0];
    var h = '<div class="screen">';
    h += '<div class="taskhead"><button class="backbtn" data-back="1" aria-label="back">' + UI.L('›', '‹') + '</button>' +
      '<div class="th"><div class="k">' + (uu ? UI.L('الوحدة ' + uu.n + ' · ', 'Unit ' + uu.n + ' · ') : '') + UI.L('اليوم ' + d, 'Day ' + d) + '</div>' +
      '<div class="n">📘 ' + UI.L('شرح اليوم', 'Day explanation') + '</div></div></div>';
    h += '<div class="hero" style="padding:12px 14px"><div class="themeEn">' + UI.esc(day.themeEn) + '</div>' +
      '<div class="note small" style="margin-top:4px">' + UI.L('القاعدة والكلمات والنطق بتاع النهاردة، مكتوبين قبل الاختبارات.', 'The rule, the words and the sounds of this day, written out before the tests.') + '</div></div>';

    h += '<div class="xswitch">' +
      '<button class="xsw' + (mode === 'read' ? ' on' : '') + '" data-xmode="read">📖 ' + UI.L('شرح مكتوب', 'Written') + '</button>' +
      '<button class="xsw' + (mode === 'video' ? ' on' : '') + '" data-xmode="video">▶️ ' + UI.L('شرح بالفيديو', 'Video') + '</button>' +
      '</div>';

    if (!x) {
      h += '<div class="panel" style="--i:1"><p class="note">' + UI.L('شرح اليوم ده لسه بيتركب.', 'The explanation for this day is still being written.') + '</p></div>';
      return h + '</div>';
    }
    if (mode === 'video') return h + videoBlock(x) + '</div>';

    if (x.gram) h += gramBlock(x.gram);
    if (x.pron) h += pronBlock(x.pron);
    if ((x.vocab && x.vocab.length) || (x.chunks && x.chunks.length)) h += wordsBlock(x);
    h += '<div class="panel" style="--i:4"><div class="row">' +
      '<button class="btn ghost" data-back="1">' + UI.L('رجوع للنهاردة', 'Back to today') + '</button>' +
      '<button class="btn primary" data-open="quiz">' + UI.L('اختبار القواعد ›', 'Grammar test ›') + '</button>' +
      '</div></div>';
    return h + '</div>';
  };

  document.addEventListener('click', function (e) {
    var sw = e.target.closest('[data-xmode]');
    if (sw) {
      mode = sw.getAttribute('data-xmode');
      UI.go('explain');
      return;
    }
    var op = e.target.closest('[data-explain]');
    if (op) {
      mode = op.getAttribute('data-explain') || 'read';
      UI.go('explain');
      return;
    }
  });
})();
