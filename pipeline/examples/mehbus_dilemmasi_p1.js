// Part 1: Məhbus dilemması
(function () {
  const KW = [
    [C.yellow, ['yaxşılıq', 'yaxşılardan', 'yaxşıların', 'məhbus', 'dilemması', 'azadsan', 'sussa', 'susmaqla', 'yüz', 'ikinci', 'hissədə', 'kəsilmədi', 'oyun*', 'dəyişir']],
    [C.red, ['pis', 'canavarıdır', 'satsan', 'satsa', 'satmaq', 'beş', 'on', 'eqoizm', 'məğlub', 'kəsilməli', 'güclü', 'istifadə']]
  ];
  const scenes = [];
  const S = (s, e, draw, extra = {}) => scenes.push(Object.assign({ s, e, draw }, extra));

  // A: hook – good person gives gift, sly one takes it
  S(0, 3.75, (lt, t) => {
    const k = ease((lt - 1.3) / 1.2);
    const gx = lerp(430, 650, k), gy = 1105 - Math.sin(k * Math.PI) * 60;
    return floorRect() + spotlight(540) +
      tag(540, 330, '“YAXŞILIQ ETMƏ...”', 60, C.white, C.ink, -2, pop(lt, 0.05)) +
      person({ x: 330, face: lt > 2.6 ? 'sad' : 'happy', halo: true, arm: 'give', t, suit: '#3d6b8c' }) +
      person({ x: 750, face: 'smirk', arm: lt > 2.2 ? 'give' : 'down', flip: true, suit: '#3a3a46', hat: true, t }) +
      `<g transform="translate(${gx} ${gy})"><rect x="-38" y="-38" width="76" height="66" rx="6" fill="${C.red}"/><rect x="-6" y="-38" width="12" height="66" fill="${C.yellow}"/><rect x="-42" y="-48" width="84" height="18" rx="4" fill="#d22f3a"/></g>`;
  });
  // B: everyone keeps saying it
  S(3.75, 6.0, (lt, t) => {
    const msgs = [[300, 420, -4], [760, 520, 3], [330, 660, 2], [740, 760, -3], [420, 880, 0]];
    let b = '';
    msgs.forEach((m, i) => b += `<g transform="rotate(${m[2]} ${m[0]} ${m[1]})">${bubble(m[0], m[1], 'YAXŞILIQ ETMƏ!', 34, pop(lt, 0.1 + i * 0.28), C.white, C.red, 'none')}</g>`);
    return floorRect() + spotlight(540) + person({ x: 540, face: 'worried', t, suit: '#d39a2b' }) + b;
  });
  // C: but why doesn't it disappear? glowing heart
  S(6.0, 11.0, (lt, t) => {
    const beat = 1 + 0.07 * Math.max(0, Math.sin(t * 7.5)) ;
    const fade = lt > 2.0 && lt < 3.4 ? 0.35 + 0.65 * Math.abs(Math.cos((lt - 2) * 6)) : 1;
    return `<circle cx="540" cy="700" r="${330 * beat}" fill="url(#glowR)" opacity="${fade}"/>` +
      popG(heart(540, 720, 2.6 * beat, C.red, fade), 540, 700, pop(lt, 0.1)) +
      txt(540, 330, 'NİYƏ YOX OLMUR?', 74, C.yellow, { op: ap(lt, 3.3) }) +
      txt(870, 520, '?', 160, C.white, { op: ap(lt, 3.6), rot: 12 }) + txt(220, 560, '?', 120, C.white, { op: ap(lt, 3.9), rot: -14 });
  });
  // D: Darwin – strongest survives
  S(11.0, 14.25, (lt, t) => {
    const smallOp = 1 - ap(lt, 2.0, 0.8);
    return floorRect() + portrait(300, 470, 'DARVİN', { beard: true, suit: '#3b3b3b' }, pop(lt, 0.05)) +
      tag(720, 360, 'GÜCLÜ SAĞ QALIR', 40, C.red, C.white, 3, pop(lt, 1.6)) +
      person({ x: 780, s: 1.25, face: 'angry', suit: '#6b2f35', t }) +
      person({ x: 470, s: .65, face: 'worried', op: smallOp, t }) + person({ x: 360, s: .6, face: 'worried', op: smallOp, t }) + person({ x: 250, s: .6, face: 'sad', op: smallOp, t });
  });
  // E: Hobbes – man is wolf to man
  S(14.25, 17.75, (lt, t) => {
    return floorRect() + portrait(260, 450, 'HOBBS', { hair: '#cfcac0', suit: '#2b2b33' }, pop(lt, 0.05)) +
      wolf(720, 760, 1.6 * (0.9 + 0.1 * ap(lt, 1.6)), ap(lt, 1.4, .6) * 0.95) +
      person({ x: 720, face: 'smirk', suit: '#3a3a46', t }) +
            tag(700, 360, 'İNSAN İNSANIN CANAVARIDIR', 34, C.red, C.white, -3, pop(lt, 2.2));
  });
  // F: good ones should have vanished – but didn't
  S(17.75, 21.75, (lt, t) => {
    let p = '';
    const back = lt > 2.65;
    for (let i = 0; i < 5; i++) {
      const fadeOut = 1 - ap(lt, 0.6 + i * 0.3, 0.4);
      const op = back ? pop(lt, 2.65 + i * 0.07) : fadeOut;
      p += popG(person({ x: 140 + i * 200, s: .72, halo: true, face: back ? 'happy' : 'sad', suit: ['#3d6b8c', '#5b7f4a', '#8a5a3c', '#5b3d8a', '#2f6f73'][i], t }), 160 + i * 190, FLOOR, back ? op : 1, back ? 1 : fadeOut);
    }
    return floorRect() + (back ? `<rect width="${W}" height="${H}" fill="${C.yellow}" opacity="${0.12 * (1 - ap(lt, 2.7, 1))}"/>` : '') + p +
      txt(540, 420, back ? 'AMMA KƏSİLMƏDİ' : 'NƏSLİ KƏSİLMƏLİ İDİ', back ? 84 : 66, back ? C.yellow : C.red, { op: back ? ap(lt, 2.7, .2) : ap(lt, 0.5) });
  });
  // G: Title – Prisoner's dilemma, bars drop
  S(21.75, 25.75, (lt, t) => {
    return floorRect() + spotlight(540) + person({ x: 540, prisoner: true, face: 'worried', t }) +
      bars(260, 620, 560, 700, ap(lt, 2.35, .45)) +
      popG(txt(540, 400, 'MƏHBUS', 120, C.white) + txt(540, 520, 'DİLEMMASI', 110, C.yellow), 540, 450, pop(lt, 2.4, .45));
  });
  // H: two cells, offer
  S(25.75, 33.85, (lt, t) => {
    const cell = (x, name, face) => `<rect x="${x - 230}" y="500" width="460" height="820" fill="#10131b"/>` + person({ x, s: .9, prisoner: true, face, t }) + bars(x - 230, 520, 460, 790, ap(lt, 0.4 + (x > 540 ? .2 : 0), .4), 5) + txt(x, 470, name, 48, C.gray);
    const cop = ap(lt, 3.1, .4);
    return floorRect() + cell(290, 'A', lt > 5.2 ? 'worried' : 'neutral') + cell(790, 'B', lt > 5.2 ? 'worried' : 'neutral') +
      `<rect x="535" y="480" width="10" height="860" fill="#2a2f3d"/>` +
      person({ x: 540, y: FLOOR + 10, s: .62, hat: true, suit: '#2a2a30', face: 'smirk', op: cop, t }) +
      tag(540, 300, 'SATSAN → AZADSAN', 46, C.yellow, C.ink, -2, pop(lt, 4.9)) +
      tag(540, 395, 'O → 10 İL', 46, C.red, C.white, 2, pop(lt, 6.7));
  });
  // I: payoff matrix
  S(33.85, 39.25, (lt, t) => {
    const x0 = 210, y0 = 520, cw = 330, chh = 260;
    const cells = [[0, 0, '1 İL', '1 İL', C.green, 0.45], [1, 0, '0', '10 İL', '#555c6b', 0], [0, 1, '10 İL', '0', '#555c6b', 0], [1, 1, '5 İL', '5 İL', C.red, 3.4]];
    let m = txt(x0 + cw, y0 - 120, 'B', 54, C.gray) + txt(x0 + cw / 2, y0 - 40, 'SUSUR', 42, C.white) + txt(x0 + cw * 1.5, y0 - 40, 'SATIR', 42, C.white) +
      txt(x0 - 110, y0 + chh, 'A', 54, C.gray) + txt(x0 - 40, y0 + chh / 2 + 14, 'SUSUR', 34, C.white, { rot: -90 }) + txt(x0 - 40, y0 + chh * 1.5 + 14, 'SATIR', 34, C.white, { rot: -90 });
    cells.forEach(([cx, cy, a, b, col, ht], i) => {
      const hl = col !== '#555c6b' ? ap(lt, ht, .3) : 0;
      const x = x0 + cx * cw, y = y0 + cy * chh;
      m += popG(`<rect x="${x + 8}" y="${y + 8}" width="${cw - 16}" height="${chh - 16}" rx="18" fill="${hl ? col : '#2a2f3d'}" opacity="${hl ? .9 : 1}"/>` +
        txt(x + cw / 2, y + chh / 2 - 10, 'A: ' + a, 44, C.white) + txt(x + cw / 2, y + chh / 2 + 56, 'B: ' + b, 44, C.white), x + cw / 2, y + chh / 2, pop(lt, 0.05 + i * 0.08));
    });
    return m;
  });
  // J: thinking – betraying is always better
  S(39.25, 45.55, (lt, t) => {
    const mirror = lt > 4.7;
    const px = mirror ? 760 : 320;
    const inner1 = txt(0, -14, 'O SUSSA:', 40, C.ink) + txt(0, 46, 'SAT → 0 İL', 46, C.red);
    const inner2 = txt(0, -14, 'O SATSA:', 40, C.ink) + txt(0, 46, 'SAT → 5 İL', 46, C.red);
    return floorRect() + spotlight(px) +
      person({ x: 320, prisoner: true, face: mirror ? 'neutral' : 'smirk', t, op: mirror ? .45 : 1 }) +
      person({ x: 760, prisoner: true, face: mirror ? 'smirk' : 'neutral', flip: true, t, op: mirror ? 1 : .45 }) +
      g(thought(0, 0, inner1, 175, pop(lt - (mirror ? 4.7 : 0), 1.4)), `translate(${mirror ? 780 : 300} 430)`) +
      g(thought(0, 0, inner2, 175, pop(lt - (mirror ? 4.7 : 0), 2.2)), `translate(${mirror ? 400 : 680} 640)`) +
      tag(540, 280, 'SATMAQ SƏRFƏLİDİR', 48, C.red, C.white, -2, pop(lt, 3.6));
  });
  // K: both get 5 years; could have had 1
  S(45.55, 50.65, (lt, t) => {
    const ghost = ap(lt, 2.4, .4);
    return floorRect() + person({ x: 320, prisoner: true, face: 'sad', t }) + person({ x: 760, prisoner: true, face: 'sad', t, flip: true }) +
      bars(120, 640, 840, 680, ap(lt, 0.15, .35), 9) +
      tag(320, 540, '5 İL', 64, C.red, C.white, -4, pop(lt, 1.3)) + tag(760, 540, '5 İL', 64, C.red, C.white, 4, pop(lt, 1.45)) +
      g(tag(540, 330, 'HALBUKİ: 1 İL', 50, C.green, C.ink, 0, 1), '', ghost);
  });
  // L: smart selfishness = two losers
  S(50.65, 54.05, (lt, t) => {
    return floorRect() + person({ x: 330, prisoner: true, face: 'sad', s: .9, t }) + person({ x: 750, prisoner: true, face: 'sad', s: .9, t, flip: true }) +
      popG(txt(540, 420, 'AĞILLI EQOİZM', 92, C.red) + txt(540, 540, '=', 90, C.white) + txt(540, 660, 'İKİ UDUZAN', 92, C.white), 540, 540, pop(lt, 0.4, .45));
  });
  // M: what if repeated 100 times
  S(54.05, 57.2, (lt, t) => {
    const n = Math.max(1, Math.round(lerp(1, 100, easeOut((lt - 1.5) / 1.2))));
    const sp = lt > 1.4 ? Math.sin(t * 18) * 3 : 0;
    return floorRect() + person({ x: 290, prisoner: true, face: 'worried', t }) + person({ x: 790, prisoner: true, face: 'worried', flip: true, t }) +
      `<rect x="420" y="1080" width="240" height="20" rx="8" fill="#4a3628"/><rect x="520" y="1100" width="40" height="200" fill="#3a2a20"/>` +
      popG(`<circle cx="540" cy="560" r="190" fill="none" stroke="${C.yellow}" stroke-width="12" stroke-dasharray="40 26" transform="rotate(${t * 60} 540 560)"/>` + txt(540 + sp, 600, '×' + n, 130, C.yellow), 540, 560, pop(lt, 0.2));
  });
  // N: everything changes -> part 2 teaser
  S(57.2, 70, (lt, t) => {
    const end = lt > 1.95;
    return (end ? `<circle cx="540" cy="760" r="520" fill="url(#glowY)" opacity="${0.5 + 0.2 * Math.sin(t * 3)}"/>` : '') +
      popG(txt(540, 640, 'HƏR ŞEY', 110, C.white) + txt(540, 770, 'DƏYİŞİR', 120, C.yellow), 540, 700, end ? 1 - ap(lt, 1.95, .2) : pop(lt, 0.15)) +
      popG(tag(540, 560, 'DAVAMI', 54, C.white, C.ink, -3, 1) + txt(540, 780, '2-Cİ HİSSƏ', 120, C.yellow) + txt(540, 920, '→', 130, C.white, { op: 0.6 + 0.4 * Math.sin(t * 6) }) + heart(540, 1120, 1.1, C.red), 540, 760, pop(lt, 2.1, .5));
  });
  window.PART = { scenes, KW, duration: 62.6 };
})();
