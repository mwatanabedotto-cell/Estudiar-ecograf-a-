/* Diagramas explicativos originales (2.ª serie): uno por tema que no tenía esquema. Fondo oscuro. */
(function () {
  var F = 'Source Sans 3, sans-serif', M = 'JetBrains Mono, monospace';
  var K = { fg: '#dbe3e7', mu: '#9fb0b9', ac: '#f0b84a', ok: '#4cc38a', bad: '#ef6a5f', az: '#4d8fe8', ro: '#e5534b', mo: '#8f7cf0', ve: '#4fbf83', am: '#e2c15a',
    tej: '#4c5a61', tejC: '#66767e', liq: '#05090b', hi: '#eef2f3', hig: '#8b5e47', rin: '#c9757d', seno: '#f0d9c8', fondo: '#10181c', borde: '#33434c' };
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-family="' + (o.mono ? M : F) + '" font-size="' + (o.s || 15) + '" fill="' + (o.c || K.fg) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.w ? ' font-weight="' + o.w + '"' : '') + '>' + s + '</text>'; }
  function lineas(x, y, arr, o) { o = o || {}; var dy = o.dy || 18; return arr.map(function (s, i) { return tx(x, y + i * dy, s, o); }).join(''); }
  function caja(x, y, w, h, arr, o) { o = o || {}; var n = arr.length, dy = o.dy || 18; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (o.f || '#16222a') + '" stroke="' + (o.b || K.borde) + '" stroke-width="' + (o.bw || 1.5) + '"/>' + lineas(x + w / 2, y + h / 2 - (n - 1) * dy / 2 + 5, arr, { a: 'middle', s: o.s || 14, c: o.c, w: o.w, dy: dy }); }
  function flecha(x1, y1, x2, y2, c) { c = c || K.mu; var a = Math.atan2(y2 - y1, x2 - x1), L = 9; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="2"/><polygon points="' + x2 + ',' + y2 + ' ' + (x2 - L * Math.cos(a - 0.45)) + ',' + (y2 - L * Math.sin(a - 0.45)) + ' ' + (x2 - L * Math.cos(a + 0.45)) + ',' + (y2 - L * Math.sin(a + 0.45)) + '" fill="' + c + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || K.mu) + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function ci(x, y, r, f, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function el(x, y, rx, ry, f, st) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function re(x, y, w, h, f, rx, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function pa(d, f, st, sw) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  // Panel ecográfico: abanico convexo con título y pie
  function us(x, y, w, h, titulo, contenido, pie, colTit) {
    var d = 'M' + (x + w * 0.4) + ' ' + (y + 30) + ' L' + (x + w * 0.6) + ' ' + (y + 30) + ' L' + (x + w - 6) + ' ' + (y + h - 40) + ' Q' + (x + w / 2) + ' ' + (y + h - 14) + ' ' + (x + 6) + ' ' + (y + h - 40) + ' Z';
    return re(x, y, w, h + (pie ? 22 : 0), K.fondo, 10, K.borde) + pa(d, K.tej) + (contenido || '') + tx(x + w / 2, y + 20, titulo, { a: 'middle', s: 15, w: 700, c: colTit || K.fg }) + (pie ? tx(x + w / 2, y + h + 12, pie, { a: 'middle', s: Math.min(12.5, (w - 12) / (pie.replace(/&[a-z]+;/g, '<').length * 0.62)), mono: true, c: K.mu }) : '');
  }
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; }
  function D(pie, w, h, body, label) { return { pie: pie, svg: svg(w, h, body, label || pie) }; }

  var Z = window.ECO.diagramas;

  // ================= BASES =================
  Z['ecogenicidad-panel'] = D('Cómo se describe cada lesión respecto al tejido vecino. El líquido es anecoico; lo graso, fibroso o calcificado, hiperecoico.', 640, 250,
    us(10, 10, 150, 200, 'Anecoico', ci(85, 120, 26, K.liq) + re(62, 146, 46, 44, K.tejC), 'quiste, vejiga') +
    us(168, 10, 150, 200, 'Hipoecoico', ci(243, 120, 26, '#2a3439'), 'ganglio, linfoma') +
    us(326, 10, 150, 200, 'Isoecoico', ci(401, 120, 26, K.tej, '#7d8f98'), 'difícil de ver') +
    us(484, 10, 150, 200, 'Hiperecoico', ci(559, 120, 26, '#c9d2d6'), 'grasa, calcio, gas'), 'Grados de ecogenicidad');

  Z['formacion'] = D('Los 4 pasos de la imagen (ABC, p. 6). El equipo calcula la profundidad con el tiempo de ida y vuelta: profundidad = (1540 m/s × t) / 2 → 13 µs por cada cm.', 640, 230,
    caja(10, 20, 140, 80, ['1 · Emite', 'el cristal vibra'], { b: K.ac }) + flecha(150, 60, 172, 60) +
    caja(172, 20, 140, 80, ['2 · Rebota', 'en la interfaz'], { b: K.ac }) + flecha(312, 60, 334, 60) +
    caja(334, 20, 140, 80, ['3 · Recibe', 'eco → electricidad'], { b: K.ac }) + flecha(474, 60, 496, 60) +
    caja(496, 20, 134, 80, ['4 · Procesa', 'escala de grises'], { b: K.ac }) +
    re(40, 130, 30, 60, K.am, 4) + tx(55, 210, 'cristal', { a: 'middle', s: 12, mono: true, c: K.mu }) +
    flecha(75, 150, 330, 150, K.ac) + flecha(330, 172, 75, 172, K.az) + re(332, 125, 8, 70, K.hi) + tx(345, 200, 'interfaz (Δ impedancia)', { s: 13, mono: true, c: K.mu }) +
    tx(200, 142, 'pulso', { a: 'middle', s: 13, c: K.ac }) + tx(200, 192, 'eco', { a: 'middle', s: 13, c: K.az }) +
    tx(470, 145, 'profundidad = c · t / 2', { s: 15, w: 700 }) + tx(470, 168, '13 µs ≈ 1 cm', { s: 14, mono: true, c: K.ac }), 'Formación de la imagen');

  Z['frecuencia'] = D('A mayor frecuencia, mayor resolución pero menor penetración (ABC, p. 7). Por eso: abdomen con convexo de baja frecuencia; estructuras superficiales con lineal de alta frecuencia.', 640, 276,
    ln(70, 220, 610, 220, K.mu, 2) + ln(70, 220, 70, 30, K.mu, 2) + tx(340, 266, 'frecuencia (MHz)', { a: 'middle', s: 14, c: K.mu }) +
    [2, 5, 7, 10, 14, 18].map(function (f) { var x = 70 + (f - 2) / 16 * 540; return ln(x, 220, x, 226, K.mu) + tx(x, 242, f, { a: 'middle', s: 12, mono: true, c: K.mu }); }).join('') +
    pa('M70 50 C200 70 330 150 610 205', null, K.az, 3) + tx(120, 48, 'penetración', { s: 15, w: 700, c: K.az }) +
    pa('M70 200 C230 180 380 100 610 45', null, K.ac, 3) + tx(560, 70, 'resolución', { s: 15, w: 700, c: K.ac, a: 'end' }) +
    re(70, 30, 101, 190, 'rgba(77,143,232,.10)') + tx(120, 90, 'convexo', { a: 'middle', s: 13, c: K.fg }) + tx(120, 106, '2–5 MHz', { a: 'middle', s: 12, mono: true, c: K.mu }) +
    re(239, 30, 371, 190, 'rgba(240,184,74,.07)') + tx(470, 130, 'lineal 7–18 MHz', { a: 'middle', s: 13 }) + tx(470, 146, 'piel, músculo, vasos', { a: 'middle', s: 12, mono: true, c: K.mu }), 'Frecuencia frente a resolución y penetración');

  Z['seguridad'] = D('Efectos biológicos e índices de seguridad (Bates, cap. 1). Se reduce la exposición con el principio ALARA.', 640, 250,
    caja(10, 10, 300, 110, ['Efecto TÉRMICO', 'calentamiento (hasta 5 °C hueso)', 'Índice térmico: TIS · TIB · TIC', 'más con Doppler pulsado'], { b: K.ro, dy: 21 }) +
    caja(330, 10, 300, 110, ['Efecto MECÁNICO', 'cavitación', 'Índice mecánico (IM)', 'gas, pulmón, microburbujas'], { b: K.az, dy: 21 }) +
    caja(10, 138, 620, 100, ['ALARA: subir GANANCIA antes que potencia · examen breve', 'transductor fuera de la piel si no exploras · solo con indicación', 'Doppler pulsado solo lo necesario · no Doppler pulsado al embrión (1.er trimestre)'], { b: K.ac, dy: 22, s: 14.5 }), 'Seguridad en ecografía');

  Z['optimizacion'] = D('Cuadro 1.1 de Bates como «tablero»: cada ajuste y su efecto sobre la imagen.', 640, 260,
    [['Frecuencia', 'la más alta que penetre', '↑'], ['Profundidad', 'órgano en ⅔ de pantalla', '↕'], ['Foco', 'a nivel de la lesión', '◄'], ['Ganancia / TGC', 'líquido negro', '≡'], ['Campo / sector', 'pequeño = más líneas', '↔'], ['Armónicas', 'menos artefactos', '2f']].map(function (k, i) {
      var x = 10 + (i % 3) * 210, y = 10 + Math.floor(i / 3) * 122;
      return re(x, y, 200, 112, '#16222a', 10, K.borde) + ci(x + 40, y + 56, 26, '#0b1114', K.ac) + tx(x + 40, y + 62, k[2], { a: 'middle', s: 16, w: 700, c: K.ac }) + tx(x + 76, y + 50, k[0], { s: 15, w: 700 }) + lineas(x + 76, y + 70, k[1].length > 18 ? [k[1].slice(0, k[1].lastIndexOf(' ', 18)), k[1].slice(k[1].lastIndexOf(' ', 18) + 1)] : [k[1]], { s: 12.5, c: K.mu, dy: 16 });
    }).join(''), 'Ajustes para optimizar la imagen');

  Z['doppler-angulo'] = D('Doppler: la señal depende del coseno del ángulo. A 90° no hay señal (falso «sin flujo»); hay que medir con ángulo ≤ 60° y ajustar FRP y filtro para flujos lentos.', 640, 250,
    re(10, 10, 300, 230, K.fondo, 10, K.borde) + re(330, 10, 300, 230, K.fondo, 10, K.borde) +
    re(30, 150, 260, 26, '#3a1f22', 13) + ln(160, 30, 160, 150, K.ac, 3) + tx(160, 205, '90° → cos 0 = sin señal', { a: 'middle', s: 14, c: K.bad, w: 700 }) + flecha(60, 163, 120, 163, K.ro) +
    re(350, 150, 260, 26, '#3a1f22', 13) + ln(420, 30, 500, 150, K.ac, 3) + pa('M470 150 A30 30 0 0 0 485 125', null, K.mu) + tx(455, 135, 'θ', { s: 15, c: K.ac }) + tx(480, 205, '≤ 60° → señal fiable', { a: 'middle', s: 14, c: K.ok, w: 700 }) + flecha(380, 163, 440, 163, K.ro) +
    tx(160, 35, 'haz', { a: 'start', s: 12, mono: true, c: K.mu }) + tx(480, 228, 'Δf = 2·f₀·v·cos θ / c', { a: 'middle', s: 13, mono: true, c: K.mu }) + tx(160, 228, 'girar el transductor o ir intercostal', { a: 'middle', s: 12.5, mono: true, c: K.mu }), 'Ángulo de insonación Doppler');

  Z['posiciones'] = D('Preparación y posiciones: ayuno 6–8 h y vejiga llena; explorar en al menos dos posiciones (ABC p. 11; Bates cap. 2).', 640, 230,
    [['Supino', 0], ['Decúbito lateral izq.', -25], ['Oblicuo / sentado', -50], ['De pie', -90]].map(function (p, i) {
      var x = 20 + i * 155, cx = x + 60;
      return re(x, 10, 140, 150, '#16222a', 10, K.borde) + '<g transform="rotate(' + p[1] + ' ' + cx + ' 80)">' + el(cx, 80, 38, 12, '#5d6f78') + ci(cx - 46, 80, 10, '#5d6f78') + '</g>' + tx(cx, 148, p[0], { a: 'middle', s: 13 });
    }).join('') + caja(20, 175, 290, 46, ['Ayuno 6–8 h: vesícula llena, menos gas'], { b: K.ac }) + caja(330, 175, 290, 46, ['Vejiga llena: ventana a la pelvis'], { b: K.az }), 'Posiciones del paciente');

  Z['transductores'] = D('Tipos de transductor: forma de la huella, frecuencia y usos (ABC, p. 7).', 640, 250,
    [['Convexo', '2–5 MHz', 'hígado, riñón', 'convexo'], ['Lineal', '7–18 MHz', 'vasos, músculo, piel', 'lineal'], ['Sectorial', '1,5–5 MHz', 'corazón, intercostal', 'sector'], ['Endocavitario', '7–10 MHz', 'útero, próstata', 'endo']].map(function (k, i) {
      var x = 10 + i * 158, cx = x + 74, cuerpo;
      if (k[3] === 'convexo') cuerpo = pa('M' + (cx - 40) + ' 70 Q' + cx + ' 50 ' + (cx + 40) + ' 70 L' + (cx + 62) + ' 170 Q' + cx + ' 190 ' + (cx - 62) + ' 170 Z', K.tej);
      else if (k[3] === 'lineal') cuerpo = re(cx - 45, 60, 90, 115, K.tej);
      else if (k[3] === 'sector') cuerpo = pa('M' + (cx - 6) + ' 60 L' + (cx + 6) + ' 60 L' + (cx + 62) + ' 170 Q' + cx + ' 190 ' + (cx - 62) + ' 170 Z', K.tej);
      else cuerpo = pa('M' + (cx - 10) + ' 60 L' + (cx + 10) + ' 60 L' + (cx + 60) + ' 150 Q' + cx + ' 185 ' + (cx - 60) + ' 150 Z', K.tej);
      return re(x, 10, 150, 230, K.fondo, 10, K.borde) + cuerpo + re(cx - (k[3] === 'lineal' ? 45 : k[3] === 'convexo' ? 40 : 10), 50, k[3] === 'lineal' ? 90 : k[3] === 'convexo' ? 80 : 20, 8, K.ac, 3) + tx(cx, 34, k[0], { a: 'middle', s: 15, w: 700 }) + tx(cx, 205, k[1], { a: 'middle', s: 13, mono: true, c: K.ac }) + tx(cx, 225, k[2], { a: 'middle', s: 12.5, c: K.mu });
    }).join(''), 'Tipos de transductor');

  Z['transductor-capas'] = D('Corte de un transductor: el cristal piezoeléctrico emite y recibe; la capa de acoplamiento mejora el paso a la piel; el respaldo acorta el pulso (mejor resolución axial); la lente enfoca.', 640, 230,
    re(170, 20, 140, 40, '#2a3236', 6) + re(170, 60, 140, 60, '#3b2f45', 0) + re(170, 120, 140, 26, K.am, 0) + re(170, 146, 140, 12, K.ve, 0) + pa('M170 158 L310 158 Q240 196 170 158 Z', '#6f8a96') +
    ln(160, 40, 120, 40) + tx(115, 45, 'cable / carcasa', { a: 'end', s: 14 }) +
    ln(320, 90, 360, 90) + tx(365, 86, 'Respaldo (backing)', { s: 14, w: 700 }) + tx(365, 104, 'amortigua → pulso corto', { s: 12.5, mono: true, c: K.mu }) +
    ln(320, 133, 360, 133) + tx(365, 130, 'Cristal piezoeléctrico (PZT)', { s: 14, w: 700, c: K.am }) + tx(365, 147, 'más delgado = más frecuencia', { s: 12.5, mono: true, c: K.mu }) +
    ln(160, 152, 120, 152) + tx(115, 148, 'Acoplamiento', { a: 'end', s: 14, w: 700, c: K.ve }) + tx(115, 165, 'grosor ¼ λ', { a: 'end', s: 12.5, mono: true, c: K.mu }) +
    ln(320, 175, 360, 180) + tx(365, 184, 'Lente acústica: enfoca', { s: 14, w: 700 }) + tx(240, 220, 'piel del paciente', { a: 'middle', s: 12.5, mono: true, c: K.mu }) + ln(140, 205, 340, 205, K.mu, 2, '5 4'), 'Componentes del transductor');

  Z['ventajas'] = D('Balance de la ecografía (ABC pp. 6, 10): pesa más lo que aporta, pero hay que conocer sus límites.', 640, 240,
    caja(10, 10, 300, 220, ['✓ Sin radiación (embarazo, niños)', '✓ Tiempo real y dinámica', '✓ Portátil, barata, repetible', '✓ Doppler sin contraste', '✓ Guía de punciones', '✓ Interactiva (Murphy, dolor)'], { b: K.ok, dy: 30, s: 15 }) +
    caja(330, 10, 300, 220, ['✗ Depende del operador', '✗ Gas y hueso bloquean', '✗ Obesidad: atenúa', '✗ Campo de visión limitado', '✗ Retroperitoneo y páncreas', '✗ Estadificación: mejor TC'], { b: K.bad, dy: 30, s: 15 }), 'Ventajas y limitaciones');

  Z['puncion'] = D('Punción guiada «en plano»: se ve toda la aguja hasta la punta dentro de la lesión, evitando vasos (Bates, cap. 11). Mortalidad ≈ 1/3.300–5.400 (70 % por hemorragia); siembra ≈ 1/20.000.', 640, 250,
    us(10, 10, 360, 220, 'Biopsia en plano', ci(230, 160, 34, '#2b3438', '#9aa8b0') + el(140, 110, 26, 14, K.liq) + tx(140, 92, 'vaso', { a: 'middle', s: 12, mono: true, c: K.az }) + ln(60, 40, 220, 150, K.hi, 3) + ci(220, 150, 4, K.ac) + tx(250, 205, 'lesión', { a: 'middle', s: 12, mono: true, c: K.mu })) +
    caja(390, 20, 240, 60, ['Punta visible = más precisión', 'y menos pases'], { b: K.ok }) + caja(390, 95, 240, 60, ['Ruta que evita vasos'], { b: K.az }) + caja(390, 170, 240, 60, ['Sangrado: mayor en cirrosis', 'y lesiones malignas'], { b: K.bad }), 'Punción guiada por ecografía');

  // ================= ABDOMINAL I =================
  Z['planos-posiciones'] = D('Regla de Bates para no omitir lesiones: cada órgano en 2 planos perpendiculares, con 2 posiciones del paciente, combinando ventana subcostal e intercostal.', 640, 240,
    re(10, 10, 300, 220, K.fondo, 10, K.borde) + pa('M60 60 C120 40 220 40 260 80 C250 150 200 190 120 200 C70 200 50 150 60 60 Z', K.hig) +
    ln(160, 30, 160, 215, K.ac, 3) + ln(40, 125, 280, 125, K.az, 3) + tx(166, 40, 'longitudinal', { s: 13, c: K.ac }) + tx(40, 118, 'transversal', { s: 13, c: K.az }) +
    re(330, 10, 300, 220, K.fondo, 10, K.borde) + [0, 1, 2, 3, 4].map(function (i) { return pa('M360 ' + (40 + i * 34) + ' Q480 ' + (20 + i * 34) + ' 600 ' + (40 + i * 34), null, '#7d8f98', 6); }).join('') +
    re(440, 170, 70, 12, K.ac, 3) + tx(475, 205, 'subcostal', { a: 'middle', s: 13, c: K.ac }) + re(530, 60, 12, 40, K.az, 3) + tx(560, 120, 'intercostal', { a: 'middle', s: 13, c: K.az }) + tx(480, 30, 'costillas', { a: 'middle', s: 12, mono: true, c: K.mu }), 'Planos y ventanas');

  Z['medir-vesicula'] = D('Medir bien: la pared vesicular en longitudinal y perpendicular (el transversal oblicuo la engrosa falsamente); el colédoco por dentro, en longitudinal, en su punto más ancho.', 640, 240,
    us(10, 10, 300, 200, 'Pared vesicular', el(160, 125, 90, 40, K.liq, '#c9d2d6') + ln(160, 82, 160, 90, K.ac, 3) + tx(170, 80, 'pared ≤ 3 mm', { s: 12.5, mono: true, c: K.ac }), 'longitudinal, perpendicular') +
    us(330, 10, 300, 200, 'Colédoco', re(380, 100, 200, 16, K.ve, 8) + re(380, 130, 200, 30, K.mo, 15) + ln(480, 101, 480, 115, K.ac, 3) + tx(480, 92, 'interno ≤ 6 mm', { a: 'middle', s: 12.5, mono: true, c: K.ac }) + tx(480, 180, 'vena porta', { a: 'middle', s: 12, mono: true, c: K.mu }), 'nunca en transversal'), 'Cómo medir vesícula y colédoco');

  Z['pancreas-maniobras'] = D('Si el gas tapa el páncreas: lado izquierdo elevado (el gas del duodeno sube a la cola), agua en el estómago como ventana, o Valsalva con el abdomen abombado.', 640, 220,
    caja(10, 20, 195, 180, ['Lado izquierdo', 'elevado', '', 'gas → cola', 'se libera la cabeza'], { b: K.ac, dy: 22 }) +
    caja(222, 20, 195, 180, ['300–500 ml', 'de agua', '', 'el estómago lleno', 'es la ventana'], { b: K.az, dy: 22 }) +
    caja(434, 20, 196, 180, ['Valsalva', 'abdomen abombado', '', 'o explorar', 'de pie'], { b: K.ok, dy: 22 }), 'Maniobras para ver el páncreas');

  Z['vesicula'] = D('Vesícula normal en ayunas: anecoica, en forma de pera. Partes y medidas de referencia (ABC, p. 20).', 640, 220,
    re(10, 10, 620, 200, K.fondo, 10, K.borde) + pa('M120 120 C120 70 200 55 320 70 C430 85 520 95 540 120 C520 150 430 160 320 168 C200 178 120 165 120 120 Z', K.liq, '#c9d2d6', 3) +
    tx(170, 125, 'fondo', { a: 'middle', s: 14, c: K.mu }) + tx(320, 125, 'cuerpo', { a: 'middle', s: 14, c: K.mu }) + tx(470, 125, 'cuello', { a: 'middle', s: 14, c: K.mu }) + tx(520, 175, 'Hartmann', { a: 'middle', s: 13, c: K.mu }) +
    ln(120, 190, 540, 190, K.ac, 2) + tx(330, 205, 'longitud ≤ 10 cm', { a: 'middle', s: 13, mono: true, c: K.ac }) + ln(575, 80, 575, 160, K.ac, 2) + tx(568, 76, '≤ 4 cm', { a: 'end', s: 13, mono: true, c: K.ac }) + tx(320, 48, 'pared fina: ≤ 3 mm', { a: 'middle', s: 13, mono: true, c: K.ac }), 'Vesícula normal');

  Z['higado-difuso'] = D('Compara siempre el hígado con la corteza del riñón derecho. Esteatosis: más brillante y atenúa el haz. Hepatitis aguda: más oscuro con tríadas portales brillantes («cielo estrellado»).', 640, 250,
    us(10, 10, 200, 210, 'Normal', re(40, 60, 140, 70, K.tej) + el(110, 160, 55, 22, '#3a3438') + tx(110, 164, 'riñón', { a: 'middle', s: 12, mono: true, c: K.mu }), 'hígado ≈ corteza renal') +
    us(220, 10, 200, 210, 'Esteatosis', pa('M250 40 L390 40 L410 150 Q320 190 230 150 Z', '#b9c4c8') + re(240, 140, 160, 50, '#2a3236') + el(320, 165, 55, 20, '#3a3438'), 'brillante + atenuación') +
    us(430, 10, 200, 210, 'Hepatitis aguda', re(460, 60, 140, 110, '#323c41') + [[490, 90], [540, 80], [575, 120], [505, 140], [550, 150]].map(function (p) { return ci(p[0], p[1], 5, K.hi); }).join(''), 'oscuro + cielo estrellado'), 'Hepatopatía difusa');

  Z['cirrosis-htp'] = D('Cirrosis con hipertensión portal: hígado pequeño y nodular con caudado grande, porta &gt; 13 mm con flujo lento o invertido, bazo &gt; 13 cm, ascitis y colaterales.', 640, 260,
    re(10, 10, 620, 240, K.fondo, 10, K.borde) + pa('M50 90 Q70 60 100 66 Q120 50 150 62 Q180 50 200 70 Q230 80 220 110 Q230 140 200 150 Q160 170 120 160 Q80 165 60 140 Q40 120 50 90 Z', K.hig, '#d7a58a') +
    el(170, 115, 24, 18, '#a8735a') + tx(170, 120, 'I', { a: 'middle', s: 13 }) + tx(120, 190, 'pequeño, nodular', { a: 'middle', s: 13, mono: true, c: K.mu }) +
    re(230, 110, 140, 22, K.mo, 11) + tx(300, 102, 'porta &gt; 13 mm', { a: 'middle', s: 13, mono: true, c: K.ac }) + flecha(330, 145, 260, 145, K.bad) + tx(300, 165, 'lento / hepatófugo', { a: 'middle', s: 12, mono: true, c: K.bad }) +
    el(480, 100, 90, 40, '#6f7c8e') + tx(480, 105, 'bazo &gt; 13 cm', { a: 'middle', s: 13 }) + pa('M420 140 Q440 170 470 160 Q500 150 520 175', null, K.az, 4) + tx(470, 195, 'colaterales', { a: 'middle', s: 12, mono: true, c: K.az }) +
    pa('M40 210 Q200 235 600 210 L600 235 L40 235 Z', K.liq) + tx(320, 228, 'ascitis', { a: 'middle', s: 13, c: K.mu }), 'Cirrosis e hipertensión portal');

  Z['budd-chiari'] = D('Venas hepáticas dilatadas = congestión cardíaca. Venas hepáticas no visibles o trombosadas con caudado grande y colaterales = Budd-Chiari (Bates, cap. 4).', 640, 230,
    us(10, 10, 300, 190, 'Insuficiencia cardíaca', re(150, 40, 26, 130, K.az, 10) + pa('M163 60 L80 140', null, K.az, 12) + pa('M163 60 L163 160', null, K.az, 12) + pa('M163 60 L250 130', null, K.az, 12), 'VCI y venas hepáticas dilatadas') +
    us(330, 10, 300, 190, 'Budd-Chiari', re(470, 40, 26, 130, K.az, 10) + pa('M483 60 L400 140', null, '#3a4a52', 4, '') + ln(400, 140, 483, 60, K.bad, 2, '4 4') + el(500, 120, 32, 24, '#a8735a') + tx(500, 125, 'I ↑', { a: 'middle', s: 13 }) + pa('M380 90 Q420 70 440 100 Q460 130 430 150', null, K.mo, 3), 'VH ocluidas · caudado ↑ · colaterales'), 'Congestión frente a Budd-Chiari');

  Z['lesiones-benignas'] = D('Patrones de lesión focal benigna (ABC pp. 16–17; Bates cap. 4). Fíjate en el contenido, el borde y lo que pasa detrás.', 640, 250,
    us(6, 10, 122, 200, 'Quiste', ci(67, 110, 22, K.liq) + re(48, 132, 38, 50, K.tejC), 'anecoico + refuerzo') +
    us(132, 10, 122, 200, 'Hemangioma', ci(193, 110, 22, '#d8dfe2'), 'hiperecoico') +
    us(258, 10, 122, 200, 'HNF', ci(319, 110, 24, '#56656c', '#7d8f98') + [0, 1, 2, 3, 4, 5].map(function (k) { var a = k * Math.PI / 3; return ln(319, 110, 319 + 20 * Math.cos(a), 110 + 20 * Math.sin(a), K.ro, 1.5); }).join('') + ci(319, 110, 4, K.hi), 'cicatriz + rueda') +
    us(384, 10, 122, 200, 'Absceso', pa('M425 95 Q445 80 465 95 Q480 115 462 132 Q440 140 425 128 Q412 110 425 95 Z', '#1a2226', '#9aa8b0') + ci(440, 112, 3, K.hi) + ci(452, 104, 2, K.hi), 'pared gruesa, ecos') +
    us(510, 10, 124, 200, 'Hidatídico', ci(572, 110, 26, K.liq, '#c9d2d6') + pa('M553 105 Q565 95 575 110 Q585 122 592 112', null, K.hi, 2) + ci(560, 124, 6, '#1d2a2f', '#9aa8b0') + ci(585, 96, 5, '#1d2a2f', '#9aa8b0'), 'membranas, hijos'), 'Lesiones hepáticas benignas');

  Z['lesiones-malignas'] = D('Patrones de metástasis (ABC p. 19) y del carcinoma hepatocelular: el aspecto no identifica el primario, pero orienta.', 640, 250,
    us(6, 10, 122, 200, 'Hipoecoica', ci(67, 110, 22, '#28323a'), 'mama, pulmón') +
    us(132, 10, 122, 200, 'Hiperecoica', ci(193, 110, 22, '#cfd7da'), 'colon, digestivo') +
    us(258, 10, 122, 200, 'Diana', ci(319, 110, 24, '#1d262b') + ci(319, 110, 14, '#b3bec3'), 'halo hipoecoico') +
    us(384, 10, 122, 200, 'Calcificada', ci(445, 100, 16, K.hi) + re(431, 116, 28, 70, '#0b1114'), 'colon mucinoso, mama') +
    us(510, 10, 124, 200, 'CHC', ci(572, 108, 28, '#5c6870', '#1d262b') + pa('M548 120 Q560 100 572 112 Q585 125 596 100', null, K.ro, 2), 'cirrosis · halo · vasos'), 'Lesiones hepáticas malignas');

  Z['vesicula-contenido'] = D('Lo que puede haber dentro de la vesícula. La clave está en dos preguntas: ¿se mueve? ¿deja sombra?', 640, 250,
    us(6, 10, 152, 200, 'Cálculo', el(82, 110, 58, 30, K.liq, '#c9d2d6') + ci(100, 128, 9, K.hi) + re(92, 137, 16, 50, '#05090b'), 'sombra · móvil') +
    us(162, 10, 152, 200, 'Pólipo', el(238, 110, 58, 30, K.liq, '#c9d2d6') + ci(238, 88, 7, '#cfd7da'), 'sin sombra · fijo') +
    us(318, 10, 152, 200, 'Barro', el(394, 110, 58, 30, K.liq, '#c9d2d6') + pa('M340 120 L448 120 Q440 138 394 140 Q348 138 340 120 Z', '#6b7a82'), 'nivel · sin sombra') +
    us(474, 10, 160, 200, 'Adenomiomatosis', el(554, 110, 60, 30, K.liq, '#c9d2d6') + [0, 1, 2].map(function (k) { return ln(530 + k * 18, 82, 530 + k * 18, 70, K.hi, 3); }).join(''), 'cola de cometa'), 'Contenido de la vesícula');

  Z['colecistitis'] = D('Colecistitis aguda (ABC p. 22): cálculo impactado en el cuello + pared engrosada con halo + vesícula distendida + líquido pericolecístico + Murphy ecográfico positivo.', 640, 240,
    re(10, 10, 400, 220, K.fondo, 10, K.borde) + el(210, 120, 160, 70, '#2b3438') + el(210, 120, 150, 60, '#14191c') + el(210, 120, 140, 52, K.liq) +
    ci(340, 120, 12, K.hi) + re(332, 132, 16, 70, '#05090b') + pa('M40 150 Q80 200 150 195', null, '#05090b', 10) + re(160, 26, 50, 22, K.ac, 4) + flecha(185, 48, 185, 64, K.ac) +
    tx(185, 20, 'transductor', { a: 'middle', s: 11, mono: true, c: K.ac }) +
    caja(430, 10, 200, 220, ['Pared &gt; 3 mm', 'halo (edema)', 'Transverso &gt; 4 cm', 'Cálculo en cuello', 'Líquido alrededor', 'Murphy ecográfico +'], { b: K.bad, dy: 30, s: 14.5 }), 'Colecistitis aguda');

  Z['pancreas-patologia'] = D('Cuatro aspectos del páncreas que hay que reconocer (ABC pp. 25–28).', 640, 250,
    us(6, 10, 152, 200, 'Normal', pa('M30 110 Q80 85 150 100 Q120 125 40 125 Z', K.am), '≈ o ↑ que hígado') +
    us(162, 10, 152, 200, 'P. aguda', pa('M180 110 Q240 70 310 95 Q290 135 190 135 Z', '#8c7a3d') + pa('M200 150 Q250 160 300 140', null, K.liq, 8), 'grande, hipoecoico, líquido') +
    us(318, 10, 152, 200, 'P. crónica', pa('M340 112 Q390 98 460 106 Q430 122 350 122 Z', '#c9b87a') + ci(370, 112, 3, K.hi) + ci(400, 110, 3, K.hi) + ci(430, 112, 3, K.hi) + pa('M345 116 Q360 112 375 117 Q390 121 405 116 Q420 112 445 115', null, K.liq, 3), 'calcificaciones, Wirsung') +
    us(474, 10, 160, 200, 'Cáncer cabeza', pa('M490 110 Q545 90 620 102 Q590 125 500 126 Z', K.am) + ci(510, 112, 16, '#3b3a2c') + ln(520, 140, 620, 140, K.ve, 5) + ln(525, 120, 620, 112, K.liq, 3), 'masa + doble conducto'), 'Patología pancreática');

  Z['flujo-hcd'] = D('Razonamiento ante dolor en hipocondrio derecho o ictericia (Bates caps. 2, 3 y 10).', 640, 300,
    caja(220, 10, 200, 46, ['Dolor HCD / ictericia'], { b: K.ac, w: 700 }) +
    flecha(270, 56, 110, 90) + flecha(320, 56, 320, 90) + flecha(370, 56, 530, 90) +
    caja(10, 90, 200, 70, ['Cálculos + pared gruesa', '+ Murphy'], {}) + caja(220, 90, 200, 70, ['Vía biliar dilatada'], {}) + caja(430, 90, 200, 70, ['Sin dilatación', 'con ictericia'], {}) +
    flecha(110, 160, 110, 196) + flecha(320, 160, 320, 196) + flecha(530, 160, 530, 196) +
    caja(10, 196, 200, 90, ['Colecistitis aguda', '→ cirugía o', 'colecistostomía'], { b: K.bad }) + caja(220, 196, 200, 90, ['+ fiebre: colangitis', '→ drenaje urgente', 'doble conducto: tumor'], { b: K.bad }) + caja(430, 196, 200, 90, ['No obstructiva', 'hemólisis, hepatitis,', 'cirrosis'], { b: K.az }), 'Algoritmo del hipocondrio derecho');

  // ================= ABDOMINAL II =================
  Z['medir-rinon-vejiga'] = D('Riñón: buscar la longitud máxima incluyendo ambos polos (un corte oblicuo la infraestima). Vejiga: tres ejes × 0,52 (ABC).', 640, 240,
    re(10, 10, 300, 220, K.fondo, 10, K.borde) + el(160, 120, 120, 55, K.rin, '#f3e9e4') + el(160, 120, 55, 22, K.seno) + ln(40, 120, 280, 120, K.ac, 3) + tx(160, 200, 'eje mayor: 9–12 cm', { a: 'middle', s: 13, mono: true, c: K.ac }) + ln(70, 80, 250, 160, K.bad, 2, '6 4') + tx(250, 178, 'oblicuo: menos', { a: 'middle', s: 12, mono: true, c: K.bad }) +
    re(330, 10, 300, 220, K.fondo, 10, K.borde) + re(380, 50, 200, 120, K.liq, 30, '#c9d2d6') + ln(390, 110, 570, 110, K.ac, 2) + ln(480, 58, 480, 162, K.ac, 2) + tx(480, 200, 'A × B × C × 0,52', { a: 'middle', s: 14, mono: true, c: K.ac }) + tx(480, 220, 'residuo &lt; 50 ml normal', { a: 'middle', s: 12, mono: true, c: K.mu }), 'Medición de riñón y vejiga');

  Z['variantes-renales'] = D('Variantes que no son enfermedad (Bates cap. 7): reconocerlas evita falsos diagnósticos.', 640, 240,
    us(6, 10, 152, 200, 'Riñón doble', el(82, 115, 40, 60, K.rin) + el(82, 92, 16, 14, K.seno) + el(82, 140, 16, 14, K.seno) + ln(60, 116, 104, 116, '#e9d6cc', 6), 'dos senos') +
    us(162, 10, 152, 200, 'Herradura', pa('M190 70 Q200 160 238 170 Q276 160 286 70', null, K.rin, 22) + ci(238, 175, 8, K.ro), 'istmo ante aorta') +
    us(318, 10, 152, 200, 'Pelvis extrarrenal', el(380, 110, 34, 58, K.rin) + el(424, 120, 20, 14, K.liq), 'cálices normales') +
    us(474, 10, 160, 200, 'Bertin / joroba', el(554, 110, 40, 64, K.rin) + el(554, 110, 16, 30, K.seno) + pa('M548 96 L560 110 L548 124 Z', K.rin) + pa('M590 90 Q606 105 590 120', null, K.rin, 6), 'corteza normal'), 'Variantes anatómicas renales');

  Z['vejiga-prostata'] = D('Corte sagital de la pelvis masculina: la vejiga llena es la ventana; la próstata queda debajo. Pared vesical 3–5 mm; próstata ≈ 25 cc en jóvenes.', 640, 230,
    re(10, 10, 620, 210, K.fondo, 10, K.borde) + re(180, 40, 240, 110, K.liq, 40, '#c9d2d6') + tx(300, 100, 'vejiga', { a: 'middle', s: 15, c: K.mu }) + el(300, 175, 50, 30, '#7c6a5c') + tx(300, 180, 'próstata', { a: 'middle', s: 13 }) +
    pa('M240 130 Q250 105 262 92', null, K.az, 4) + pa('M360 130 Q350 105 338 92', null, K.ro, 4) + tx(150, 140, 'jets ureterales', { a: 'end', s: 13, c: K.az }) +
    tx(450, 60, 'pared 3–5 mm', { s: 13, mono: true, c: K.ac }) + tx(450, 80, 'vacía: más gruesa', { s: 12, mono: true, c: K.mu }) + tx(450, 175, 'L × A × Al × 0,52', { s: 13, mono: true, c: K.ac }), 'Vejiga y próstata normales');

  Z['bazo-normal'] = D('Bazo en medialuna: longitud &lt; 12 cm (Bates) y vena esplénica &lt; 9 mm. Esplenúnculo junto al hilio. Suprarrenal en V, Y o λ con alas ≤ 2 mm.', 640, 230,
    re(10, 10, 400, 210, K.fondo, 10, K.borde) + pa('M60 70 Q200 10 340 80 Q300 120 260 110 Q240 130 250 160 Q160 175 70 140 Q40 105 60 70 Z', '#6f7c8e') +
    ci(245, 128, 6, K.ro) + ci(258, 140, 7, K.az) + ci(285, 160, 10, '#6f7c8e', '#9aa8b0') + tx(300, 185, 'esplenúnculo', { s: 12, mono: true, c: K.mu }) + ln(60, 190, 340, 190, K.ac, 2) + tx(200, 208, 'longitud &lt; 12 cm', { a: 'middle', s: 13, mono: true, c: K.ac }) + tx(200, 95, 'bazo', { a: 'middle', s: 15 }) +
    re(430, 10, 200, 210, K.fondo, 10, K.borde) + [['V', 470], ['Y', 530], ['λ', 590]].map(function (f) { return tx(f[1], 120, f[0], { a: 'middle', s: 46, w: 700, c: K.ac }); }).join('') + tx(530, 180, 'suprarrenal', { a: 'middle', s: 13, c: K.mu }), 'Bazo y suprarrenal normales');

  Z['bosniak'] = D('Clasificación de Bosniak (Bates, tabla 7.1): cuanto más pared gruesa, tabiques y partes sólidas que realzan, más riesgo de malignidad.', 640, 230,
    [['I', 'simple', ''], ['II', 'tabique fino', 't'], ['IIF', 'más tabiques', 'tt'], ['III', 'pared gruesa', 'g'], ['IV', 'sólido que realza', 's']].map(function (b, i) {
      var x = 6 + i * 127, cx = x + 60, extra = '';
      if (b[2].indexOf('t') === 0) extra += ln(cx - 28, 100, cx + 28, 100, K.hi, 1.5); if (b[2] === 'tt') extra += ln(cx, 72, cx, 128, K.hi, 1.5) + ci(cx + 18, 118, 3, K.hi);
      if (b[2] === 'g') extra += ci(cx, 100, 30, 'none', '#d7dde0') + '<circle cx="' + cx + '" cy="' + 100 + '" r="26" fill="none" stroke="#d7dde0" stroke-width="5"/>';
      if (b[2] === 's') extra += pa('M' + (cx - 18) + ' 112 Q' + cx + ' 70 ' + (cx + 20) + ' 108 Z', '#8a9aa2') + ci(cx, 100, 4, K.ro);
      var col = ['#4cc38a', '#4cc38a', '#e2c15a', '#f0884a', '#ef6a5f'][i];
      return re(x, 10, 120, 210, K.fondo, 10, K.borde) + ci(cx, 100, 30, K.liq, '#c9d2d6') + extra + tx(cx, 40, b[0], { a: 'middle', s: 20, w: 700, c: col }) + tx(cx, 160, b[1], { a: 'middle', s: 13 }) + tx(cx, 190, ['benigno', 'benigno', 'seguimiento', '≈ 50 % maligno', 'maligno'][i], { a: 'middle', s: 12, mono: true, c: col });
    }).join(''), 'Clasificación de Bosniak');

  Z['masas-renales'] = D('Tres focos brillantes en el riñón: el cálculo deja sombra; el angiomiolipoma es muy brillante y bien definido, sin sombra ni flujo; el carcinoma tiene bordes mal definidos y flujo, y puede invadir la vena renal.', 640, 240,
    us(6, 10, 205, 200, 'Cálculo', el(108, 110, 70, 40, K.rin) + ci(108, 104, 9, K.hi) + re(100, 112, 16, 80, '#05090b'), 'sombra posterior') +
    us(217, 10, 205, 200, 'Angiomiolipoma', el(319, 110, 70, 40, K.rin) + ci(330, 105, 16, '#eef2f3'), 'muy brillante, nítido') +
    us(428, 10, 206, 200, 'Carcinoma (CCR)', el(530, 110, 70, 40, K.rin) + pa('M540 85 Q575 80 580 105 Q585 135 555 138 Q530 140 528 115 Q525 92 540 85 Z', '#6a5a5c') + pa('M548 100 Q560 95 565 115', null, K.ro, 2) + ln(560, 138, 600, 175, K.az, 6), 'mal definido · vena renal'), 'Masas renales hiperecoicas');

  Z['litiasis-sitios'] = D('Dónde se impactan los cálculos y qué dilatan: unión pieloureteral, cruce de los vasos ilíacos y unión ureterovesical. Si la hidronefrosis es bilateral, buscar la causa en vejiga o próstata.', 640, 260,
    re(10, 10, 620, 240, K.fondo, 10, K.borde) + el(160, 80, 55, 60, K.rin) + el(165, 80, 26, 30, K.liq) + pa('M190 95 Q230 150 240 230', null, K.ve, 5) + re(380, 170, 160, 70, K.liq, 25, '#c9d2d6') + pa('M240 230 Q300 245 390 210', null, K.ve, 5) +
    ln(200, 160, 320, 140, K.ro, 4) + tx(325, 140, 'vasos ilíacos', { s: 12, mono: true, c: K.ro }) +
    [[198, 104, '1'], [232, 168, '2'], [386, 212, '3']].map(function (p) { return ci(p[0], p[1], 11, '#0c1114', K.ac) + tx(p[0], p[1] + 5, p[2], { a: 'middle', s: 13, c: K.ac, mono: true }); }).join('') +
    tx(330, 40, '1 · Unión pieloureteral', { s: 14 }) + tx(330, 62, '2 · Cruce de vasos ilíacos', { s: 14 }) + tx(330, 84, '3 · Unión ureterovesical', { s: 14 }) + tx(330, 110, 'cálculo &lt; 3 mm: difícil de ver', { s: 12.5, mono: true, c: K.mu }), 'Sitios de impactación de cálculos');

  Z['nefropatia'] = D('Tamaño y ecogenicidad orientan: riñón grande en procesos agudos; pequeño, brillante y de corteza fina en la enfermedad crónica (ABC pp. 36–37).', 640, 240,
    us(6, 10, 152, 200, 'Normal', el(82, 110, 46, 26, K.rin) + el(82, 110, 20, 10, K.seno), '9–12 cm') +
    us(162, 10, 152, 200, 'Aguda / PNA', el(238, 110, 56, 32, '#8a5a60') + el(238, 110, 20, 10, K.seno) + ci(222, 98, 7, '#5a3c40'), 'grande, focos') +
    us(318, 10, 152, 200, 'Crónica (ERC)', el(394, 110, 32, 18, '#d9c2c4') + el(394, 110, 14, 7, K.seno), '&lt; 9 cm, brillante') +
    us(474, 10, 160, 200, 'Absceso', el(554, 110, 54, 30, K.rin) + pa('M548 98 Q565 92 572 108 Q572 124 555 124 Q540 120 548 98 Z', '#1a2226', '#9aa8b0'), 'colección irregular'), 'Patrones de nefropatía');

  Z['vejiga-patologia'] = D('Dentro de la vejiga (ABC pp. 39–40): el cálculo se mueve y deja sombra; el tumor está fijo y tiene flujo; el divertículo comunica por un cuello; la HPB protruye en la base.', 640, 240,
    us(6, 10, 152, 200, 'Litiasis', re(36, 70, 92, 70, K.liq, 20) + ci(82, 132, 8, K.hi) + re(75, 140, 14, 50, '#05090b'), 'móvil + sombra') +
    us(162, 10, 152, 200, 'Tumor', re(192, 70, 92, 70, K.liq, 20) + pa('M200 140 Q206 112 222 118 Q236 108 240 140 Z', '#6b7a82') + pa('M214 136 Q220 122 228 130', null, K.ro, 2), 'fijo + flujo') +
    us(318, 10, 152, 200, 'Divertículo', re(340, 70, 80, 70, K.liq, 20) + ci(444, 105, 20, K.liq) + re(418, 100, 12, 10, K.liq), 'cuello visible') +
    us(474, 10, 160, 200, 'HPB', re(504, 60, 100, 75, K.liq, 20) + el(554, 140, 40, 22, '#7c6a5c') + pa('M534 134 Q554 108 574 134 Z', '#7c6a5c'), '&gt; 30 cc, protrusión'), 'Patología vesical');

  Z['suprarrenal-flujo'] = D('Masa suprarrenal: el tamaño, la grasa y el contexto deciden (Bates caps. 8 y 9).', 640, 300,
    caja(220, 10, 200, 44, ['Masa suprarrenal'], { b: K.ac, w: 700 }) +
    flecha(250, 54, 90, 88) + flecha(300, 54, 250, 88) + flecha(340, 54, 400, 88) + flecha(390, 54, 560, 88) +
    caja(6, 88, 150, 82, ['&lt; 3 cm, sin', 'cáncer conocido'], {}) + caja(166, 88, 150, 82, ['Muy brillante', '(grasa)'], {}) + caja(326, 88, 150, 82, ['HTA en crisis', 'catecolaminas'], {}) + caja(486, 88, 148, 82, ['Neonato'], {}) +
    flecha(81, 170, 81, 200) + flecha(241, 170, 241, 200) + flecha(401, 170, 401, 200) + flecha(560, 170, 560, 200) +
    caja(6, 200, 150, 88, ['Adenoma', 'control; &gt; 3 cm', 'o cáncer → TC'], { b: K.ok }) + caja(166, 200, 150, 88, ['Mielolipoma', 'benigno'], { b: K.ok }) + caja(326, 200, 150, 88, ['Feocromocitoma', 'NO biopsiar'], { b: K.bad }) + caja(486, 200, 148, 88, ['Hemorragia: se', 'licúa y reduce', 'Neuroblastoma: calcio'], { b: K.az, s: 13 }), 'Algoritmo de la masa suprarrenal');

  Z['bazo-patologia'] = D('Bazo y ganglios: esplenomegalia (&gt; 13 cm), infarto en cuña, linfoma con nódulos hipoecoicos, y cómo distinguir un ganglio benigno (oval con hilio) de uno patológico (redondo, sin hilio, ≥ 1,5 cm).', 640, 250,
    us(6, 10, 152, 200, 'Infarto', pa('M30 80 Q80 50 140 80 Q120 150 40 140 Z', '#6f7c8e') + pa('M120 82 L140 80 L128 130 Z', '#2a3238'), 'cuña periférica') +
    us(162, 10, 152, 200, 'Linfoma', pa('M186 80 Q236 50 296 80 Q276 150 196 140 Z', '#6f7c8e') + ci(220, 100, 9, '#2a3238') + ci(250, 115, 11, '#2a3238') + ci(270, 92, 7, '#2a3238'), 'nódulos oscuros') +
    us(318, 10, 152, 200, 'Trauma', pa('M342 80 Q392 50 452 80 Q432 150 352 140 Z', '#6f7c8e') + pa('M352 80 Q392 56 440 76 Q395 70 356 92 Z', '#1a2226'), 'hematoma subcapsular') +
    us(474, 10, 160, 200, 'Ganglios', el(512, 96, 22, 12, '#3b4448') + el(512, 96, 8, 4, '#c9d2d6') + tx(512, 126, 'oval', { a: 'middle', s: 11, mono: true, c: K.ok }) + ci(596, 96, 15, '#20282c') + tx(596, 126, 'redondo', { a: 'middle', s: 11, mono: true, c: K.bad }), 'hilio vs redondo'), 'Patología esplénica y ganglionar');

  Z['flujo-renal'] = D('Algoritmo urinario: primero descartar obstrucción; luego tamaño, ecos y clínica.', 640, 300,
    caja(220, 10, 200, 44, ['Clínica urinaria'], { b: K.ac, w: 700 }) +
    flecha(250, 54, 90, 88) + flecha(320, 54, 320, 88) + flecha(390, 54, 550, 88) +
    caja(6, 88, 168, 82, ['Cólico renal'], {}) + caja(236, 88, 168, 82, ['Fiebre + dolor', 'lumbar'], {}) + caja(466, 88, 168, 82, ['Creatinina ↑'], {}) +
    flecha(90, 170, 90, 200) + flecha(320, 170, 320, 200) + flecha(550, 170, 550, 200) +
    caja(6, 200, 168, 88, ['Hidronefrosis + cálculo', 'sin dilatación:', 'comparar IR'], { b: K.az, s: 13 }) + caja(236, 200, 168, 88, ['Ecos en la pelvis', '= pionefrosis', '→ nefrostomía'], { b: K.bad, s: 13 }) + caja(466, 200, 168, 88, ['¿Obstrucción?', '&lt; 9 cm brillante', '= crónica'], { b: K.az, s: 13 }), 'Algoritmo urinario');

  // ================= ABDOMINAL III =================
  Z['compresion'] = D('Compresión graduada (Puylaert): la presión lenta desplaza el gas; el intestino normal se aplasta, el apéndice inflamado no.', 640, 230,
    us(10, 10, 300, 190, 'Sin presión', ci(160, 90, 30, '#1a2226', '#9aa8b0') + pa('M140 80 Q160 70 180 80', null, K.hi, 4) + re(130, 105, 60, 70, '#0b1114'), 'gas: sombra sucia') +
    us(330, 10, 300, 190, 'Con presión lenta', re(440, 46, 80, 14, K.ac, 4) + flecha(480, 62, 480, 82, K.ac) + el(440, 120, 34, 10, '#3b4448') + tx(440, 150, 'asa normal', { a: 'middle', s: 12, mono: true, c: K.ok }) + ci(540, 118, 16, '#2a3236', '#d7dde0') + tx(540, 152, 'apéndice', { a: 'middle', s: 12, mono: true, c: K.bad }), 'normal se aplasta · apéndice no'), 'Compresión graduada');

  Z['liquido-libre'] = D('Cómo se ve el líquido peritoneal: anecoico (trasudado), con ecos o tabiques (sangre, pus, cáncer, TB), con omento engrosado (carcinomatosis) o una línea brillante con reverberación (neumoperitoneo).', 640, 250,
    us(6, 10, 152, 200, 'Simple', pa('M30 130 Q82 110 134 130 L134 170 Q82 190 30 170 Z', K.liq), 'anecoico') +
    us(162, 10, 152, 200, 'Complicado', pa('M186 130 Q238 110 290 130 L290 170 Q238 190 186 170 Z', '#141b1e') + ln(210, 128, 220, 178, K.hi, 1) + ln(250, 120, 262, 182, K.hi, 1) + ci(230, 150, 2, K.hi) + ci(270, 160, 2, K.hi), 'ecos, tabiques') +
    us(318, 10, 152, 200, 'Carcinomatosis', pa('M342 120 Q394 110 446 120 L446 175 Q394 190 342 175 Z', K.liq) + pa('M342 100 Q394 86 446 100 L446 116 Q394 106 342 116 Z', '#7a8890') + ci(370, 140, 6, '#5d6f78') + ci(420, 150, 5, '#5d6f78'), 'pastel omental') +
    us(474, 10, 160, 200, 'Neumoperitoneo', ln(500, 62, 608, 62, K.hi, 4) + [0, 1, 2, 3].map(function (k) { return ln(500, 84 + k * 22, 608, 84 + k * 22, K.hi, 2.5 - k * 0.5); }).join(''), 'línea + reverberación'), 'Líquido libre peritoneal');

  Z['retroperitoneo'] = D('Una masa retroperitoneal engloba los grandes vasos y los desplaza hacia delante. Las adenopatías del linfoma rodean y elevan la aorta («aorta flotante»).', 640, 240,
    us(10, 10, 300, 200, 'Normal', ci(130, 150, 18, K.ro) + el(190, 150, 22, 14, K.az) + pa('M120 200 Q160 170 200 200 Z', '#c9d2d6'), 'aorta y VCI sobre la columna') +
    us(330, 10, 300, 200, 'Adenopatías / masa', ci(450, 110, 18, K.ro) + el(510, 112, 22, 14, K.az) + ci(430, 150, 18, '#2a3236') + ci(470, 152, 20, '#2a3236') + ci(510, 150, 17, '#2a3236') + ci(450, 128, 14, '#2a3236') + pa('M440 200 Q480 170 520 200 Z', '#c9d2d6') + flecha(560, 150, 560, 110, K.ac), 'vasos englobados y desplazados'), 'Masas retroperitoneales');

  Z['vci-mesenterico'] = D('VCI: colapsa al inspirar (normal o hipovolemia) o queda pletórica (insuficiencia cardíaca, taponamiento). Mesenterio: la VMS va a la derecha de la AMS; si está a la izquierda, sospechar malrotación; si se enrosca, vólvulo («remolino»).', 640, 240,
    us(6, 10, 205, 200, 'VCI', re(40, 62, 130, 20, K.az, 10) + tx(105, 100, 'colapsa &gt; 50 %', { a: 'middle', s: 12, mono: true, c: K.ok }) + re(40, 112, 130, 40, K.az, 20) + tx(105, 172, 'pletórica', { a: 'middle', s: 12, mono: true, c: K.bad }), '') +
    us(217, 10, 205, 200, 'Normal', ci(300, 120, 12, K.ro) + ci(335, 120, 14, K.az) + tx(300, 152, 'AMS', { a: 'middle', s: 12, mono: true, c: K.mu }) + tx(335, 152, 'VMS', { a: 'middle', s: 12, mono: true, c: K.mu }), 'VMS a la derecha') +
    us(428, 10, 206, 200, 'Vólvulo', ci(530, 120, 12, K.ro) + pa('M530 92 A28 28 0 1 1 502 120 A20 20 0 1 1 530 140', null, K.az, 5), 'remolino → cirugía'), 'VCI y sistema mesentérico');

  Z['apendicitis'] = D('Apendicitis en corte transversal: imagen en diana &gt; 6 mm que no se comprime, con grasa brillante alrededor y, a veces, apendicolito con sombra (ABC p. 42).', 640, 240,
    us(10, 10, 300, 200, 'Normal', ci(160, 120, 14, '#3b4448', '#9aa8b0') + ci(160, 120, 5, K.hi), '≤ 6 mm, compresible') +
    us(330, 10, 300, 200, 'Apendicitis', ci(480, 115, 46, '#7a8890') + ci(480, 115, 30, '#2a3236', '#d7dde0') + ci(480, 115, 14, '#11171a') + ci(486, 112, 6, K.hi) + re(480, 118, 12, 60, '#05090b') + pa('M520 160 Q540 175 560 170', null, K.liq, 6), '&gt; 6 mm · grasa · fecalito'), 'Apendicitis');

  Z['obstruccion-pediatria'] = D('Patrones del tubo digestivo: obstrucción con asas &gt; 3 cm llenas de líquido (válvulas en «teclado»), invaginación en donut, píloro engrosado y tumor en pseudorriñón.', 640, 250,
    us(6, 10, 152, 200, 'Obstrucción', re(30, 90, 104, 60, K.liq, 14) + [0, 1, 2, 3, 4].map(function (k) { return ln(42 + k * 20, 92, 42 + k * 20, 112, K.hi, 3); }).join(''), 'asas &gt; 3 cm') +
    us(162, 10, 152, 200, 'Invaginación', ci(238, 115, 34, '#cfd7da') + ci(238, 115, 26, '#3b4448') + ci(238, 115, 17, '#cfd7da') + ci(238, 115, 9, '#3b4448'), 'donut 3 m–3 a') +
    us(318, 10, 152, 200, 'Píloro (EHP)', el(394, 115, 50, 22, '#3b4448') + el(394, 115, 44, 6, K.hi) + tx(394, 160, '≥ 3 mm · ≥ 16 mm', { a: 'middle', s: 12, mono: true, c: K.ac }), 'lactante 6 sem.') +
    us(474, 10, 160, 200, 'Tumor', el(554, 115, 54, 28, '#3b4448') + el(566, 112, 14, 6, K.hi), 'pseudorriñón'), 'Obstrucción y patología pediátrica');

  Z['flujo-abdomen'] = D('Dolor abdominal agudo por zonas: qué buscar primero en la ecografía (Bates cap. 10; ABC pp. 41–43).', 640, 300,
    caja(220, 10, 200, 44, ['Dolor abdominal agudo'], { b: K.ac, w: 700 }) +
    flecha(250, 54, 90, 88) + flecha(320, 54, 320, 88) + flecha(390, 54, 550, 88) +
    caja(6, 88, 168, 82, ['Fosa ilíaca derecha'], {}) + caja(236, 88, 168, 82, ['Niño / lactante'], {}) + caja(466, 88, 168, 82, ['Shock + dolor', 'lumbar'], {}) +
    flecha(90, 170, 90, 200) + flecha(320, 170, 320, 200) + flecha(550, 170, 550, 200) +
    caja(6, 200, 168, 88, ['Apéndice &gt; 6 mm', 'no visto ≠ descartado', '→ TC si duda'], { b: K.az, s: 13 }) + caja(236, 200, 168, 88, ['Píloro, donut,', 'remolino'], { b: K.az, s: 13 }) + caja(466, 200, 168, 88, ['AAA: quirófano', 'FAST: líquido', 'ectópico en mujer'], { b: K.bad, s: 13 }), 'Algoritmo del abdomen agudo');

  // ================= ABDOMINAL III · material de clase =================
  Z['compartimentos-peritoneales'] = D('Cavidad peritoneal (clase, diap. 3–6): el mesocolon transverso separa el compartimento supramesocólico del inframesocólico; los canales paracólicos los comunican y el líquido baja a los recesos más declives (Morison arriba, Douglas o rectovesical en la pelvis).', 640, 330,
    pa('M150 20 Q320 0 490 20 L520 300 Q320 326 120 300 Z', '#16222a', K.borde) +
    tx(320, 42, 'SUPRAMESOCÓLICO', { a: 'middle', s: 15, w: 700 }) + lineas(320, 62, ['subfrénicos · perihepático · periesplénico', 'transcavidad de los epiplones'], { a: 'middle', s: 12.5, c: K.mu, dy: 16 }) +
    pa('M165 92 Q180 82 215 86 L218 122 Q190 126 165 118 Z', K.hig) + tx(190, 140, 'hígado', { a: 'middle', s: 11, mono: true, c: K.mu }) +
    el(472, 102, 24, 16, '#9a7a8a') + tx(472, 136, 'bazo', { a: 'middle', s: 11, mono: true, c: K.mu }) +
    ci(232, 120, 8, K.az) + tx(246, 124, 'Morison', { s: 12, c: K.az, w: 700 }) +
    ci(444, 120, 8, K.az) + tx(432, 124, 'esplenorrenal', { a: 'end', s: 12, c: K.az, w: 700 }) +
    re(150, 150, 340, 12, K.ac, 6) + tx(320, 178, 'mesocolon transverso', { a: 'middle', s: 12.5, mono: true, c: K.ac }) +
    tx(320, 206, 'INFRAMESOCÓLICO', { a: 'middle', s: 15, w: 700 }) + tx(320, 222, 'raíz del mesenterio (oblicua)', { a: 'middle', s: 12.5, c: K.mu }) +
    ln(410, 232, 262, 268, K.mu, 3, '6 4') +
    re(150, 166, 26, 112, 'rgba(77,143,232,.25)', 10) + re(464, 166, 26, 112, 'rgba(77,143,232,.25)', 10) +
    tx(132, 222, 'canal', { a: 'end', s: 12, c: K.az }) + tx(132, 238, 'paracólico D', { a: 'end', s: 12, c: K.az }) +
    tx(508, 222, 'canal', { s: 12, c: K.az }) + tx(508, 238, 'paracólico I', { s: 12, c: K.az }) +
    flecha(163, 176, 163, 272, K.az) + flecha(226, 128, 168, 168, K.az) +
    el(320, 290, 76, 18, K.liq, K.az) + tx(320, 295, 'Douglas / rectovesical', { a: 'middle', s: 12, c: K.fg, w: 700 }), 'Compartimentos peritoneales');

  Z['barrido-peritoneal'] = D('Protocolo práctico de la clase (diap. 9–10): ayuno de 6–8 h, decúbito supino, convexo de 2–5 MHz y lineal de 7–15 MHz para el peritoneo parietal; recorrer seis regiones buscando líquido, engrosamiento, irregularidad, masas o colecciones.', 640, 360,
    [['Hipocondrio D', 'hígado · subfrénico', 'Morison'], ['Epigastrio', 'lig. falciforme', 'región gastrohepática'], ['Hipocondrio I', 'bazo · subfrénico', 'esplenorrenal'], ['Flanco D', 'canal paracólico D', ''], ['Mesogastrio', 'asas · mesenterio', 'espacios interasas'], ['Flanco I', 'canal paracólico I', '']].map(function (k, i) {
      var x = 10 + (i % 3) * 210, y = 10 + Math.floor(i / 3) * 92;
      return re(x, y, 200, 84, '#16222a', 10, K.borde) + ci(x + 22, y + 22, 13, '#0b1114', K.ac) + tx(x + 22, y + 27, String(i + 1), { a: 'middle', s: 13, w: 700, c: K.ac }) + tx(x + 42, y + 27, k[0], { s: 14.5, w: 700 }) + lineas(x + 14, y + 52, [k[1], k[2]], { s: 12.5, c: K.mu, dy: 17 });
    }).join('') +
    re(220, 194, 200, 70, '#16222a', 10, K.az) + ci(242, 216, 13, '#0b1114', K.az) + tx(242, 221, '7', { a: 'middle', s: 13, w: 700, c: K.az }) + tx(262, 221, 'Pelvis', { s: 14.5, w: 700 }) + tx(234, 246, 'Douglas / rectovesical', { s: 12.5, c: K.mu }) +
    caja(10, 280, 300, 70, ['Convexo 2–5 MHz → todo el abdomen', 'Lineal 7–15 MHz → peritoneo parietal'], { b: K.ac, s: 13, dy: 20 }) +
    caja(330, 280, 300, 70, ['En cada región: líquido · engrosamiento', 'irregularidad · masas · colecciones'], { b: K.ok, s: 13, dy: 20 }), 'Barrido peritoneal por regiones');

  Z['fascias-retroperitoneo'] = D('Retroperitoneo en corte transversal (clase, diap. 7–8): la fascia renal anterior (Gerota) y la posterior (Zuckerkandl) encierran el espacio perirrenal; se unen lateralmente en la fascia lateroconal. Delante queda el pararrenal anterior (páncreas, duodeno, colon) y detrás el pararrenal posterior (grasa).', 640, 320,
    re(10, 10, 620, 28, '#1d2a31', 6) + tx(320, 29, 'peritoneo parietal posterior → cavidad peritoneal por delante', { a: 'middle', s: 12.5, c: K.mu }) +
    re(10, 44, 620, 70, 'rgba(240,184,74,.10)', 8) + tx(24, 66, 'PARARRENAL ANTERIOR', { s: 13, w: 700, c: K.ac }) + tx(24, 84, 'páncreas · duodeno (2.ª–4.ª) · colon asc./desc.', { s: 12.5, c: K.mu }) +
    el(470, 84, 70, 16, '#b58f6a') + tx(470, 89, 'páncreas', { a: 'middle', s: 11.5, mono: true, c: '#10181c' }) +
    el(260, 196, 160, 66, 'rgba(201,117,125,.12)', K.rin) + el(260, 196, 52, 32, K.rin) + el(260, 196, 22, 12, K.seno) +
    tx(160, 200, 'PERIRRENAL', { a: 'middle', s: 13, w: 700, c: K.rin }) + tx(260, 246, 'riñón · suprarrenal · grasa', { a: 'middle', s: 11, c: K.fg }) +
    pa('M100 196 A160 66 0 0 1 420 196', null, K.az, 3) + tx(330, 124, 'Gerota (anterior)', { s: 12.5, c: K.az, w: 700 }) +
    pa('M100 196 A160 66 0 0 0 420 196', null, K.mo, 3) +
    pa('M420 196 Q500 210 600 150', null, K.ve, 3) + tx(520, 216, 'lateroconal', { s: 12.5, c: K.ve, w: 700 }) +
    re(10, 270, 620, 40, 'rgba(159,176,185,.10)', 8) + tx(24, 295, 'PARARRENAL POSTERIOR: grasa hasta la pared abdominal posterior', { s: 13, w: 700, c: K.fg }) +
    tx(60, 252, 'Zuckerkandl', { s: 12.5, c: K.mo, w: 700 }) + tx(60, 236, '(posterior)', { s: 11.5, c: K.mo }), 'Fascias y espacios retroperitoneales');

  Z['colecciones-peritoneales'] = D('Patologías del peritoneo (clase de patologías, diap. 3–20): la ascitis es anecoica y separa las asas; el hemoperitoneo y la peritonitis tienen ecos; el absceso es una colección localizada de pared gruesa, con detritos, septos y a veces gas.', 640, 250,
    us(6, 10, 152, 200, 'Ascitis', pa('M28 110 Q82 96 136 110 L136 176 Q82 190 28 176 Z', K.liq) + el(66, 140, 16, 9, '#5d6f78') + el(104, 152, 16, 9, '#5d6f78'), 'anecoica, asas flotan') +
    us(162, 10, 152, 200, 'Hemoperitoneo', pa('M184 110 Q238 96 292 110 L292 176 Q238 190 184 176 Z', '#141b1e') + [[206, 130], [230, 160], [262, 126], [276, 158], [216, 150]].map(function (q) { return ci(q[0], q[1], 2, '#9aa8b0'); }).join('') + el(250, 150, 20, 12, '#6f7e86'), 'ecos · coágulo') +
    us(318, 10, 152, 200, 'Peritonitis', re(340, 96, 108, 8, K.hi, 3) + pa('M340 112 Q394 104 448 112 L448 170 Q394 182 340 170 Z', '#141b1e') + ln(368, 112, 376, 170, K.hi, 1) + ln(414, 110, 420, 172, K.hi, 1) + re(340, 174, 108, 10, '#9aa8b0', 3), 'peritoneo grueso · grasa') +
    us(474, 10, 160, 200, 'Absceso', ci(554, 140, 40, '#20282c', '#d7dde0') + ci(540, 150, 3, K.hi) + ci(566, 156, 3, K.hi) + ln(530, 130, 580, 160, K.hi, 1) + ln(538, 112, 572, 112, K.hi, 3) + ln(542, 120, 568, 120, K.hi, 2) + ln(546, 127, 564, 127, K.hi, 1), 'pared gruesa · gas'), 'Colecciones peritoneales');

  Z['apendicitis-complicaciones'] = D('Signos de complicación de la apendicitis (clase de patologías, diap. 16): absceso periapendicular, líquido libre, pérdida de continuidad de la pared (perforación), plastrón y apendicolito fuera de la luz.', 640, 250,
    us(6, 10, 152, 200, 'Absceso', ci(82, 130, 34, '#20282c', '#d7dde0') + ci(82, 130, 12, '#3b4448', '#9aa8b0'), 'colección compleja') +
    us(162, 10, 152, 200, 'Perforación', pa('M210 130 A28 28 0 1 1 266 130', null, '#d7dde0', 5) + pa('M266 130 A28 28 0 0 1 244 156', null, '#d7dde0', 5) + flecha(290, 170, 228, 152, K.bad) + ci(238, 130, 11, '#3b4448'), 'pared discontinua') +
    us(318, 10, 152, 200, 'Plastrón', el(394, 130, 52, 34, '#6f7e86') + ci(380, 126, 10, '#3b4448', '#d7dde0') + el(412, 140, 14, 8, '#3b4448', '#9aa8b0') + el(398, 112, 14, 7, '#3b4448', '#9aa8b0'), 'masa: apéndice + asas') +
    us(474, 10, 160, 200, 'Apendicolito', ci(530, 120, 13, '#3b4448', '#9aa8b0') + ci(584, 136, 7, K.hi) + re(578, 143, 12, 36, '#05090b') + flecha(560, 80, 580, 124, K.ac), 'fuera de la luz'), 'Complicaciones de la apendicitis');

  Z['aorta-patologia'] = D('Patología aórtica de la clase (diap. 16–26): clasificación del aneurisma por diámetro (pared externa a pared externa) y los cuatro patrones que hay que reconocer.', 640, 340,
    us(6, 10, 152, 200, 'AAA + trombo', ci(82, 130, 40, '#9aa8b0') + ci(82, 130, 34, '#4c5a61') + ci(90, 126, 20, K.ro) + ln(42, 178, 122, 178, K.ac, 2) + tx(82, 194, '≥ 3,0 cm', { a: 'middle', s: 12, mono: true, c: K.ac }), 'trombo mural') +
    us(162, 10, 152, 200, 'Disección', ci(238, 130, 34, '#9aa8b0') + ci(238, 130, 30, '#2a3236') + pa('M210 116 Q238 140 266 116', null, K.hi, 3) + tx(238, 112, 'falsa', { a: 'middle', s: 11, mono: true, c: K.mu }) + tx(238, 147, 'verdadera', { a: 'middle', s: 9, mono: true, c: K.ro }), 'colgajo intimal') +
    us(318, 10, 152, 200, 'Aterosclerosis', ci(394, 120, 26, '#9aa8b0') + ci(394, 120, 22, K.ro) + pa('M374 106 Q384 98 396 100 L392 110 Q382 110 376 116 Z', K.hi) + re(376, 140, 20, 50, '#05090b'), 'placa con sombra') +
    us(474, 10, 160, 200, 'Pseudoaneurisma', ci(524, 140, 20, K.ro) + re(540, 134, 22, 10, K.ro) + ci(590, 120, 28, K.az) + pa('M590 92 A28 28 0 0 1 590 148 A14 14 0 0 1 590 120 A14 14 0 0 0 590 92 Z', K.ro), 'yin-yang · cuello') +
    [['&lt; 2,5', 'normal', K.ok], ['2,5–2,9', 'ectasia', K.am], ['3,0–3,9', 'pequeño', K.ac], ['4,0–4,9', 'mediano', K.ac], ['5,0–5,4', 'grande', K.bad], ['≥ 5,5', 'reparar (♂)', K.bad]].map(function (k, i) {
      var x = 10 + i * 104;
      return re(x, 250, 98, 40, K.fondo, 6, k[2]) + tx(x + 49, 268, k[0], { a: 'middle', s: 13, mono: true, w: 700, c: k[2] }) + tx(x + 49, 284, k[1], { a: 'middle', s: 12, c: K.fg });
    }).join('') + tx(320, 318, 'diámetro aórtico máximo (cm)', { a: 'middle', s: 12.5, c: K.mu }), 'Patología de la aorta');

  Z['vci-patologia'] = D('Patologías de la VCI (clase, diap. 28–38): trombo sin flujo y no compresible; dilatada con poca variación respiratoria; comprimida por una masa; Budd-Chiari sin flujo en las venas hepáticas; trombo tumoral con vasos dentro.', 640, 470,
    us(6, 10, 205, 200, 'Trombosis', re(30, 110, 156, 34, K.az, 16) + re(70, 112, 80, 30, '#6f7e86', 14), 'sin flujo · no comprime') +
    us(217, 10, 205, 200, 'Dilatación', re(244, 92, 150, 22, K.az, 11) + re(244, 128, 150, 30, K.az, 15) + tx(319, 107, 'espiración', { a: 'middle', s: 11, mono: true, c: '#0b1114' }) + tx(319, 148, 'inspiración ≈ igual', { a: 'middle', s: 11, mono: true, c: '#0b1114' }), '&gt; 2,1 cm · no colapsa') +
    us(428, 10, 206, 200, 'Compresión', pa('M450 110 L500 110 Q530 128 560 110 L610 110 L610 146 L450 146 Z', K.az) + el(530, 92, 30, 18, '#3b4448', '#9aa8b0') + tx(530, 96, 'masa', { a: 'middle', s: 11, mono: true, c: K.fg }), 'estrechamiento focal') +
    us(6, 240, 305, 200, 'Budd-Chiari', pa('M60 300 Q160 280 260 300 L250 400 Q160 420 70 400 Z', '#6b4a3a') + ln(100, 320, 150, 380, '#2a3236', 6, '4 6') + ln(220, 320, 170, 380, '#2a3236', 6, '4 6') + tx(158, 396, 'venas hepáticas sin flujo', { a: 'middle', s: 12, mono: true, c: K.bad }), 'hígado congestivo · ascitis') +
    us(329, 240, 305, 200, 'Invasión tumoral', re(352, 330, 260, 40, K.az, 20) + re(380, 334, 150, 32, '#6f7e86', 14) + ln(400, 350, 440, 340, K.ro, 2) + ln(440, 340, 470, 356, K.ro, 2) + ln(470, 356, 505, 344, K.ro, 2) + el(380, 350, 36, 30, '#5d4d55') + tx(380, 300, 'tumor renal', { a: 'middle', s: 11, mono: true, c: K.mu }), 'vascularizado en Doppler'), 'Patología de la VCI');

  Z['mesentericas-patologia'] = D('Arterias mesentéricas (clase, diap. 40–46): la estenosis acelera el flujo (VPS de la AMS ≥ 275 cm/s ≈ ≥ 70 %); la trombosis ocurre en el origen sobre una placa; la embolia corta el flujo de forma brusca más distal en una arteria previamente sana.', 640, 320,
    [['Estenosis AMS', K.ac, 'VPS ≥ 275 cm/s'], ['Trombosis', K.bad, 'origen + placa'], ['Embolia', K.bad, 'corte brusco distal'], ['Aneurisma AMS', K.az, '&gt; 1,5 × calibre']].map(function (k, i) {
      var x = 6 + i * 158, base = re(x, 10, 152, 220, K.fondo, 10, K.borde) + tx(x + 76, 30, k[0], { a: 'middle', s: 14, w: 700 }) +
        re(x + 14, 50, 22, 160, K.ro, 8) + pa('M' + (x + 36) + ' 76 Q' + (x + 70) + ' 84 ' + (x + 78) + ' 120 L' + (x + 92) + ' 206', null, K.ro, 9) + tx(x + 25, 222, 'Ao', { a: 'middle', s: 11, mono: true, c: K.mu });
      var extra = '';
      if (i === 0) extra = ci(x + 46, 78, 6, K.hi) + pa('M' + (x + 60) + ' 92 l6 -10 l6 10 l6 -10 l6 10', null, K.am, 2) + tx(x + 112, 110, 'aliasing', { a: 'middle', s: 11, mono: true, c: K.am });
      if (i === 1) extra = ci(x + 44, 78, 8, K.hi) + pa('M' + (x + 44) + ' 80 Q' + (x + 66) + ' 86 ' + (x + 72) + ' 112', null, '#6f7e86', 10) + tx(x + 112, 110, 'sin flujo', { a: 'middle', s: 11, mono: true, c: K.bad });
      if (i === 2) extra = el(x + 82, 152, 7, 12, '#6f7e86') + pa('M' + (x + 84) + ' 166 L' + (x + 92) + ' 206', null, '#2a3236', 9) + tx(x + 118, 150, 'émbolo', { a: 'middle', s: 11, mono: true, c: K.bad });
      if (i === 3) extra = ci(x + 82, 140, 20, K.ro) + pa('M' + (x + 72) + ' 134 a10 10 0 1 1 10 14', null, K.az, 3) + tx(x + 124, 108, 'remolino', { a: 'middle', s: 11, mono: true, c: K.az });
      return base + extra + tx(x + 76, 246, k[2], { a: 'middle', s: 12, mono: true, c: k[1] });
    }).join('') +
    caja(6, 258, 628, 56, ['Isquemia: pared engrosada · sin peristaltismo · asas dilatadas · líquido libre · neumatosis', 'Una ecografía normal NO excluye la isquemia mesentérica'], { b: K.bad, s: 13, dy: 19 }), 'Patología de las arterias mesentéricas');

  Z['colecciones-retroperitoneo'] = D('Patologías del retroperitoneo (clase de patologías, diap. 25–29): hematoma y absceso son colecciones heterogéneas difíciles de ver; el absceso del psoas agranda el músculo. La TC (o la RM) define el origen y la extensión.', 640, 250,
    us(6, 10, 205, 200, 'Hematoma', pa('M60 100 Q110 84 160 104 Q176 140 150 172 Q100 186 58 164 Q44 130 60 100 Z', '#2a3236', '#7a8890') + el(100, 130, 22, 14, '#6f7e86') + ci(132, 150, 3, '#9aa8b0'), 'heterogéneo · TC de elección') +
    us(217, 10, 205, 200, 'Absceso', ci(319, 134, 40, '#20282c', '#d7dde0') + ln(296, 120, 342, 150, K.hi, 1) + ln(300, 104, 338, 104, K.hi, 3) + ln(304, 112, 334, 112, K.hi, 2) + ci(330, 150, 3, K.hi), 'detritos · septos · gas') +
    us(428, 10, 206, 200, 'Psoas', el(500, 140, 26, 40, '#5a4a4a') + el(566, 140, 44, 50, '#5a4a4a', '#d7dde0') + el(566, 140, 22, 26, '#20282c') + tx(500, 196, 'normal', { a: 'middle', s: 11, mono: true, c: K.ok }) + tx(566, 204, 'aumentado', { a: 'middle', s: 11, mono: true, c: K.bad }), 'colección intramuscular'), 'Colecciones retroperitoneales');

  Z['adenopatias'] = D('Adenopatías retroperitoneales (clase, diap. 30): nódulos hipoecoicos, redondeados, sin hilio graso, a veces en conglomerado. Localizaciones: paraaórtica, paracava, interaortocava e ilíaca.', 640, 250,
    us(6, 10, 205, 200, 'Ganglio normal', el(108, 122, 46, 22, '#3b4448') + el(108, 122, 20, 6, K.hi) + tx(108, 166, 'oval · hilio ecogénico', { a: 'middle', s: 11.5, mono: true, c: K.ok }), '') +
    us(217, 10, 205, 200, 'Patológico', ci(300, 122, 26, '#20282c') + ci(342, 128, 22, '#20282c') + ci(320, 96, 18, '#20282c') + tx(319, 172, 'redondo · sin hilio', { a: 'middle', s: 11.5, mono: true, c: K.bad }), 'conglomerado') +
    us(428, 10, 206, 200, 'Localización', ci(556, 140, 16, K.ro) + el(502, 140, 22, 14, K.az) + pa('M500 190 Q530 170 560 190 Z', '#c9d2d6') +
      ci(588, 126, 9, '#20282c', K.ac) + ci(530, 120, 8, '#20282c', K.ac) + ci(470, 124, 8, '#20282c', K.ac) +
      tx(598, 104, 'paraaórtica', { a: 'middle', s: 10.5, mono: true, c: K.ac }) + tx(530, 84, 'interaortocava', { a: 'middle', s: 10.5, mono: true, c: K.ac }) + tx(464, 104, 'paracava', { a: 'middle', s: 10.5, mono: true, c: K.ac }), 'pantalla: VCI a la izq. · Ao a la der.'), 'Adenopatías retroperitoneales');

  Z['informe'] = D('Estructura del informe modelo de la clase (diap. 48): técnica, hallazgos por compartimento y una conclusión breve que responde a la pregunta clínica.', 640, 300,
    caja(10, 10, 620, 50, ['TÉCNICA: convexo multifrecuencia · cortes longitudinales, transversales y oblicuos · maniobras dinámicas'], { b: K.ac, s: 13 }) +
    flecha(320, 60, 320, 78) +
    [['Peritoneo', 'líquido · colecciones'], ['Retroperitoneo', 'aorta · VCI'], ['Riñones', 'forma · DCM · pelvis'], ['Páncreas', 'ecogenicidad · focos'], ['Suprarrenales', 'masas'], ['Espacios RP', 'masas · colecciones']].map(function (k, i) {
      var x = 10 + (i % 3) * 210, y = 80 + Math.floor(i / 3) * 66;
      return re(x, y, 200, 58, '#16222a', 10, K.az) + tx(x + 100, y + 24, k[0], { a: 'middle', s: 14, w: 700 }) + tx(x + 100, y + 44, k[1], { a: 'middle', s: 12, c: K.mu });
    }).join('') + tx(10, 76, 'HALLAZGOS', { s: 12, w: 700, c: K.az }) +
    flecha(320, 212, 320, 230) +
    caja(10, 232, 620, 58, ['CONCLUSIÓN: sin líquido libre intraperitoneal · sin alteraciones retroperitoneales', 'en las regiones evaluadas'], { b: K.ok, s: 13, dy: 18 }), 'Modelo de informe');
})();
