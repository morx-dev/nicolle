(function () {
  /* ========== CONFIGURACIÓN ========== */
  var REDIRECT_URL = 'https://cinepolis.com.gt/';
  var REDIRECT_DELAY_MS = 4500;
  /* =================================== */

  var yes = document.getElementById('yes');
  var no = document.getElementById('no');
  var hint = document.getElementById('hint');
  var card = document.getElementById('card');
  var go = document.getElementById('go');
  var floaters = document.getElementById('floaters');

  if (go) go.href = REDIRECT_URL;

  /* ---------- Fondo flotante ---------- */
  if (floaters) {
    var icons = ['💖', '🍿', '🎬', '✨', '💜', '🎟️'];
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('span');
      s.textContent = icons[i % icons.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = (16 + Math.random() * 26) + 'px';
      s.style.animationDuration = (9 + Math.random() * 12) + 's';
      s.style.animationDelay = (-Math.random() * 18) + 's';
      floaters.appendChild(s);
    }
  }

  /* ---------- Botón "no" que huye ---------- */
  var messages = [
    '¿Segura?',
    've que lentitud jaja',
    'mmm, de plano con el otro quieres ir',
    'mmmmm ok',
    'OKKKKKKK',
    'oc',
    'O',
    'C'
  ];
  var attempts = 0;

  function rectsOverlap(a, b, pad) {
    return !(a.right + pad < b.left || a.left - pad > b.right || a.bottom + pad < b.top || a.top - pad > b.bottom);
  }

  function huir(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    attempts++;

    var margin = 12;
    var w = no.offsetWidth, h = no.offsetHeight;
    var vw = window.innerWidth, vh = window.innerHeight;
    var maxX = Math.max(margin, vw - w - margin);
    var maxY = Math.max(margin, vh - h - margin);
    var yesRect = yes.getBoundingClientRect();
    var cur = no.getBoundingClientRect();
    var x, y, tries = 0, box;

    do {
      x = margin + Math.random() * (maxX - margin);
      y = margin + Math.random() * (maxY - margin);
      box = { left: x, top: y, right: x + w, bottom: y + h };
      tries++;
    } while (tries < 40 && (
      rectsOverlap(box, yesRect, 14) ||
      Math.hypot(x - cur.left, y - cur.top) < 140
    ));

    if (!no.classList.contains('escaping')) {
      var ph = document.createElement('span');
      ph.style.display = 'inline-block';
      ph.style.width = w + 'px';
      ph.style.height = h + 'px';
      ph.id = 'noPlaceholder';
      no.parentNode.insertBefore(ph, no);
      document.body.appendChild(no);
      no.style.left = cur.left + 'px';
      no.style.top = cur.top + 'px';
      no.classList.add('escaping');
      void no.offsetWidth;
    }
    no.style.left = x + 'px';
    no.style.top = y + 'px';

    yes.style.transform = 'scale(' + Math.min(1 + attempts * 0.07, 1.6) + ')';

    if (hint) {
      hint.textContent = attempts <= messages.length
        ? messages[attempts - 1]
        : messages[Math.floor(Math.random() * messages.length)];
    }
  }

  ['pointerenter', 'pointerdown', 'mousedown', 'touchstart', 'click', 'focus', 'contextmenu'].forEach(function (evt) {
    no.addEventListener(evt, huir, { passive: false });
  });
  no.addEventListener('keydown', function (e) { e.preventDefault(); huir(e); });
  no.addEventListener('pointerup', function (e) { e.preventDefault(); });

  /* ---------- Confeti ---------- */
  function confetti() {
    var colors = ['#ff5c93', '#b05cff', '#ffb347', '#5cc8ff', '#ffd6e8', '#7be0a8'];
    for (var i = 0; i < 80; i++) {
      var c = document.createElement('span');
      c.className = 'confetti';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.width = (8 + Math.random() * 8) + 'px';
      c.style.height = (12 + Math.random() * 10) + 'px';
      c.style.borderRadius = '3px';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.animationDuration = (2.4 + Math.random() * 2.6) + 's';
      c.style.animationDelay = (Math.random() * 0.9) + 's';
      document.body.appendChild(c);
      (function (el) { setTimeout(function () { el.remove(); }, 7000); })(c);
    }
  }

  /* ---------- "chi" ---------- */
  var answered = false;
  yes.addEventListener('click', function () {
    if (answered) return;
    answered = true;
    no.style.display = 'none';
    var ph = document.getElementById('noPlaceholder');
    if (ph) ph.remove();
    card.classList.add('done');
    confetti();
    setTimeout(confetti, 1200);
    setTimeout(function () { window.location.href = REDIRECT_URL; }, REDIRECT_DELAY_MS);
  });
})();