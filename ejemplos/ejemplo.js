/* Web de ejemplo: «abierto ahora» con el horario inventado y aviso en los botones de muestra. */
(function () {
  var en = document.documentElement.getAttribute('data-lang') === 'en';
  var open = document.querySelector('.open[data-hours]');
  if (open) {
    /* data-hours: "días(0=dom)|abre|cierra", por ejemplo "2,3,4,5,6,0|11|21" */
    var p = open.getAttribute('data-hours').split('|');
    var days = p[0].split(',').map(Number), from = Number(p[1]), to = Number(p[2]);
    var now = new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(now);
      var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var day = wd[parts.find(function (x) { return x.type === 'weekday'; }).value];
      var hour = Number(parts.find(function (x) { return x.type === 'hour'; }).value) % 24;
    } catch (e) { day = now.getDay(); hour = now.getHours(); }
    var isOpen = days.indexOf(day) > -1 && hour >= from && hour < to;
    open.setAttribute('data-state', isOpen ? 'open' : 'closed');
    open.textContent = isOpen ? (en ? 'Open now' : 'Abierto ahora') : (en ? 'Closed now' : 'Cerrado ahora');
  }
  var toast = document.querySelector('.toast');
  var timer;
  document.querySelectorAll('[data-demo]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!toast) return;
      toast.textContent = en ? b.getAttribute('data-demo-en') : b.getAttribute('data-demo');
      toast.setAttribute('data-show', '');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.removeAttribute('data-show'); }, 3200);
    });
  });
})();
