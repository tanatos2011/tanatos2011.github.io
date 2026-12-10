/* Español por defecto; ?lang=en cambia los textos que llevan data-en. Sin dependencias. */
(function () {
  var html = document.documentElement;
  var en = /(?:^|[?&])lang=en(?:&|$)/.test(location.search);
  html.setAttribute('data-lang', en ? 'en' : 'es');
  if (!en) return;
  html.lang = 'en';
  if (html.dataset.enTitle) document.title = html.dataset.enTitle;
  var swap = function (sel, attr, target) {
    document.querySelectorAll(sel).forEach(function (el) {
      var v = el.getAttribute(attr);
      if (v === null) return;
      if (target === 'html') el.innerHTML = v;
      else el.setAttribute(target, v);
    });
  };
  swap('[data-en]', 'data-en', 'html');
  swap('[data-en-alt]', 'data-en-alt', 'alt');
  swap('[data-en-aria]', 'data-en-aria', 'aria-label');
  swap('[data-en-href]', 'data-en-href', 'href');
  swap('[data-en-src]', 'data-en-src', 'src');
  swap('[data-en-content]', 'data-en-content', 'content');
  swap('[data-en-placeholder]', 'data-en-placeholder', 'placeholder');
  swap('[data-en-hreflang]', 'data-en-hreflang', 'hreflang');
  swap('[data-en-lang]', 'data-en-lang', 'lang');
  /* Los enlaces internos marcados siguen en inglés. */
  document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href || href.indexOf('lang=') > -1) return;
    var hash = '';
    var i = href.indexOf('#');
    if (i > -1) { hash = href.slice(i); href = href.slice(0, i); }
    a.setAttribute('href', href + (href.indexOf('?') > -1 ? '&' : '?') + 'lang=en' + hash);
  });
})();
