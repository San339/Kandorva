/* Kandorva: header, route map, lightbox, WhatsApp enquiry forms. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* header: transparent over the hero, solid after it */
  var top = $('.top');
  if (top) {
    var hero = $('.hero');
    var setTop = function () {
      var lim = hero ? Math.max(hero.offsetHeight - 120, 80) : 0;
      top.classList.toggle('solid', hero ? window.scrollY > lim : false);
    };
    window.addEventListener('scroll', setTop, { passive: true }); setTop();
  }
  var wa = $('.wa'), tg = $('.tg');
  if (wa) { var sw = function () { var o = window.scrollY > 420; wa.classList.toggle('show', o); if (tg) tg.classList.toggle('show', o); }; window.addEventListener('scroll', sw, { passive: true }); sw(); }
  var burger = $('.burger'), nav = $('.nav');
  if (burger) {
    burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', o);
      top.classList.toggle('light', o);
    });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  }

  /* trip guide: its code and styles load only when someone asks for it */
  var guide, me = $('script[src*="app.js"]'), ver = me ? (me.getAttribute('src').split('?')[1] || '') : '';
  var loadGuide = function () {
    if (!guide) guide = Promise.all([['link', 'href', 'guide.css'], ['script', 'src', 'guide.js']].map(function (x) {
      return new Promise(function (ok, no) {
        var n = document.createElement(x[0]); if (x[0] === 'link') n.rel = 'stylesheet';
        n.onload = ok; n.onerror = no; n[x[1]] = x[2] + '?' + ver; document.head.appendChild(n);
      });
    })).catch(function (e) { guide = null; throw e; });
    return guide;
  };
  $$('[data-guide]').forEach(function (b) {
    b.addEventListener('pointerenter', function () { loadGuide().catch(function () {}); }, { once: true });
    b.addEventListener('click', function () {
      loadGuide().then(function () { window.KandorvaGuide.open(b); }, function () { window.location.href = 'contact.html'; });
    });
  });

  /* route map: a car follows the scroll through the stops */
  var map = $('.map');
  if (map) {
    var full = $('#route-full'), prog = $('#route-prog'), car = $('#car');
    var L = full.getTotalLength();
    prog.style.strokeDasharray = L; prog.style.strokeDashoffset = L;
    var pins = $$('.pin', map), stops = $$('.stop');
    var lens = pins.map(function (p) {
      var x = +p.dataset.x, y = +p.dataset.y, best = 0, bd = 1e9;
      for (var i = 0; i <= 1600; i++) {
        var pt = full.getPointAtLength(L * i / 1600), d = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
        if (d < bd) { bd = d; best = L * i / 1600; }
      }
      return best;
    });
    var nowName = $('.mapnow span:first-child'), nowCount = $('.mapnow span:last-child');
    var ticking = false, last = -1;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight, mid = vh * 0.55;
      var c = stops.map(function (s) { var r = s.getBoundingClientRect(); return r.top + r.height / 2; });
      var len, active = 0;
      if (mid <= c[0]) {
        len = lens[0] * Math.max(0, Math.min(1, 1 - (c[0] - mid) / (vh * 0.9)));
      } else if (mid >= c[c.length - 1]) {
        len = lens[lens.length - 1]; active = c.length - 1;
      } else {
        for (var i = 0; i < c.length - 1; i++) {
          if (mid >= c[i] && mid < c[i + 1]) {
            var t = (mid - c[i]) / (c[i + 1] - c[i]);
            len = lens[i] + (lens[i + 1] - lens[i]) * t; active = t > 0.5 ? i + 1 : i; break;
          }
        }
      }
      prog.style.strokeDashoffset = L - len;
      var p = full.getPointAtLength(len); car.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')');
      if (active !== last) {
        last = active;
        pins.forEach(function (pin, i) { pin.classList.toggle('on', i === active); pin.classList.toggle('done', i < active); });
        if (nowName) { nowName.textContent = stops[active].dataset.name; nowCount.textContent = 'Stop ' + (active + 1) + ' of ' + stops.length; }
      }
    };
    var req = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req); update();
    pins.forEach(function (pin, i) {
      pin.style.cursor = 'pointer';
      pin.addEventListener('click', function () { stops[i].scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    });
  }

  /* lightbox */
  var lb = $('dialog.lb');
  if (lb) {
    var lbImg = $('img', lb), lbCap = $('p', lb);
    $$('.gal button').forEach(function (b) {
      b.addEventListener('click', function () {
        lbImg.src = b.dataset.full; lbImg.alt = b.dataset.cap; lbCap.textContent = b.dataset.cap; lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) lb.close(); });
  }

  /* forms: build the enquiry and open WhatsApp (074 124 3475) */
  var toast = $('.toast'), hide;
  $$('form.enq').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) return f.reportValidity();
      var lines = [];
      $$('label', f).forEach(function (lb) {
        var el = $('input,select,textarea', lb), sp = $('span', lb);
        if (!el || !sp || !String(el.value).trim()) return;
        lines.push(sp.textContent.replace('*', '').trim() + ': ' + String(el.value).trim());
      });
      var topic = f.dataset.topic || 'a trip';
      var msg = 'Hello Kandorva, I would like to enquire about ' + topic + '.\n\n' + lines.join('\n');
      var url = 'https://wa.me/94741243475?text=' + encodeURIComponent(msg);
      toast.textContent = 'Opening WhatsApp with your enquiry. Press Send there.';
      toast.classList.add('show'); clearTimeout(hide);
      hide = setTimeout(function () { toast.classList.remove('show'); }, 7000);
      if (!window.open(url, '_blank', 'noopener')) window.location.href = url;
    });
  });
})();
