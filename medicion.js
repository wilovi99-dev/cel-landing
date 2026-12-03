// CEL · Medición de la landing
// Carga GA4, píxel de Meta y píxel de TikTok solo si sus IDs están puestos en index.html (window.CEL_TRACKING).
// Registra dos acciones: clic en WhatsApp y clic en el formulario, con el tour o la sección desde donde se hizo.
(function () {
  var cfg = window.CEL_TRACKING || {};

  // ── Google Analytics 4 ──
  if (cfg.ga4) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + cfg.ga4;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', cfg.ga4);
  }

  // ── Píxel de Meta ──
  if (cfg.metaPixel) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', cfg.metaPixel);
    window.fbq('track', 'PageView');
  }

  // ── Píxel de TikTok ──
  if (cfg.tiktokPixel) {
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
      ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
      ttq.load = function (e, n) {
        var i = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = i; ttq._t = ttq._t || {}; ttq._t[e] = +new Date();
        ttq._o = ttq._o || {}; ttq._o[e] = n || {};
        var o = d.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = i + '?sdkid=' + e + '&lib=' + t;
        var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a);
      };
      ttq.load(cfg.tiktokPixel);
      ttq.page();
    }(window, document, 'ttq');
  }

  // ── De dónde viene el clic (tour o sección) ──
  function origen(el) {
    var card = el.closest('.tour-card');
    if (card) {
      var h = card.querySelector('h3');
      if (h) return h.textContent.trim();
    }
    if (el.closest('.wa-float')) return 'Botón flotante';
    if (el.closest('footer')) return 'Footer';
    if (el.closest('#cotiza')) return 'Llamado final';
    if (el.closest('.hero')) return 'Portada';
    if (el.closest('nav')) return 'Menú';
    var sec = el.closest('[id]');
    return sec ? sec.id : 'Otro';
  }

  function enviar(accion, detalle) {
    if (window.gtag) window.gtag('event', accion, { origen: detalle });
    if (window.fbq) window.fbq('track', accion === 'click_whatsapp' ? 'Contact' : 'Lead', { content_name: detalle });
    if (window.ttq) window.ttq.track(accion === 'click_whatsapp' ? 'Contact' : 'SubmitForm', { content_name: detalle });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (href.indexOf('wa.me/') !== -1) enviar('click_whatsapp', origen(a));
    else if (href.indexOf('docs.google.com/forms') !== -1) enviar('click_formulario', origen(a));
  });
})();
