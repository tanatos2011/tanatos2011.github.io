/* Tánatos Webs v4: la web de muestra en vivo, la calculadora y el interruptor de precios.
   Nada sale del navegador: no hay formularios que envíen ni peticiones a ningún servidor. */
(function () {
  var html = document.documentElement;
  var en = html.getAttribute('data-lang') === 'en';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. La web de muestra con el nombre del negocio ---------- */
  var KINDS = {
    restaurante: { img: 'photo-f103370020-500.jpg', alt: ['Foto de ejemplo: un plato de comida latina', 'Sample photo: a plate of Latin food'],
      line: ['Comida latina en Tampa', 'Latin food in Tampa'], art: ['un restaurante', 'a restaurant'],
      list: [['Ropa vieja', 'Ropa vieja', '$14'], ['Empanadas (3)', 'Empanadas (3)', '$7'], ['Menú con QR para mesas', 'QR menu for tables', 'ok']] },
    taller: { img: 'photo-f186889546-500.jpg', alt: ['Foto de ejemplo: un taller mecánico', 'Sample photo: an auto repair shop'],
      line: ['Mecánica de confianza en Tampa', 'Honest auto repair in Tampa'], art: ['un taller mecánico', 'an auto repair shop'],
      list: [['Cambio de aceite', 'Oil change', ['desde $39', 'from $39']], ['Frenos', 'Brakes', ['desde $120', 'from $120']], ['Presupuesto con foto', 'Quote from a photo', 'ok']] },
    tapiceria: { img: 'photo-f201959948-500.jpg', alt: ['Foto de ejemplo: un sillón tapizado en cuero', 'Sample photo: a leather armchair'],
      line: ['Tapicería de muebles y autos', 'Furniture and car upholstery'], art: ['una tapicería', 'an upholstery shop'],
      list: [['Sofás y sillones', 'Sofas and armchairs', 'ok'], ['Asientos de auto y bote', 'Car and boat seats', 'ok'], ['Manda una foto del mueble', 'Send a photo of your piece', 'ok']] },
    detallado: { img: 'photo-f185411642-500.jpg', alt: ['Foto de ejemplo: pulido de un auto', 'Sample photo: polishing a car'],
      line: ['Tu carro como nuevo', 'Your car like new'], art: ['un negocio de detallado de autos', 'a car detailing business'],
      list: [['Lavado exterior', 'Exterior wash', '$45'], ['Interior completo', 'Full interior', '$90'], ['Vamos a tu casa', 'We come to you', 'ok']] },
    limpieza: { img: 'photo-f200054161-500.jpg', alt: ['Foto de ejemplo: limpieza con guantes y espray', 'Sample photo: cleaning with gloves and spray'],
      line: ['Limpieza de casas y oficinas', 'House and office cleaning'], art: ['una empresa de limpieza', 'a cleaning business'],
      list: [['Limpieza regular', 'Regular cleaning', ['desde $110', 'from $110']], ['Limpieza a fondo', 'Deep cleaning', ['desde $180', 'from $180']], ['Presupuesto con foto', 'Quote from a photo', 'ok']] }
  };
  var L = en ? 1 : 0;
  var maker = document.querySelector('[data-maker]');
  var screen = document.querySelector('.screen');
  var input = document.getElementById('biz-name');
  var names = document.querySelectorAll('[data-name]');
  var photo = document.querySelector('[data-photo]');
  var line = document.querySelector('[data-line]');
  var list = document.querySelector('[data-list]');
  var waLinks = document.querySelectorAll('[data-wa]');
  var kind = 'restaurante';
  var touched = false; /* el tipo solo va en el mensaje si el dueño lo eligió */
  var DEFAULT = en ? 'Your Business' : 'Tu Negocio';

  function clean(v) { return v.replace(/\s+/g, ' ').trim().slice(0, 40); }

  function waText(name) {
    var art = touched ? KINDS[kind].art[L] : '';
    if (en) {
      if (name) return 'Hi Jaime, I\'d like my free sample. My business is called "' + name + '"' + (art ? ' and it\'s ' + art : '') + '.';
      return art ? 'Hi Jaime, I\'d like a free website sample for ' + art + '.' : 'Hi Jaime, I\'d like my free website sample.';
    }
    if (name) return 'Hola Jaime, quiero mi muestra gratis. Mi negocio se llama «' + name + '»' + (art ? ' y es ' + art : '') + '.';
    return art ? 'Hola Jaime, quiero mi muestra gratis de una web para ' + art + '.' : 'Hola Jaime, quiero mi muestra gratis de una web.';
  }
  function updateWa() {
    var name = input ? clean(input.value) : '';
    var href = 'https://wa.me/18136830387?text=' + encodeURIComponent(waText(name));
    waLinks.forEach(function (a) { a.setAttribute('href', href); });
  }
  function setName() {
    var name = clean(input.value) || DEFAULT;
    names.forEach(function (n) { n.textContent = name; });
    screen.setAttribute('data-len', name.length > 24 ? 'long' : name.length > 14 ? 'mid' : 'short');
    updateWa();
  }
  function fillKind() {
    var k = KINDS[kind];
    screen.setAttribute('data-kind', kind);
    photo.src = 'assets/img/' + k.img;
    photo.alt = k.alt[L];
    line.textContent = k.line[L];
    list.textContent = '';
    k.list.forEach(function (row) {
      var li = document.createElement('li');
      var s = document.createElement('span');
      s.textContent = row[L];
      var b = document.createElement('b');
      if (row[2] === 'ok') { b.className = 'ok'; b.setAttribute('aria-label', en ? 'included' : 'incluido'); }
      else b.textContent = Array.isArray(row[2]) ? row[2][L] : row[2];
      li.appendChild(s); li.appendChild(b); list.appendChild(li);
    });
  }
  function preload(src) {
    return new Promise(function (res) {
      var im = new Image();
      var done = function () { res(); };
      im.onload = done; im.onerror = done; im.src = src;
      setTimeout(done, 500);
    });
  }
  var busy = null;
  /* En el móvil el teléfono queda debajo: al elegir tipo o terminar de escribir, se trae a la vista. */
  function showPhone() {
    var dev = document.querySelector('[data-device]');
    if (!dev || window.matchMedia('(min-width: 1024px)').matches) return;
    var r = dev.getBoundingClientRect();
    if (r.top >= 60 && r.bottom <= window.innerHeight) return;
    dev.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  function changeKind(next) {
    touched = true;
    if (next === kind || !KINDS[next]) { updateWa(); return; }
    kind = next;
    updateWa();
    var ready = preload('assets/img/' + KINDS[next].img);
    if (reduce || !screen.animate) { ready.then(fillKind); return; }
    var mine = {};
    busy = mine;
    var out = screen.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(6px)', transform: 'translateY(8px) scale(.985)' }],
      { duration: 150, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' });
    Promise.all([out.finished, ready]).then(function () {
      if (busy !== mine) return;
      fillKind();
      var inn = screen.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(-6px) scale(.985)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }],
        { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' });
      inn.finished.then(function () { out.cancel(); inn.cancel(); });
    });
  }
  if (maker && screen && input) {
    input.addEventListener('input', setName);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); input.blur(); showPhone(); } });
    input.addEventListener('change', showPhone);
    maker.querySelectorAll('input[name="kind"]').forEach(function (r) {
      if (r.checked) kind = r.value;
      r.addEventListener('change', function () { if (r.checked) { changeKind(r.value); showPhone(); } });
      /* Precarga la foto al acercarse o enfocar, para que el cambio sea inmediato. */
      var lab = r.closest('label');
      ['pointerenter', 'focus'].forEach(function (ev) { (ev === 'focus' ? r : lab).addEventListener(ev, function () { preload('assets/img/' + KINDS[r.value].img); }, { once: true }); });
    });
    if (input.value) setName();
    if (kind !== 'restaurante') fillKind();
  }

  /* ---------- 2. El teléfono gira un poco, solo en equipos potentes con ratón ---------- */
  var device = document.querySelector('[data-device]');
  var strong = (navigator.hardwareConcurrency || 2) >= 6 && (!navigator.deviceMemory || navigator.deviceMemory >= 4);
  var fine = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches;
  if (device && strong && fine && !reduce) {
    html.classList.add('rich');
    var stage = document.querySelector('.stage');
    var cur = { x: -14, y: 6 }, goal = { x: -14, y: 6 }, raf = 0;
    var tick = function () {
      cur.x += (goal.x - cur.x) * 0.08;
      cur.y += (goal.y - cur.y) * 0.08;
      device.style.transform = 'rotateY(' + cur.x.toFixed(2) + 'deg) rotateX(' + cur.y.toFixed(2) + 'deg)';
      if (Math.abs(goal.x - cur.x) > 0.05 || Math.abs(goal.y - cur.y) > 0.05) raf = requestAnimationFrame(tick); else raf = 0;
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(tick); };
    /* Espera a que termine la entrada (CSS) antes de seguir al ratón. */
    setTimeout(function () {
      device.style.animation = 'none';
      device.style.transform = 'rotateY(-14deg) rotateX(6deg)';
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        goal.x = -14 + px * 18; goal.y = 6 - py * 10; kick();
      });
      stage.addEventListener('pointerleave', function () { goal.x = -14; goal.y = 6; kick(); });
    }, 1800);
  }

  /* ---------- 3. Calculadora (estimación) ---------- */
  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
    var outs = {};
    calc.querySelectorAll('[data-out]').forEach(function (o) { outs[o.getAttribute('data-out')] = o; });
    var run = function () {
      var lost = Number(calc.elements.lost.value), ticket = Number(calc.elements.ticket.value);
      outs.lost.textContent = lost;
      outs.ticket.textContent = money(ticket);
      outs.month.textContent = money(Math.round(lost * ticket * 52 / 12 / 10) * 10);
      calc.style.setProperty('--p1', (lost - 1) / 19);
      calc.style.setProperty('--p2', (ticket - 10) / 290);
    };
    calc.addEventListener('input', run);
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    run();
  }

  /* ---------- 4. Interruptor de precios (en el móvil enseña una tarjeta cada vez) ---------- */
  var sw = document.querySelector('[data-switch]');
  if (sw) {
    sw.hidden = false;
    var cards = document.querySelectorAll('[data-card]');
    var set = function (plan) {
      sw.setAttribute('data-on', plan);
      sw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-plan') === plan)); });
      cards.forEach(function (c) { if (c.getAttribute('data-card') === plan) c.removeAttribute('data-off'); else c.setAttribute('data-off', ''); });
    };
    sw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) set(b.getAttribute('data-plan')); });
    set('web');
  }

  /* Los planes al mes vienen abiertos donde hay sitio. */
  var monthly = document.querySelector('[data-monthly]');
  if (monthly && window.matchMedia('(min-width: 640px)').matches) monthly.open = true;

  /* 5. Con Archivo ya cargada, las cifras de cartel usan su tope (CSS .archivo); sin ella se quedan en el tope seguro. */
  if (document.fonts && document.fonts.load) {
    document.fonts.load('850 40px Archivo', '$0123456789()').then(function (f) {
      if (f.length) document.documentElement.classList.add('archivo');
    }, function () {});
  }
})();
