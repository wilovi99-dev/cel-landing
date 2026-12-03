// CEL · Cotizador: planes con precio, "Agregar a mi viaje", total estimado y envío de la reserva.
(function () {
  var D = window.CEL_DATOS;
  if (!D) return;

  // ── Utilidades ──
  function cop(n) { return '$' + Math.round(n).toLocaleString('es-CO'); }
  function clp(n) { return 'CLP ' + (Math.round(n / D.cambioCLP / 1000) * 1000).toLocaleString('es-CL'); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var unidadTxt = { pareja: 'por pareja', persona: 'por persona', adulto: 'por adulto' };

  // ── Catálogo unificado ──
  var cat = {};
  D.planes.forEach(function (p) { cat['plan:' + p.id] = { id: 'plan:' + p.id, tipo: 'plan', nombre: p.nombre, precio: p.precio, unidad: p.unidad, nino: null, edadMin: p.soloAdultos ? 18 : 0, hotel: p.grupo === 'hotel', desde: p.desde }; });
  D.tours.forEach(function (t) { if (t.precio) cat['tour:' + t.nombre] = { id: 'tour:' + t.nombre, tipo: 'tour', nombre: t.nombre, precio: t.precio, unidad: t.unidad || 'persona', nino: t.nino, edadMin: t.edadMin || 0, desde: t.desde }; });
  D.extras.forEach(function (t) { cat['tour:' + t.nombre] = { id: 'tour:' + t.nombre, tipo: 'tour', nombre: t.nombre, precio: t.precio, unidad: t.unidad || 'persona', nino: t.nino, edadMin: t.edadMin || 0, nota: t.nota }; });

  // ── Estado (se recuerda en este navegador) ──
  var S = { items: [], adultos: 2, ninos: 0, edades: '', llegada: '', salida: '', nombre: '', whatsapp: '', correo: '', comentario: '' };
  try { var g = JSON.parse(localStorage.getItem('cel_viaje') || 'null'); if (g) for (var k in S) if (k in g) S[k] = g[k]; } catch (e) {}
  S.items = S.items.filter(function (id) { return cat[id]; });
  function guardar() { try { localStorage.setItem('cel_viaje', JSON.stringify(S)); } catch (e) {} }

  // ── Cálculo ──
  function calcular() {
    var a = Math.max(1, S.adultos), n = S.ninos, total = 0, lineas = [], notas = [], hayHotel = false, ninosPend = [], noAptos = [], hayPareja = false;
    S.items.forEach(function (id) {
      var it = cat[id], sub = 0, det = '';
      if (it.unidad === 'pareja') {
        var p = Math.ceil(a / 2); sub = it.precio * p; hayPareja = true;
        det = p + (p === 1 ? ' pareja' : ' parejas');
        if (n > 0) ninosPend.push(it.nombre);
      } else {
        sub = it.precio * a; det = a + (a === 1 ? ' adulto' : ' adultos');
        if (n > 0) {
          if (it.edadMin >= 18) noAptos.push(it.nombre);
          else if (it.nino) { sub += it.nino * n; det += ' + ' + n + (n === 1 ? ' niño' : ' niños'); }
          else ninosPend.push(it.nombre);
        }
      }
      if (it.hotel) hayHotel = true;
      total += sub;
      lineas.push({ id: id, nombre: it.nombre, detalle: det, subtotal: sub, desde: it.desde });
    });
    if (hayHotel) notas.push({ t: 'Los planes con hotel son por 5 noches, a precio de temporada baja. En temporada alta (diciembre a enero, Semana Santa) confirmamos el valor según la disponibilidad del hotel. ¿Más noches? Te las sumamos.' });
    if (hayPareja && a % 2 === 1) notas.push({ t: 'Son ' + a + ' adultos: la tarifa de la persona extra en los planes por pareja te la confirmamos por WhatsApp.' });
    if (ninosPend.length) notas.push({ t: 'La tarifa de los niños en ' + ninosPend.join(', ') + ' depende de la edad; te la confirmamos por WhatsApp.' });
    if (noAptos.length) notas.push({ t: noAptos.join(', ') + ' es solo para mayores de 18. Si viajan niños, te proponemos otra opción.', alerta: true });
    if (lineas.some(function (l) { return l.desde; })) notas.push({ t: 'Los valores marcados "desde" pueden variar según la opción que elijas.' });
    notas.push({ t: 'Precio estimado en pesos colombianos. El valor en CLP es una referencia al cambio de hoy.' });
    return { total: total, lineas: lineas, notas: notas };
  }

  // ── Sección de planes ──
  var grupos = [
    { id: 'hotel', nombre: 'Con hotel', nota: 'Cinco noches en Cartagena Royal Hotel Boutique, en el centro histórico, con desayuno. Precio por pareja.' },
    { id: 'parejas', nombre: 'Parejas', nota: 'Si ya tienen dónde quedarse. Ustedes eligen la isla; de la cena y de irlos a buscar al aeropuerto nos encargamos nosotros.' },
    { id: 'amigos', nombre: 'Amigos', nota: 'El viaje de amigos que nadie tuvo que organizar. Precio por persona: cada uno paga lo suyo.' },
    { id: 'familias', nombre: 'Familias', nota: 'Cartagena con niños, sin improvisar. Precio por adulto; la tarifa de los niños depende de su edad y la confirmamos por WhatsApp.' }
  ];
  var cont = document.getElementById('planes-cotizador');
  if (cont) {
    var tabs = el('div', { class: 'planes-tabs', role: 'tablist' });
    var nota = el('p', { class: 'planes-nota' });
    var grid = el('div', { class: 'planes-grid' });
    cont.appendChild(tabs); cont.appendChild(nota); cont.appendChild(grid);
    function mostrar(gid) {
      [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b.dataset.g === gid ? 'true' : 'false'); });
      var gr = grupos.filter(function (x) { return x.id === gid; })[0];
      nota.textContent = gr.nota;
      grid.innerHTML = '';
      D.planes.filter(function (p) { return p.grupo === gid; }).forEach(function (p) {
        var c = el('div', { class: 'plan-card' + (p.destacado ? ' destacado' : '') });
        c.innerHTML =
          (p.destacado ? '<span class="plan-flag">Recomendado</span>' : '') +
          '<p class="plan-etiqueta">' + esc(p.etiqueta) + '</p>' +
          '<h3>' + esc(p.nombre) + '</h3>' +
          '<p class="plan-desc">' + esc(p.desc) + '</p>' +
          '<ul class="plan-incluye">' + p.incluye.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
          (p.regalos && p.regalos.length ? '<div class="plan-regalos"><b>De regalo:</b> ' + esc(p.regalos.join(' · ')) + '</div>' : '') +
          '<div class="plan-precio">' + (p.desde ? '<span class="precio-desde">Desde</span>' : '') +
          '<span class="precio-monto">' + cop(p.precio) + '</span><span class="precio-unidad">' + unidadTxt[p.unidad] + (p.grupo === 'hotel' ? ' · 5 noches' : '') + '</span>' +
          '<span class="precio-clp">≈ ' + clp(p.precio) + '*</span></div>';
        var b = el('button', { class: 'btn-agregar', type: 'button', 'data-id': 'plan:' + p.id });
        c.appendChild(b); grid.appendChild(c);
      });
      pintarBotones();
    }
    grupos.forEach(function (gr, i) {
      var b = el('button', { class: 'planes-tab', role: 'tab', type: 'button', 'data-g': gr.id }, esc(gr.nombre));
      b.addEventListener('click', function () { mostrar(gr.id); });
      tabs.appendChild(b);
    });
    mostrar('hotel');
  }

  // ── Precio en las tarjetas de tours ──
  var porNombre = {};
  D.tours.forEach(function (t) { porNombre[t.nombre] = t; });
  [].forEach.call(document.querySelectorAll('.tour-card'), function (card) {
    var h = card.querySelector('h3'), cta = card.querySelector('.card-cta');
    if (!h || !cta) return;
    var t = porNombre[h.textContent.trim()];
    if (!t) return;
    if (t.precio) {
      var p = el('div', { class: 'card-precio' },
        (t.desde ? '<span class="precio-desde">Desde</span>' : '') +
        '<span class="precio-monto">' + cop(t.precio) + '</span><span class="precio-unidad">por persona</span>' +
        '<span class="precio-clp">≈ ' + clp(t.precio) + '*</span>');
      var b = el('button', { class: 'btn-agregar', type: 'button', 'data-id': 'tour:' + t.nombre });
      cta.parentNode.insertBefore(p, cta); cta.parentNode.replaceChild(b, cta);
    } else {
      var a = el('a', { class: 'btn-consultar', target: '_blank', href: 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent('¡Hola CEL! Quiero saber el precio de ' + t.nombre + '.') }, 'Consultar precio por WhatsApp');
      cta.parentNode.replaceChild(a, cta);
    }
  });

  // ── Agregar / quitar ──
  function alternar(id) {
    var i = S.items.indexOf(id);
    if (i === -1) S.items.push(id); else S.items.splice(i, 1);
    guardar(); pintarBotones(); pintarBarra(); if (panel.classList.contains('abierto')) pintarPanel();
  }
  function pintarBotones() {
    [].forEach.call(document.querySelectorAll('[data-id]'), function (b) {
      var en = S.items.indexOf(b.getAttribute('data-id')) !== -1;
      b.classList.toggle('en-viaje', en);
      b.textContent = b.closest('.vp-extra') ? (en ? '✓ Agregado' : '+ Agregar') : (en ? '✓ En tu viaje' : 'Agregar a mi viaje');
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-id]');
    if (b && cat[b.getAttribute('data-id')]) { e.preventDefault(); e.stopPropagation(); alternar(b.getAttribute('data-id')); }
  }, true);

  // ── Barra inferior ──
  var barra = el('div', { class: 'viaje-barra' });
  barra.innerHTML = '<div class="viaje-barra-info"><b></b><span></span></div><button type="button">Ver y cotizar</button>';
  document.body.appendChild(barra);
  barra.querySelector('button').addEventListener('click', abrir);
  function pintarBarra() {
    var n = S.items.length, c = calcular();
    barra.classList.toggle('visible', n > 0 && !panel.classList.contains('abierto'));
    document.body.classList.toggle('con-viaje', n > 0);
    barra.querySelector('b').textContent = 'Mi viaje · ' + n + (n === 1 ? ' elegido' : ' elegidos');
    barra.querySelector('span').textContent = 'Total estimado ' + cop(c.total);
  }

  // ── Panel ──
  var fondo = el('div', { class: 'viaje-fondo' });
  var panel = el('aside', { class: 'viaje-panel', 'aria-label': 'Mi viaje' });
  panel.innerHTML = '<div class="vp-head"><h2>Mi viaje</h2><button class="vp-cerrar" type="button" aria-label="Cerrar">×</button></div><div class="vp-body"></div><div class="vp-foot"></div>';
  document.body.appendChild(fondo); document.body.appendChild(panel);
  var body = panel.querySelector('.vp-body'), foot = panel.querySelector('.vp-foot');
  fondo.addEventListener('click', cerrar); panel.querySelector('.vp-cerrar').addEventListener('click', cerrar);
  function abrir() { pintarPanel(); panel.classList.add('abierto'); fondo.classList.add('abierto'); document.body.classList.add('panel-abierto'); pintarBarra(); }
  function cerrar() { panel.classList.remove('abierto'); fondo.classList.remove('abierto'); document.body.classList.remove('panel-abierto'); pintarBarra(); }
  window.CEL_abrirViaje = abrir;

  function campo(id, label, tipo, extra) {
    return '<div class="vp-campo" data-c="' + id + '"><label for="vp-' + id + '">' + label + '</label>' +
      (tipo === 'textarea' ? '<textarea id="vp-' + id + '" ' + (extra || '') + '>' + esc(S[id]) + '</textarea>'
        : '<input id="vp-' + id + '" type="' + tipo + '" value="' + esc(S[id]) + '" ' + (extra || '') + '>') + '</div>';
  }
  function stepper(id, label, min) {
    return '<div class="vp-campo"><label>' + label + '</label><div class="vp-stepper" data-s="' + id + '" data-min="' + min + '">' +
      '<button type="button" data-d="-1" aria-label="Menos">−</button><span>' + S[id] + '</span><button type="button" data-d="1" aria-label="Más">+</button></div></div>';
  }

  function pintarPanel() {
    var c = calcular();
    var lista = c.lineas.length ? c.lineas.map(function (l) {
      return '<div class="vp-item"><div class="vp-item-info"><b>' + esc(l.nombre) + '</b><span>' + esc(l.detalle) + (l.desde ? ' · desde' : '') + '</span></div>' +
        '<div class="vp-item-monto">' + cop(l.subtotal) + '</div><button class="vp-quitar" type="button" data-quitar="' + esc(l.id) + '" aria-label="Quitar">×</button></div>';
    }).join('') : '<p class="vp-vacio">Todavía no eliges nada. Mira los planes o los tours y toca "Agregar a mi viaje".</p>';
    var extras = D.extras.map(function (x) {
      return '<div class="vp-extra"><div class="vp-extra-info"><b>' + esc(x.nombre) + '</b><span>' + esc(x.nota || '') + ' · ' + cop(x.precio) + (x.unidad === 'pareja' ? ' la pareja' : ' por persona') + '</span></div>' +
        '<button type="button" data-id="tour:' + esc(x.nombre) + '"></button></div>';
    }).join('');
    body.innerHTML =
      '<div class="vp-sec"><h3>Lo que elegiste</h3>' + lista +
      '<details class="vp-extras" style="margin-top:10px"><summary>+ Sumar otras experiencias</summary>' + extras + '</details></div>' +
      '<div class="vp-sec"><h3>¿Cuándo y cuántos?</h3><div class="vp-fila">' + campo('llegada', 'Llegada', 'date') + campo('salida', 'Salida', 'date') + '</div>' +
      '<div class="vp-fila">' + stepper('adultos', 'Adultos', 1) + stepper('ninos', 'Niños', 0) + '</div>' +
      (S.ninos > 0 ? campo('edades', 'Edades de los niños', 'text', 'placeholder="Ej: 4 y 9 años"') : '') + '</div>' +
      '<div class="vp-total"><div class="vp-total-linea"><span>Total estimado</span><b>' + cop(c.total) + '</b></div>' +
      '<div class="vp-total-clp">≈ ' + clp(c.total) + '*</div>' +
      '<ul class="vp-notas">' + c.notas.map(function (n) { return '<li' + (n.alerta ? ' class="alerta"' : '') + '>' + esc(n.t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="vp-sec" style="border-bottom:none"><h3>Tus datos</h3>' +
      campo('nombre', 'Nombre', 'text', 'autocomplete="name" placeholder="Tu nombre"') +
      campo('whatsapp', 'WhatsApp', 'tel', 'autocomplete="tel" placeholder="+56 9 1234 5678"') +
      campo('correo', 'Correo (opcional)', 'email', 'autocomplete="email" placeholder="tucorreo@ejemplo.com"') +
      campo('comentario', '¿Algo que debamos saber? (opcional)', 'textarea', 'placeholder="Celebración, alguien que no nada, hotel donde se quedan…"') + '</div>';
    foot.innerHTML = '<button class="vp-enviar" type="button"' + (c.lineas.length ? '' : ' disabled') + '>Pedir mi reserva</button>' +
      '<p class="vp-legal">Sin pago ahora. Te confirmamos disponibilidad por WhatsApp antes de cobrar. <a href="condiciones.html" target="_blank">Condiciones</a> · <a href="condiciones.html#privacidad" target="_blank">Privacidad</a></p>';
    foot.querySelector('.vp-enviar').addEventListener('click', enviar);
    pintarBotones();
  }

  panel.addEventListener('input', function (e) {
    var m = e.target.id && e.target.id.match(/^vp-(.+)$/);
    if (m && m[1] in S) { S[m[1]] = e.target.value; guardar(); var cc = e.target.closest('.vp-campo'); if (cc) cc.classList.remove('error'); }
  });
  panel.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quitar]');
    if (q) { alternar(q.getAttribute('data-quitar')); return; }
    var s = e.target.closest('.vp-stepper button');
    if (s) {
      var st = s.parentNode, k = st.getAttribute('data-s');
      S[k] = Math.max(+st.getAttribute('data-min'), Math.min(30, S[k] + (+s.getAttribute('data-d'))));
      guardar(); var y = body.scrollTop; pintarPanel(); body.scrollTop = y; pintarBarra();
    }
  });

  // ── Envío ──
  function origen() {
    var q = new URLSearchParams(location.search), o = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) { if (q.get(k)) o.push(k.replace('utm_', '') + '=' + q.get(k)); });
    return o.join(' · ') || (document.referrer ? 'ref=' + document.referrer : 'directo');
  }
  function fechaCorta(f) { if (!f) return 'por definir'; var p = f.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }

  function enviar() {
    var faltan = [];
    if (!S.nombre.trim()) faltan.push('nombre');
    if (S.whatsapp.replace(/\D/g, '').length < 8) faltan.push('whatsapp');
    faltan.forEach(function (f) { var x = panel.querySelector('[data-c="' + f + '"]'); if (x) x.classList.add('error'); });
    if (faltan.length) { var p = panel.querySelector('[data-c="' + faltan[0] + '"] input'); if (p) p.focus(); return; }

    var c = calcular();
    var datos = {
      nombre: S.nombre.trim(), whatsapp: S.whatsapp.trim(), correo: S.correo.trim(),
      llegada: S.llegada, salida: S.salida, adultos: S.adultos, ninos: S.ninos, edades: S.edades,
      items: c.lineas.map(function (l) { return l.nombre + ' (' + l.detalle + ') ' + cop(l.subtotal); }).join('\n'),
      total: cop(c.total), totalCLP: clp(c.total),
      notas: c.notas.map(function (n) { return n.t; }).join('\n'),
      comentario: S.comentario.trim(), origen: origen()
    };
    var msg = '¡Hola CEL! Soy ' + datos.nombre + ' y quiero reservar:\n' +
      c.lineas.map(function (l) { return '• ' + l.nombre + ' (' + l.detalle + ')'; }).join('\n') +
      '\n\nLlegada: ' + fechaCorta(S.llegada) + ' · Salida: ' + fechaCorta(S.salida) +
      '\n' + S.adultos + (S.adultos === 1 ? ' adulto' : ' adultos') + (S.ninos ? ', ' + S.ninos + (S.ninos === 1 ? ' niño' : ' niños') + (S.edades ? ' (' + S.edades + ')' : '') : '') +
      '\nTotal estimado: ' + datos.total + ' COP (≈ ' + datos.totalCLP + ')' +
      (datos.comentario ? '\n\n' + datos.comentario : '');
    var wa = 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg);

    var btn = foot.querySelector('.vp-enviar'); btn.disabled = true; btn.textContent = 'Enviando…';
    if (window.gtag) window.gtag('event', 'cotizacion_enviada', { value: c.total, currency: 'COP' });
    if (window.fbq) window.fbq('track', 'Lead', { value: c.total, currency: 'COP' });
    if (window.ttq) window.ttq.track('SubmitForm', { value: c.total, currency: 'COP' });

    function listo(abrirWA) {
      body.innerHTML = '<div class="vp-ok"><div class="vp-ok-icono">✓</div><h3>¡Listo, ' + esc(datos.nombre.split(' ')[0]) + '!</h3>' +
        '<p>' + (abrirWA ? 'Te abrimos WhatsApp con tu viaje ya escrito: solo envía el mensaje.' : 'Recibimos tu viaje. Te escribimos por WhatsApp para confirmar disponibilidad y los detalles.') +
        '</p><a href="' + wa + '" target="_blank">Escribir por WhatsApp</a></div>';
      foot.innerHTML = '';
      S.items = []; guardar(); pintarBotones(); pintarBarra();
    }
    if (D.envioURL) {
      fetch(D.envioURL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(datos) })
        .then(function () { listo(false); })
        .catch(function () { window.open(wa, '_blank'); listo(true); });
    } else {
      window.open(wa, '_blank'); listo(true);
    }
  }

  pintarBotones();
  pintarBarra();
})();
