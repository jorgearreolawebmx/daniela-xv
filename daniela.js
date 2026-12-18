/* =====================================================================
   DANIELA · MIS XV AÑOS — secciones de la invitación sobre la exportación
   de Weddit Studio. La portada (sobre, foto, logo y cuenta regresiva) es
   de Weddit; aquí se agregan las secciones debajo.
   Estructura: Nicole y Abril y Ricardo. Fotos con la interacción de
   Romina (fotos fijas entre secciones, galería automática, zoom al entrar).
   Datos editables: daniela-config.js
   ===================================================================== */
(function () {
  'use strict';

  var C = window.DANIELA || {};
  var R = 'assets/web/recursos/';
  var RV = '?v=8';   /* súbelo si cambias una imagen de recursos */
  var G = 'assets/web/galeria/';
  var doc = document;
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  /* íconos de trazo fino (sin glifos de texto) */
  var ICONO = {
    salir: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4.5 3H9v4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    izq: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    der: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cerrar: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
  };

  /* ---------- invitado del enlace: ?invitado=Familia%20López ---------- */
  var q = new URLSearchParams(window.location.search);
  var invitado = (q.get('invitado') || q.get('n') || '').replace(/\s+/g, ' ').trim().slice(0, 60);

  /* ---------- piezas ---------- */
  function img(src, clase, alt, extra) {
    return '<img class="' + (clase || '') + '" src="' + src + '" alt="' + esc(alt || '') + '"' +
      (alt ? '' : ' aria-hidden="true"') + ' loading="lazy" decoding="async"' + (extra || '') + '>';
  }
  function titulo(t) {
    return '<h2 class="dx-h2">' + esc(t) + '</h2>';
  }
  function boton(texto, extra, clase) {
    return '<a class="dx-btn ' + (clase || '') + '" ' + extra + '><span>' + esc(texto) + '</span>' + ICONO.salir + '</a>';
  }
  function ventana(src) {
    return src ? '<div class="dx-ventana" aria-hidden="true"><img src="' + esc(src) + '" alt="" decoding="async"></div>' : '';
  }
  function nombres(lista) {
    lista = lista || [];
    return '<div class="dx-nombres' + (lista.length === 1 ? ' dx-nombres-uno' : '') + '">' + lista.map(function (p) {
      return '<div><p class="dx-rol">' + esc(p.rol) + '</p><p class="dx-nombre">' + esc(p.nombre) + '</p></div>';
    }).join('') + '</div>';
  }
  function lugar(tipo, arte, d) {
    d = d || {};
    return '<div class="dx-lugar">' +
      '<div class="dx-lugar-arte" data-zoom="-0.16">' + img(R + arte + '.webp', '') + '</div>' +
      '<h3>' + esc(tipo) + '</h3>' +
      '<p class="dx-sitio">' + esc(d.lugar) + '</p>' +
      '<p class="dx-hora">' + esc(d.hora) + '</p>' +
      '<p class="dx-dir">' + esc(d.direccion) + '</p>' +
      (d.mapa ? boton('Ver ubicación', 'href="' + esc(d.mapa) + '" target="_blank" rel="noopener"') : '') +
      '</div>';
  }

  /* ---------- secciones ---------- */
  function html() {
    var V = C.ventanas || [];
    var FO = C.fotografo || {};

    var programa = (C.programa || []).map(function (e, i) {
      return '<li class="dx-paso ' + (i % 2 ? 'dx-der' : 'dx-izq') + '">' +
        '<span class="dx-paso-marca">' + img(R + 'sello.webp' + RV, '') + '</span>' +
        '<div class="dx-paso-txt"><span class="dx-paso-hora">' + esc(e.hora) + '</span><h3>' + esc(e.titulo) + '</h3>' +
        (e.texto ? '<p>' + esc(e.texto) + '</p>' : '') + '</div>' +
        '</li>';
    }).join('');

    var maxP = clamp(parseInt(C.maxPersonas, 10) || 6, 1, 20);
    var opciones = '';
    for (var k = 1; k <= maxP; k++) opciones += '<option value="' + k + '">' + k + (k === 1 ? ' persona' : ' personas') + '</option>';

    var F = C.fechaRasca || {};
    var sellos = [['dia', F.dia, 'Día'], ['mes', F.mes, 'Mes'], ['anio', F.anio, 'Año']].map(function (p) {
      return '<div class="dx-rasca-item">' +
        '<div class="dx-rasca-sello">' +
          '<span class="dx-rasca-valor dx-rasca-' + p[0] + '">' + esc(p[1]) + '</span>' +
          '<canvas class="dx-rasca-capa" role="button" tabindex="0" aria-label="Raspa el sello para descubrir el ' + p[2].toLowerCase() + '"></canvas>' +
        '</div>' +
        '<small>' + p[2] + '</small>' +
      '</div>';
    }).join('');

    return '' +
    /* 0. Rasca y revela la fecha (sellos de cera, como Abril y Ricardo) */
    '<section class="dx-sec dx-rasca" id="dx-rasca">' +
      '<div class="dx-tarjeta dx-rev">' +
        titulo('Descubre la fecha') +
        '<p class="dx-para">Raspa cada sello con tu dedo.</p>' +
        '<div class="dx-rasca-fila">' + sellos + '</div>' +
        '<p class="dx-rasca-final" aria-live="polite"></p>' +
      '</div>' +
    '</section>' +

    /* 1. Bienvenida: carta dentro del sobre (como Abril y Ricardo) */
    '<section class="dx-sec dx-bienvenida" id="dx-bienvenida">' +
      '<div class="dx-sobre dx-rev">' +
        img(R + 'sobre.webp' + RV, 'dx-sobre-arte', 'Sobre rosa con una carta abierta') +
        '<div class="dx-carta">' +
          '<h2 class="dx-carta-titulo">Mis XV años</h2>' +
          '<p>' + esc(C.bienvenida) + '</p>' +
          '<p class="dx-firma">Con cariño, ' + esc(C.nombre || 'Daniela') + '</p>' +
        '</div>' +
      '</div>' +
    '</section>' +

    ventana(V[3]) +

    /* 2. Familia (como Nicole) */
    '<section class="dx-sec dx-familia" id="dx-familia">' +
      '<div class="dx-tarjeta dx-rev">' +
        '<p class="dx-texto dx-intro">Con la bendición de Dios y el amor de</p>' +
        '<div class="dx-familia-icono" data-zoom="-0.14">' + img(R + 'padres.webp' + RV, '') + '</div>' +
        titulo('Mis papás') +
        nombres(C.papas) +
        img(R + 'orn-loto.webp' + RV, 'dx-orn dx-orn-sep') +
        '<p class="dx-texto dx-intro">Y el acompañamiento de</p>' +
        titulo('Mis padrinos') +
        nombres(C.padrinos) +
      '</div>' +
    '</section>' +

    ventana(V[0]) +

    /* 3. La celebración (como Nicole y Abril) */
    '<section class="dx-sec dx-lugares" id="dx-lugares">' +
      '<div class="dx-tarjeta dx-rev">' +
        titulo('La celebración') +
        '<p class="dx-fecha dx-fecha-top">' + esc(C.fechaTexto) + '</p>' +
        lugar('Ceremonia religiosa', 'iglesia', C.ceremonia) +
        img(R + 'orn-loto.webp' + RV, 'dx-orn dx-orn-sep') +
        lugar('Recepción', 'banquete', C.recepcion) +
      '</div>' +
    '</section>' +

    /* 4. Programa (línea central como Nicole y Abril) */
    '<section class="dx-sec dx-programa" id="dx-programa">' +
      '<div class="dx-tarjeta dx-rev">' +
        titulo('Programa') +
        '<p class="dx-texto">Estos son los momentos que compartiremos.</p>' +
        '<ol class="dx-linea">' + programa + '</ol>' +
      '</div>' +
    '</section>' +

    ventana(V[1]) +

    /* 5. Código de vestimenta (como Abril) */
    '<section class="dx-sec dx-vestimenta" id="dx-vestimenta">' +
      '<img class="dx-vestimenta-guia dx-rev-zoom" src="' + R + 'vestimenta.webp' + RV + '" alt="Código de vestimenta de etiqueta: damas, vestido largo o de cóctel formal; caballeros, traje de etiqueta o traje formal." loading="lazy" decoding="async">' +
      (C.vestimentaNota ? '<div class="dx-placa dx-rev"><p class="dx-placa-txt">' + esc(C.vestimentaNota) + '</p></div>' : '') +
    '</section>' +

    ventana(V[4]) +

    /* 6. Mi galería: las fotos cambian solas dentro del marco de flores */
    '<section class="dx-sec dx-galeria" id="dx-galeria">' +
      '<div class="dx-placa dx-placa-titulo dx-rev"><h2 class="dx-h2">Mi galería</h2></div>' +
      '<figure class="dx-marco-foto dx-rev-zoom" aria-label="Galería de fotos de Daniela">' +
        '<span class="dx-marco-ventana">' + (C.retratos || []).map(function (n, i) {
          return '<img class="dx-marco-slide' + (i ? '' : ' is-activa') + '" src="' + G + 'mini/' + esc(n) + '.webp" alt="Daniela, foto ' + (i + 1) + '"' +
            (i ? ' loading="lazy"' : '') + ' decoding="async">';
        }).join('') + '</span>' +
        img(R + 'marco.webp' + RV, 'dx-marco') +
        '<button class="dx-marco-abrir" type="button" aria-label="Ver esta foto en grande"></button>' +
      '</figure>' +
      '<div class="dx-marco-puntos" aria-hidden="true"></div>' +
      '<p class="dx-placa dx-placa-ayuda dx-rev">Toca la foto para verla en grande</p>' +
    '</section>' +

    /* 7. Mesa de regalos (como Abril y Ricardo) */
    '<section class="dx-sec dx-regalos" id="dx-regalos">' +
      '<div class="dx-tarjeta dx-rev">' +
        '<div class="dx-regalo-arte" data-zoom="-0.16">' + img(R + 'regalo.webp' + RV, '') + '</div>' +
        titulo('Mesa de regalos') +
        '<p class="dx-texto">' + esc(C.regalosTexto) + '</p>' +
        '<div class="dx-tiendas">' +
          (C.amazonUrl ? boton('Amazon', 'href="' + esc(C.amazonUrl) + '" target="_blank" rel="noopener"') : '') +
          (C.liverpoolUrl ? boton('Liverpool', 'href="' + esc(C.liverpoolUrl) + '" target="_blank" rel="noopener"') : '') +
        '</div>' +
        (C.lluviaSobres ? '<p class="dx-texto dx-nota-sobres">' + esc(C.lluviaSobres) + '</p>' : '') +
      '</div>' +
    '</section>' +

    ventana(V[5]) +

    /* 8. Confirmación (estilo Abril y Ricardo) */
    '<section class="dx-sec dx-rsvp" id="confirmacion">' +
      '<div class="dx-tarjeta dx-rev">' +
        titulo('Confirma tu asistencia') +
        '<p class="dx-texto">Será un honor contar contigo. Confírmame ' +
          (C.confirmarAntesDe ? 'antes del ' + esc(C.confirmarAntesDe) : 'lo antes posible') + '.</p>' +
        '<div class="dx-switch-fila">' +
          '<span class="dx-switch-label dx-label-no">NO PODRÉ</span>' +
          '<button class="dx-switch" id="dx-switch" type="button" role="switch" aria-checked="true" aria-label="Cambiar respuesta: actualmente sí asistiré">' +
            '<img class="dx-switch-barra" src="' + R + 'rsvp-barra.webp' + RV + '\" alt="" aria-hidden="true" draggable="false">' +
            '<img class="dx-switch-perilla" src="' + R + 'rsvp-perilla.webp' + RV + '\" alt="" aria-hidden="true" draggable="false">' +
          '</button>' +
          '<span class="dx-switch-label dx-label-si is-activo">SÍ, ASISTIRÉ</span>' +
        '</div>' +
        '<p class="dx-switch-ayuda">Desliza o toca para cambiar tu respuesta</p>' +
        '<p class="dx-switch-msg" id="dx-switch-msg" aria-live="polite">¡Qué alegría! Te espero.</p>' +
        '<form class="dx-form" id="dx-form" novalidate>' +
          '<label for="dx-nombre">TU NOMBRE</label>' +
          '<input id="dx-nombre" name="nombre" type="text" autocomplete="name" maxlength="80" placeholder="Escribe tu nombre completo" required value="' + esc(invitado) + '">' +
          '<div class="dx-campo-personas" id="dx-campo-personas">' +
            '<label for="dx-personas">¿CUÁNTAS PERSONAS ASISTIRÁN?</label>' +
            '<select id="dx-personas" name="personas">' + opciones + '</select>' +
          '</div>' +
          '<label for="dx-mensaje">UN MENSAJE PARA DANIELA <small>(opcional)</small></label>' +
          '<textarea id="dx-mensaje" name="mensaje" rows="3" maxlength="250" placeholder="Escribe unas palabras"></textarea>' +
          '<span class="dx-contador" id="dx-contador">0/250</span>' +
          '<div class="dx-enviar"><button class="dx-btn" type="submit"><span>Enviar respuesta</span>' + ICONO.salir + '</button></div>' +
          '<p class="dx-privacidad">' + img(R + 'whatsapp.webp' + RV, '') + 'Tu respuesta se enviará por WhatsApp.</p>' +
        '</form>' +
      '</div>' +
    '</section>' +

    /* 9. Fotos de la fiesta (como Abril y Ricardo) */
    '<section class="dx-sec dx-fiesta" id="dx-fiesta">' +
      '<div class="dx-tarjeta dx-rev">' +
        '<div class="dx-camara" data-zoom="-0.16">' + img(R + 'camara.webp' + RV, '') + '</div>' +
        titulo('Las fotos de la fiesta') +
        '<p class="dx-texto">Comparte las fotos que tomes durante la fiesta y guardemos juntos cada recuerdo.</p>' +
        boton('Subir fotos', 'href="#" id="dx-album-btn"') +
        '<p class="dx-aviso" id="dx-album-aviso" role="status" aria-live="polite"></p>' +
      '</div>' +
    '</section>' +

    ventana(V[2]) +

    /* 10. Cierre */
    '<section class="dx-sec dx-cierre" id="dx-cierre">' +
      '<div class="dx-tarjeta dx-rev">' +
        '<img class="dx-cierre-logo" src="' + R + 'logo-daniela-rosa.svg' + RV + '\" alt="Daniela · Mis XV años">' +
        '<p class="dx-cierre-frase">' + esc(C.cierre) + '</p>' +
        '<button class="dx-sello" id="dx-sello" type="button" aria-label="Volver al sobre cerrado"><img src="' + R + 'sello.webp' + RV + '\" alt=""></button>' +
        '<p class="dx-sello-txt">Volver al inicio</p>' +
      '</div>' +
    '</section>' +

    /* 11. Crédito del fotógrafo */
    '<section class="dx-sec dx-fotografo" id="dx-fotografo">' +
      '<div class="dx-tarjeta dx-rev">' +
        '<button class="dx-desplegar" id="dx-desplegar" type="button" aria-expanded="false" aria-controls="dx-cotizar-panel">' +
          '<span class="dx-desplegar-t">¿Te gustó esta invitación y las fotos?</span>' +
          '<span class="dx-desplegar-pista">Toca aquí<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</button>' +
        '<div class="dx-panel" id="dx-cotizar-panel"><div class="dx-panel-in">' +
        '<img class="dx-fotografo-logo" src="assets/web/logo-fotografo.png" alt="Alberto Hernández, fotógrafo" loading="lazy" decoding="async">' +
        '<div class="dx-cotiza">' +
          '<h3>¿Qué quieres cotizar?</h3>' +
          '<div class="dx-opciones" role="group" aria-label="Qué quieres cotizar">' +
            '<button type="button" class="dx-opcion is-on" data-op="fotos" aria-pressed="true"><i aria-hidden="true"></i><span>Sesión de fotos</span></button>' +
            '<button type="button" class="dx-opcion is-on" data-op="invitacion" aria-pressed="true"><i aria-hidden="true"></i><span>Invitación digital</span></button>' +
          '</div>' +
                    '<p class="dx-envia">Envía tu cotización por WhatsApp</p>' +
          boton('WhatsApp', 'id="dx-cotizar-wa" href="https://wa.me/' + esc(FO.whatsapp) + '" target="_blank" rel="noopener"') +
          '<p class="dx-telefono"><a href="tel:+' + esc(FO.whatsapp) + '">' + esc(FO.telefono) + '</a></p>' +
          boton('Sitio web', 'href="' + esc(FO.web) + '" target="_blank" rel="noopener"') +
          boton('Instagram', 'href="' + esc(FO.instagram) + '" target="_blank" rel="noopener"') +
          boton('Facebook', 'href="' + esc(FO.facebook) + '" target="_blank" rel="noopener"') +
        '</div>' +
        '</div></div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- galería dentro del marco de flores ---------- */
  function iniciarMarco(raiz) {
    var fig = raiz.querySelector('.dx-marco-foto');
    if (!fig) return;
    var slides = fig.querySelectorAll('.dx-marco-slide');
    var puntos = raiz.querySelector('.dx-marco-puntos');
    var lista = C.retratos || [];
    if (!slides.length) return;
    for (var i = 0; i < slides.length; i++) puntos.appendChild(doc.createElement('span'));
    var actual = 0, visible = false, pausaHasta = 0;
    function mostrar(n) {
      n = (n + slides.length) % slides.length;
      slides[actual].classList.remove('is-activa');
      actual = n;
      // reinicia el acercamiento lento de la foto que entra
      slides[actual].classList.remove('is-activa'); void slides[actual].offsetWidth;
      slides[actual].classList.add('is-activa');
      for (var k = 0; k < puntos.children.length; k++) puntos.children[k].classList.toggle('is-activo', k === actual);
    }
    mostrar(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.3 }).observe(fig);
    } else { visible = true; }
    if (!reducir) {
      setInterval(function () {
        if (!visible || doc.hidden || Date.now() < pausaHasta || doc.querySelector('.dx-grande')) return;
        mostrar(actual + 1);
      }, 4200);
    }
    var x0 = null;
    fig.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    fig.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var d = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(d) > 40) { pausaHasta = Date.now() + 8000; mostrar(actual + (d < 0 ? 1 : -1)); fig.dataset.deslizo = '1'; }
    });
    fig.querySelector('.dx-marco-abrir').addEventListener('click', function () {
      if (fig.dataset.deslizo) { delete fig.dataset.deslizo; return; }
      pausaHasta = Date.now() + 8000;
      abrirGrande(0, lista.map(function (n) { return G + n + '.webp'; }), actual);
    });
  }

  /* ---------- foto en grande ---------- */
  function abrirGrande(desde, fuentes, inicio) {
    var lista = fuentes || [];
    var i = fuentes ? (inicio || 0) : desde;
    var capa = doc.createElement('div');
    capa.className = 'dx-grande';
    capa.setAttribute('role', 'dialog');
    capa.setAttribute('aria-modal', 'true');
    capa.setAttribute('aria-label', 'Foto en grande');
    capa.innerHTML = '<img alt="">' +
      '<button class="dx-grande-cerrar" type="button" aria-label="Cerrar">' + ICONO.cerrar + '</button>' +
      '<button class="dx-flecha dx-prev" type="button" aria-label="Foto anterior">' + ICONO.izq + '</button>' +
      '<button class="dx-flecha dx-next" type="button" aria-label="Foto siguiente">' + ICONO.der + '</button>' +
      '<span class="dx-grande-num"></span>';
    var im = capa.querySelector('img'), num = capa.querySelector('.dx-grande-num');
    function pintar() {
      im.src = lista[i];
      im.alt = 'Daniela, foto ' + (i + 1);
      num.textContent = (i + 1) + ' / ' + lista.length;
    }
    function mover(d) { i = (i + d + lista.length) % lista.length; pintar(); }
    function cerrar() {
      doc.removeEventListener('keydown', teclas);
      capa.classList.remove('is-visible');
      setTimeout(function () { capa.remove(); }, 250);
      doc.body.classList.remove('dx-sin-scroll');
    }
    function teclas(e) {
      if (e.key === 'Escape') cerrar();
      else if (e.key === 'ArrowLeft') mover(-1);
      else if (e.key === 'ArrowRight') mover(1);
    }
    capa.querySelector('.dx-grande-cerrar').addEventListener('click', cerrar);
    capa.querySelector('.dx-prev').addEventListener('click', function () { mover(-1); });
    capa.querySelector('.dx-next').addEventListener('click', function () { mover(1); });
    capa.addEventListener('click', function (e) { if (e.target === capa) cerrar(); });
    var x0 = null;
    capa.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    capa.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) mover(dx < 0 ? 1 : -1);
    });
    doc.addEventListener('keydown', teclas);
    pintar();
    doc.body.appendChild(capa);
    doc.body.classList.add('dx-sin-scroll');
    requestAnimationFrame(function () { capa.classList.add('is-visible'); capa.querySelector('.dx-grande-cerrar').focus(); });
  }

  /* ---------- confirmación: interruptor deslizable + WhatsApp ---------- */
  function iniciarRsvp() {
    var sw = doc.getElementById('dx-switch');
    var perilla = sw.querySelector('.dx-switch-perilla');
    var msg = doc.getElementById('dx-switch-msg');
    var labelNo = doc.querySelector('.dx-label-no'), labelSi = doc.querySelector('.dx-label-si');
    var campoPersonas = doc.getElementById('dx-campo-personas');
    var form = doc.getElementById('dx-form');
    var nombre = doc.getElementById('dx-nombre');
    var personas = doc.getElementById('dx-personas');
    var mensaje = doc.getElementById('dx-mensaje');
    var contador = doc.getElementById('dx-contador');
    var asistira = true;

    function limites() {
      // Mismas posiciones que en daniela.css (la perilla se queda dentro de la barra, sin tapar las flores).
      var w = sw.clientWidth, k = perilla.offsetWidth, m = Math.round(w * 0.113);
      return { min: m, max: w - k - m };
    }
    function pintar(animar) {
      sw.classList.toggle('is-no', !asistira);
      perilla.style.transition = animar ? '' : 'none';
      perilla.style.transform = '';
      sw.setAttribute('aria-checked', asistira ? 'true' : 'false');
      sw.setAttribute('aria-label', 'Cambiar respuesta: actualmente ' + (asistira ? 'sí asistiré' : 'no podré asistir'));
      labelNo.classList.toggle('is-activo', !asistira);
      labelSi.classList.toggle('is-activo', asistira);
      campoPersonas.hidden = !asistira;
      msg.classList.remove('is-cambio'); void msg.offsetWidth;
      msg.textContent = asistira ? '¡Qué alegría! Te espero.' : 'Gracias por avisarme.';
      msg.classList.add('is-cambio');
    }

    // Arrastre con el dedo o el ratón; un toque sin arrastre cambia la respuesta.
    var arrastre = null;
    sw.addEventListener('pointerdown', function (e) {
      var l = limites();
      arrastre = { x: e.clientX, base: asistira ? l.max : l.min, l: l, movio: false };
      try { sw.setPointerCapture(e.pointerId); } catch (err) { /* sin captura */ }
    });
    sw.addEventListener('pointermove', function (e) {
      if (!arrastre) return;
      var d = e.clientX - arrastre.x;
      if (Math.abs(d) > 4) arrastre.movio = true;
      if (!arrastre.movio) return;
      var x = clamp(arrastre.base + d, arrastre.l.min, arrastre.l.max);
      perilla.style.transition = 'none';
      perilla.style.transform = 'translateX(' + x + 'px)';
      arrastre.pos = x;
    });
    function soltar() {
      if (!arrastre) return;
      var a = arrastre; arrastre = null;
      if (a.movio) {
        asistira = (a.pos || 0) > (a.l.min + a.l.max) / 2;
        sw.dataset.recienArrastrado = '1';
        setTimeout(function () { delete sw.dataset.recienArrastrado; }, 60);
        requestAnimationFrame(function () { pintar(true); });
      }
    }
    sw.addEventListener('pointerup', soltar);
    sw.addEventListener('pointercancel', soltar);
    sw.addEventListener('click', function (e) {
      e.preventDefault();
      if (sw.dataset.recienArrastrado) return;
      asistira = !asistira;
      pintar(true);
    });
    sw.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' && asistira) { asistira = false; pintar(true); }
      if (e.key === 'ArrowRight' && !asistira) { asistira = true; pintar(true); }
    });
    pintar(false);

    mensaje.addEventListener('input', function () { contador.textContent = mensaje.value.length + '/250'; });
    nombre.addEventListener('input', function () { nombre.setCustomValidity(''); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = nombre.value.replace(/\s+/g, ' ').trim();
      if (n.length < 2) {
        nombre.setCustomValidity('Escribe tu nombre completo para enviar la respuesta.');
        nombre.reportValidity();
        nombre.focus();
        return;
      }
      var lineas = ['Hola, soy ' + n + '.'];
      if (asistira) {
        var p = parseInt(personas.value, 10) || 1;
        lineas.push('¡Sí asistiré a los XV años de ' + (C.nombre || 'Daniela') + '! (' + C.fechaTexto + ').');
        lineas.push('Confirmo ' + p + (p === 1 ? ' persona.' : ' personas.'));
      } else {
        lineas.push('Lamentablemente no podré asistir a los XV años de ' + (C.nombre || 'Daniela') + '.');
      }
      var extra = mensaje.value.trim();
      if (extra) lineas.push('Mensaje: ' + extra);
      var url = 'https://wa.me/' + (C.whatsapp || '529613805924') + '?text=' + encodeURIComponent(lineas.join('\n'));
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else window.location.href = url;
    });
  }

  /* ---------- álbum ---------- */
  function iniciarAlbum() {
    var b = doc.getElementById('dx-album-btn'), aviso = doc.getElementById('dx-album-aviso');
    if (C.albumUrl) { b.href = C.albumUrl; b.target = '_blank'; b.rel = 'noopener'; return; }
    b.addEventListener('click', function (e) {
      e.preventDefault();
      aviso.textContent = 'El álbum se abrirá el día de la fiesta.';
    });
  }

  /* ---------- música (solo si hay canción en la configuración) ---------- */
  function iniciarMusica() {
    if (!C.musica) return;
    var audio = new Audio(C.musica);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.85;
    var b = doc.createElement('button');
    b.type = 'button';
    b.className = 'dx-musica';
    b.setAttribute('aria-label', 'Reproducir música');
    b.innerHTML = '<span class="dx-musica-barras" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<svg class="dx-musica-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
    doc.body.appendChild(b);
    function estado() {
      var on = !audio.paused;
      b.classList.toggle('is-sonando', on);
      b.setAttribute('aria-label', on ? 'Pausar música' : 'Reproducir música');
    }
    var pausada = false;   /* si la invitada la pausa, no vuelve a sonar sola */
    function tocar() {
      if (pausada) return;
      var pr = audio.play(); if (pr && pr.catch) pr.catch(function () {});
    }
    b.addEventListener('click', function () {
      if (audio.paused) { pausada = false; tocar(); } else { pausada = true; audio.pause(); }
    });
    audio.addEventListener('play', estado);
    audio.addEventListener('pause', estado);
    /* suena al abrir el sobre; si se entra directo a la invitación, con el primer toque (el navegador lo exige) */
    doc.addEventListener('wedditstudio:open', tocar);
    function primerToque(ev) {
      doc.removeEventListener('pointerdown', primerToque, true);
      doc.removeEventListener('keydown', primerToque, true);
      if (b.contains(ev.target)) return;                    /* el botón ya se encarga */
      if (audio.paused && doc.body.classList.contains('iv-opened')) tocar();
    }
    doc.addEventListener('pointerdown', primerToque, true);
    doc.addEventListener('keydown', primerToque, true);
    /* en segundo plano se pausa y al volver sigue */
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) { if (!audio.paused) { audio.pause(); b.dataset.reanudar = '1'; } }
      else if (b.dataset.reanudar) { delete b.dataset.reanudar; pausada = false; tocar(); }
    });
  }

  /* ---------- sobre de entrada: se abre tocando el sello; «Saltar intro» centrado ---------- */
  var SELLO_INTRO = { x: 0.498, y: 0.522, d: 0.29 };   /* centro y diámetro del sello, relativos al video del sobre */
  function iniciarIntro() {
    var host = doc.getElementById('iv-intro');
    if (!host || doc.body.classList.contains('iv-no-intro')) return;
    var video = host.querySelector('video');
    var api = window.WedditStudio;

    var sello = doc.createElement('button');
    sello.type = 'button';
    sello.className = 'dx-intro-sello';
    sello.setAttribute('aria-label', 'Abrir el sobre');
    var guia = doc.createElement('div');
    guia.className = 'dx-intro-guia';
    var logo = doc.createElement('img');
    logo.className = 'dx-intro-logo';
    logo.src = R + 'logo-daniela-intro.svg' + RV;
    logo.alt = 'Daniela · Mis XV años';
    host.appendChild(logo);
    host.appendChild(sello);
    host.appendChild(guia);

    /* el botón «Saltar intro» de Weddit se acomoda junto a la pista, todo centrado */
    function moverSaltar() {
      var saltar = host.querySelector('.iv-intro-skip');
      if (saltar && saltar.parentNode !== guia) guia.appendChild(saltar);
      return !!saltar;
    }
    if (!moverSaltar()) setTimeout(moverSaltar, 300);

    function colocar() {
      var ref = (video || host).getBoundingClientRect(), base = host.getBoundingClientRect();
      var d = ref.width * SELLO_INTRO.d;
      var cx = ref.left - base.left + ref.width * SELLO_INTRO.x;
      var cy = ref.top - base.top + ref.height * SELLO_INTRO.y;
      sello.style.width = sello.style.height = d + 'px';
      sello.style.left = (cx - d / 2) + 'px';
      sello.style.top = (cy - d / 2) + 'px';
      logo.style.bottom = (base.height - (cy - d / 2 - 118)) + 'px';
    }
    colocar();
    window.addEventListener('resize', colocar);
    if (video) video.addEventListener('loadedmetadata', colocar);
    /* Weddit acomoda el video después de cargar: se reajusta al cambiar su tamaño y durante los primeros segundos */
    if (video && 'ResizeObserver' in window) new ResizeObserver(colocar).observe(video);
    /* Weddit mueve el video con transform al cambiar la ventana: se vigila su caja mientras el sobre está cerrado */
    var ultima = '';
    var vigila = setInterval(function () {
      if (doc.body.classList.contains('iv-opened')) { clearInterval(vigila); return; }
      var r = (video || host).getBoundingClientRect(), k = [r.left, r.top, r.width, r.height].map(Math.round).join();
      if (k !== ultima) { ultima = k; colocar(); }
    }, 120);

    /* solo el sello abre: los toques en el resto del sobre no hacen nada */
    host.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t && t.closest && t.closest('.iv-intro-skip')) return;          /* «Saltar intro» sigue funcionando */
      ev.stopPropagation(); ev.preventDefault();
      if (t && t.closest && t.closest('.dx-intro-sello') && api && api.open) {
        doc.body.classList.add('dx-intro-abriendo');
        api.open();
      }
    }, true);
  }

  /* el sello final regresa al sobre cerrado (sin ?vista, conservando el invitado) */
  function volverAlSobre() {
    var p = new URLSearchParams(window.location.search);
    p.delete('vista');
    var qs = p.toString();
    try { sessionStorage.setItem('dx-arriba', '1'); } catch (_) {}
    window.location.href = window.location.pathname + (qs ? '?' + qs : '');
  }

  /* ---------- portada: fotos alternas con acercamiento / alejamiento ---------- */
  function iniciarPortada(intento) {
    var fotos = C.portadas || [];
    if (fotos.length < 2) return;
    var obj = doc.querySelector('#iv-content .iv-image');
    var base = obj && obj.querySelector('img');
    if (!base) {                       /* Weddit aún no pinta la portada */
      if ((intento || 0) < 40) setTimeout(function () { iniciarPortada((intento || 0) + 1); }, 250);
      return;
    }
    obj.classList.add('dx-portada');
    base.classList.add('dx-portada-foto', 'is-activa', 'dx-acerca');
    var capas = [base];
    for (var i = 1; i < fotos.length; i++) {
      var im = doc.createElement('img');
      im.className = 'dx-portada-foto';
      im.alt = '';
      im.setAttribute('aria-hidden', 'true');
      im.decoding = 'async';
      im.setAttribute('data-src', fotos[i]);
      obj.appendChild(im);
      capas.push(im);
    }
    function cargar(im) { if (!im.getAttribute('src')) im.src = im.getAttribute('data-src'); }
    setTimeout(function () { cargar(capas[1]); }, 1200);   /* la siguiente se baja sin estorbar la carga inicial */

    var actual = 0, visible = true;
    var ms = Math.max(4, parseFloat(C.portadaSegundos) || 6) * 1000;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.05 }).observe(obj);
    }
    function siguiente() {
      var n = (actual + 1) % capas.length;
      var sig = capas[n], prev = capas[actual];
      cargar(sig);
      if (!sig.complete || !sig.naturalWidth) return;   /* aún bajando: lo intenta en la próxima vuelta */
      cargar(capas[(n + 1) % capas.length]);
      sig.classList.remove('dx-acerca', 'dx-aleja');
      void sig.offsetWidth;                               /* reinicia el zoom */
      sig.classList.add('is-activa', n % 2 ? 'dx-aleja' : 'dx-acerca');
      prev.classList.remove('is-activa');
      prev.classList.add('is-previa');
      setTimeout(function () { prev.classList.remove('is-previa'); }, 1800);
      actual = n;
    }
    setInterval(function () { if (visible && !doc.hidden) siguiente(); }, ms);
  }

  /* ---------- rasca y revela la fecha (sellos de cera) ---------- */
  function iniciarRasca(raiz) {
    var capas = raiz.querySelectorAll('.dx-rasca-capa');
    if (!capas.length) return;
    var textura = new Image();
    textura.decoding = 'async';
    textura.src = R + 'sello.webp' + RV;
    var listos = 0;
    var final = raiz.querySelector('.dx-rasca-final');

    Array.prototype.forEach.call(capas, function (canvas) {
      var W = 300, H = 310;
      var ctx = canvas.getContext('2d');
      canvas.width = W; canvas.height = H;
      var COLS = 24, ROWS = 25, cw = W / COLS, ch = H / ROWS;
      var desgaste = new Float32Array(COLS * ROWS), enSello = new Uint8Array(COLS * ROWS), total = 0;
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
        var nx = ((c + .5) * cw - W / 2) / (W * .46), ny = ((r + .5) * ch - H / 2) / (H * .46);
        if (nx * nx + ny * ny <= 1) { enSello[r * COLS + c] = 1; total++; }
      }
      var PINCEL = 54, RADIO = PINCEL / 2;
      var activo = false, puntero = null, ultimo = null, recorrido = 0, hecho = false, mov = 0;

      function pintar() {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, W, H);
        if (textura.complete && textura.naturalWidth) {
          var e = Math.min(W / textura.naturalWidth, H / textura.naturalHeight);
          var w = textura.naturalWidth * e, h = textura.naturalHeight * e;
          ctx.drawImage(textura, (W - w) / 2, (H - h) / 2, w, h);
        } else {
          ctx.fillStyle = '#c0628f';
          ctx.beginPath(); ctx.ellipse(W / 2, H / 2, W * .46, H * .46, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
      pintar();
      if (!(textura.complete && textura.naturalWidth)) {
        textura.addEventListener('load', function () { if (!hecho && !recorrido) pintar(); }, { once: true });
      }

      function punto(ev) {
        var b = canvas.getBoundingClientRect();
        return { x: (ev.clientX - b.left) * (W / b.width), y: (ev.clientY - b.top) * (H / b.height), esc: b.width / W };
      }
      function trazo(a, b, ancho, alfa, ox, oy) {
        ctx.globalAlpha = alfa; ctx.lineWidth = ancho; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(a.x + (ox || 0), a.y + (oy || 0)); ctx.lineTo(b.x + (ox || 0), b.y + (oy || 0)); ctx.stroke();
      }
      function marcar(a, b) {
        var c0 = Math.max(0, Math.floor((Math.min(a.x, b.x) - RADIO) / cw)), c1 = Math.min(COLS - 1, Math.floor((Math.max(a.x, b.x) + RADIO) / cw));
        var r0 = Math.max(0, Math.floor((Math.min(a.y, b.y) - RADIO) / ch)), r1 = Math.min(ROWS - 1, Math.floor((Math.max(a.y, b.y) + RADIO) / ch));
        var sx = b.x - a.x, sy = b.y - a.y, l2 = sx * sx + sy * sy || 1;
        for (var r = r0; r <= r1; r++) for (var c = c0; c <= c1; c++) {
          var px = (c + .5) * cw, py = (r + .5) * ch;
          var t = clamp(((px - a.x) * sx + (py - a.y) * sy) / l2, 0, 1);
          if (Math.hypot(px - (a.x + sx * t), py - (a.y + sy * t)) <= RADIO) {
            var k = r * COLS + c; desgaste[k] = 1 - (1 - desgaste[k]) * .42;
          }
        }
      }
      function proporcion() {
        var s = 0; for (var k = 0; k < desgaste.length; k++) if (enSello[k]) s += desgaste[k];
        return total ? s / total : 0;
      }
      function raspar(a, b) {
        var d = Math.hypot(b.x - a.x, b.y - a.y);
        if (d * a.esc < 1.1) return;
        recorrido += d * a.esc;
        marcar(a, b);
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = '#000'; ctx.fillStyle = '#000';
        trazo(a, b, PINCEL, .58);
        trazo(a, b, 22, .36, 1.6, -1.2);
        trazo(a, b, 2.2, .46, -4, 3.6);
        trazo(a, b, 1.6, .35, 4.4, -3);
        ctx.restore();
      }
      function revelar() {
        if (hecho) return;
        hecho = true; activo = false;
        canvas.classList.add('is-limpio');
        canvas.setAttribute('tabindex', '-1');
        canvas.setAttribute('aria-label', 'Revelado');
        canvas.closest('.dx-rasca-item').classList.add('is-revelado');
        if (++listos === capas.length && final) {
          final.textContent = '¡Te espero el ' + (C.fechaTexto || '').replace(/^./, function (m) { return m.toLowerCase(); }) + '!';
          final.classList.add('is-visible');
        }
      }
      function revisar() { if (!hecho && recorrido >= 80 && proporcion() >= .34) revelar(); }

      canvas.addEventListener('pointerdown', function (ev) {
        if (hecho || activo) return;
        activo = true; puntero = ev.pointerId; ultimo = punto(ev);
        canvas.classList.add('is-raspando');
        try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
        ev.preventDefault();
      });
      canvas.addEventListener('pointermove', function (ev) {
        if (!activo || hecho || ev.pointerId !== puntero) return;
        var p = punto(ev); raspar(ultimo, p); ultimo = p;
        if (++mov % 6 === 0) revisar();
        ev.preventDefault();
      });
      function soltar(ev) {
        if (!activo || (ev && ev.pointerId !== puntero)) return;
        activo = false; puntero = null; ultimo = null;
        canvas.classList.remove('is-raspando');
        revisar();
      }
      canvas.addEventListener('pointerup', soltar);
      canvas.addEventListener('pointercancel', soltar);
      canvas.addEventListener('lostpointercapture', soltar);
      canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
      canvas.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); revelar(); }
      });
    });
  }

  /* ---------- aparición al desplazar (en ambos sentidos) ---------- */
  function iniciarAparicion(raiz) {
    var els = raiz.querySelectorAll('.dx-rev, .dx-rev-zoom, .dx-rev-fade');
    if (!('IntersectionObserver' in window) || reducir) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-in');
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { en.target.classList.toggle('is-in', en.isIntersecting); });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }

  /* ---------- montaje ---------- */
  function montar() {
    var contenido = doc.getElementById('iv-content');
    if (!contenido || doc.getElementById('dx')) return;
    var dx = doc.createElement('div');
    dx.id = 'dx';
    dx.innerHTML = html();
    contenido.appendChild(dx);
    doc.body.classList.add('dx-listo');
    iniciarPortada(0);
    iniciarRasca(dx);
    iniciarMarco(dx);
    iniciarRsvp();
    iniciarAlbum();
    iniciarMusica();
    iniciarAparicion(dx);
    /* cotizar: se elige fotos, invitación o ambas y el mensaje de WhatsApp cambia según lo elegido */
    var ops = [].slice.call(doc.querySelectorAll('.dx-opcion')), wa = doc.getElementById('dx-cotizar-wa');
    function mensajeCotizar() {
      var f = ops[0].classList.contains('is-on'), i = ops[1].classList.contains('is-on');
      var txt = f && i ? 'una sesión de fotos con invitación digital' : (f ? 'una sesión de fotos' : 'una invitación digital');
      var nota = doc.getElementById('dx-op-nota');
      if (nota) nota.textContent = f && i ? 'Se cotizan ambas' : (f ? 'Solo sesión de fotos' : 'Solo invitación digital');
      if (wa) wa.href = 'https://wa.me/' + ((C.fotografo || {}).whatsapp || '') + '?text=' + encodeURIComponent('Hola, vi la invitación de Daniela y me interesa cotizar ' + txt + '.');
    }
    ops.forEach(function (b) {
      b.addEventListener('click', function () {
        var activas = ops.filter(function (o) { return o.classList.contains('is-on'); });
        if (b.classList.contains('is-on') && activas.length === 1) return;     /* siempre queda una elegida */
        b.classList.toggle('is-on'); b.setAttribute('aria-pressed', b.classList.contains('is-on') ? 'true' : 'false');
        mensajeCotizar();
      });
    });
    if (ops.length) mensajeCotizar();
    var des = doc.getElementById('dx-desplegar');
    if (des) des.addEventListener('click', function () {
      var abierto = des.getAttribute('aria-expanded') === 'true';
      des.setAttribute('aria-expanded', abierto ? 'false' : 'true');
      doc.getElementById('dx-cotizar-panel').classList.toggle('is-abierto', !abierto);
      if (!abierto) setTimeout(function () { des.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'start' }); }, 60);
    });
    iniciarIntro();
    doc.getElementById('dx-sello').addEventListener('click', volverAlSobre);
  }

  /* al volver al sobre, la invitación empieza desde arriba */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  try { if (sessionStorage.getItem('dx-arriba')) { sessionStorage.removeItem('dx-arriba'); window.scrollTo(0, 0); } } catch (_) {}

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', montar);
  else montar();
})();
