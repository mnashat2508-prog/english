/* Desktop motion layer: scroll reveals, counters, confetti. Phone stays light. */
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = window.innerWidth >= 760;
  var root = document.documentElement;
  if (!wide || reduced) return;
  root.classList.add('motion');

  /* ---- scroll reveals ---- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;

  function decorate() {
    var els = document.querySelectorAll('#app .hero, #app .panel, #app .card, #app .checkpoint');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.classList.contains('reveal')) continue;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i * 45, 260) + 'ms';
      if (io) io.observe(el); else el.classList.add('in');
    }
    /* anything already in view shows immediately */
    var vh = window.innerHeight;
    for (var j = 0; j < els.length; j++) {
      var r = els[j].getBoundingClientRect();
      if (r.top < vh * 0.95) els[j].classList.add('in');
    }
  }

  /* ---- counters ---- */
  function countUp(el) {
    if (!el || el.dataset.counted === '1') return;
    var txt = el.textContent.trim();
    var m = txt.match(/^(\d+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1], 10), suffix = m[2];
    if (target <= 0) return;
    el.dataset.counted = '1';
    var start = performance.now(), dur = 650;
    function tick(t) {
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }
  function animateNumbers() {
    ['#streakNum', '.lvlcode', '.pct', '.lvlbig'].forEach(function (sel) {
      var els = document.querySelectorAll(sel);
      for (var i = 0; i < els.length; i++) countUp(els[i]);
    });
  }

  /* ---- confetti ---- */
  function confetti() {
    if (reduced) return;
    var c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:95';
    c.width = window.innerWidth; c.height = window.innerHeight;
    document.body.appendChild(c);
    var ctx = c.getContext('2d');
    var colors = ['#3ddc97', '#4f8cff', '#ffbe4d', '#e9eefb', '#2f6ae0'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      parts.push({
        x: c.width / 2 + (Math.random() - 0.5) * 220,
        y: c.height * 0.34 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 9 - 3,
        g: 0.28 + Math.random() * 0.12,
        s: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        col: colors[i % colors.length],
        life: 1
      });
    }
    var t0 = performance.now();
    function frame(t) {
      var elapsed = t - t0;
      ctx.clearRect(0, 0, c.width, c.height);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        p.life = Math.max(0, 1 - elapsed / 2600);
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
        ctx.restore();
      }
      if (elapsed < 2600) requestAnimationFrame(frame);
      else c.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---- watch renders ---- */
  var app = document.getElementById('app');
  var lastHtml = '';
  var mo = new MutationObserver(function () {
    decorate();
    animateNumbers();
    var html = app.innerHTML;
    if (html !== lastHtml) {
      lastHtml = html;
      var passed = document.querySelector('.result .panel h2');
      if (passed && /عدّيت|Passed/.test(passed.textContent)) confetti();
    }
  });
  if (app) mo.observe(app, { childList: true, subtree: true });
  decorate();
  animateNumbers();

  /* subtle parallax on the ambient layer */
  var amb = document.querySelector('.ambient');
  if (amb) {
    var raf = null;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        amb.style.transform = 'translate3d(0,' + (window.scrollY * -0.04) + 'px,0)';
        raf = null;
      });
    }, { passive: true });
  }
})();
