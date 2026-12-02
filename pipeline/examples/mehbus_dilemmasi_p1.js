// Part 1 (uzadılmış): Məhbus dilemması — zamanlama sözlərə bağlıdır
window.PART_FN = function (at, words) {
  const KW = [
    [C.yellow, ['yaxşılıq', 'yaxşılardan', 'yaxşıların', 'məhbus', 'dilemması', 'azadsan', 'sussa', 'susmaqla', 'yüz', 'ikinci', 'hissədə', 'kəsilmədi', 'oyun*', 'dəyişir', 'neş', 'tarazlığı', 'eyni']],
    [C.red, ['pis', 'canavarıdır', 'satsan', 'satsa', 'satmaq', 'beş', 'on', 'uduzur', 'kəsilməli', 'güclü', 'istifadə', 'tələ', 'savaşı', 'silahlanan', 'güvənməyən']]
  ];
  const scenes = [];
  const S = (s, e, draw, extra = {}) => scenes.push(Object.assign({ s, e, draw }, extra));
  const end = words[words.length - 1].e;
  const T = {
    bu1: at('bu', 1), bes1: at('bəs', 1), darvin: at('darvinə'), hobbs: at('hobbsa'), insan: at('canavarıdır'), onda: at('onda'), amma: at('amma'),
    cavab: at('cavab'), mehbus: at('məhbus'), iki: at('iki'), danisa: at('danışa'), her: at('deyirlər'), satsan: at('satsan'), on: at('on'),
    ikisi1: at('ikisi də'), sussa: at('sussa', 1), ikisi2: at('ikisi', 1), indi: at('indi'), sussa2: at('sussa', 2), satsa2: at('satsa', 2), serfeli: at('sərfəlidir'), eyni: at('eyni', 1),
    neticede: at('nəticədə'), halbuki: at('halbuki'), riyaz: at('riyaziyyatçılar'), nes: at('neş'), hami: at('hamı'), bu3: at('bu', 3),
    qiymet: at('qiymət'), silah: at('silahlanan'), guven: at('güvənməyən'), hamisi: at('hamısı'), bes2: at('bəs', 2), oynansa: at('oynansa'), mehz: at('məhz'), bunu: at('bunu')
  };
  const L = (k, s0) => T[k] - s0;

  S(0, T.bu1, (lt, t) => {
    const k = ease((lt - 1.3) / 1.2);
    const gx = lerp(430, 650, k), gy = 1105 - Math.sin(k * Math.PI) * 60;
    return floorRect() + spotlight(540) +
      tag(540, 330, '“YAXŞILIQ ETMƏ...”', 60, C.white, C.ink, -2, pop(lt, 0.05)) +
      person({ x: 330, face: lt > 2.6 ? 'sad' : 'happy', halo: true, arm: 'give', t, suit: '#3d6b8c' }) +
      person({ x: 750, face: 'smirk', arm: lt > 2.2 ? 'give' : 'down', flip: true, suit: '#3a3a46', hat: true, t }) +
      `<g transform="translate(${gx} ${gy})"><rect x="-38" y="-38" width="76" height="66" rx="6" fill="${C.red}"/><rect x="-6" y="-38" width="12" height="66" fill="${C.yellow}"/><rect x="-42" y="-48" width="84" height="18" rx="4" fill="#d22f3a"/></g>`;
  });
  S(T.bu1, T.bes1, (lt, t) => {
    const msgs = [[300, 420, -4], [760, 520, 3], [330, 660, 2], [740, 760, -3], [420, 880, 0]];
    let b = '';
    msgs.forEach((m, i) => b += `<g transform="rotate(${m[2]} ${m[0]} ${m[1]})">${bubble(m[0], m[1], 'YAXŞILIQ ETMƏ!', 34, pop(lt, 0.1 + i * 0.28), C.white, C.red, 'none')}</g>`);
    return floorRect() + spotlight(540) + person({ x: 540, face: 'worried', t, suit: '#d39a2b' }) + b;
  });
  S(T.bes1, T.darvin, (lt, t, dur) => {
    const beat = 1 + 0.07 * Math.max(0, Math.sin(t * 7.5));
    const fade = lt > 2.0 && lt < 3.4 ? 0.35 + 0.65 * Math.abs(Math.cos((lt - 2) * 6)) : 1;
    const q = dur - 1.9;
    return `<circle cx="540" cy="700" r="${330 * beat}" fill="url(#glowR)" opacity="${fade}"/>` +
      popG(heart(540, 720, 2.6 * beat, C.red, fade), 540, 700, pop(lt, 0.1)) +
      txt(540, 330, 'NİYƏ YOX OLMUR?', 74, C.yellow, { op: ap(lt, q) }) +
      txt(870, 520, '?', 160, C.white, { op: ap(lt, q + .3), rot: 12 }) + txt(220, 560, '?', 120, C.white, { op: ap(lt, q + .6), rot: -14 });
  });
  S(T.darvin, T.hobbs, (lt, t) => {
    const smallOp = 1 - ap(lt, 2.0, 0.8);
    return floorRect() + portrait(300, 470, 'DARVİN', { beard: true, suit: '#3b3b3b' }, pop(lt, 0.05)) +
      tag(720, 360, 'GÜCLÜ SAĞ QALIR', 40, C.red, C.white, 3, pop(lt, 1.6)) +
      person({ x: 780, s: 1.25, face: 'angry', suit: '#6b2f35', t }) +
      person({ x: 470, s: .65, face: 'worried', op: smallOp, t }) + person({ x: 360, s: .6, face: 'worried', op: smallOp, t }) + person({ x: 250, s: .6, face: 'sad', op: smallOp, t });
  });
  S(T.hobbs, T.onda, (lt, t) => {
    const s0 = T.hobbs;
    return floorRect() + portrait(260, 450, 'HOBBS', { hair: '#cfcac0', suit: '#2b2b33' }, pop(lt, 0.05)) +
      wolf(720, 760, 1.6 * (0.9 + 0.1 * ap(lt, 1.6)), ap(lt, 1.2, .6) * 0.95) +
      person({ x: 720, face: 'smirk', suit: '#3a3a46', t }) +
      tag(700, 360, 'İNSAN İNSANIN CANAVARIDIR', 34, C.red, C.white, -3, pop(lt, L('insan', s0)));
  });
  S(T.onda, T.cavab, (lt, t) => {
    let p = '';
    const ba = L('amma', T.onda);
    const back = lt > ba;
    for (let i = 0; i < 5; i++) {
      const fadeOut = 1 - ap(lt, 0.6 + i * 0.3, 0.4);
      const op = back ? pop(lt, ba + i * 0.07) : fadeOut;
      p += popG(person({ x: 140 + i * 200, s: .72, halo: true, face: back ? 'happy' : 'sad', suit: ['#3d6b8c', '#5b7f4a', '#8a5a3c', '#5b3d8a', '#2f6f73'][i], t }), 140 + i * 200, FLOOR, back ? op : 1, back ? 1 : fadeOut);
    }
    return floorRect() + (back ? `<rect width="${W}" height="${H}" fill="${C.yellow}" opacity="${0.12 * (1 - ap(lt, ba, 1))}"/>` : '') + p +
      txt(540, 420, back ? 'AMMA KƏSİLMƏDİ' : 'NƏSLİ KƏSİLMƏLİ İDİ', back ? 84 : 66, back ? C.yellow : C.red, { op: back ? ap(lt, ba, .2) : ap(lt, 0.5) });
  });
  S(T.cavab, T.iki, (lt, t) => {
    const m = L('mehbus', T.cavab);
    return floorRect() + spotlight(540) + person({ x: 540, prisoner: true, face: 'worried', t }) +
      bars(260, 620, 560, 700, ap(lt, m - .1, .45)) +
      popG(txt(540, 400, 'MƏHBUS', 120, C.white) + txt(540, 520, 'DİLEMMASI', 110, C.yellow), 540, 450, pop(lt, m, .45));
  });
  S(T.iki, T.ikisi1, (lt, t) => {
    const s0 = T.iki;
    const cell = (x, name, face) => `<rect x="${x - 230}" y="500" width="460" height="820" fill="#10131b"/>` + person({ x, s: .9, prisoner: true, face, t }) + bars(x - 230, 520, 460, 790, ap(lt, 0.4 + (x > 540 ? .2 : 0), .4), 5) + txt(x, 470, name, 48, C.gray);
    const worried = lt > L('satsan', s0);
    const nt = L('danisa', s0), nOff = L('her', s0);
    return floorRect() + cell(290, 'A', worried ? 'worried' : 'neutral') + cell(790, 'B', worried ? 'worried' : 'neutral') +
      `<rect x="535" y="480" width="10" height="860" fill="#2a2f3d"/>` +
      (lt < nOff ? popG(cross(540, 860, 1.4), 540, 860, pop(lt, nt)) + tag(540, 330, 'DANIŞA BİLMİRLƏR', 46, C.white, C.ink, -2, pop(lt, nt)) : '') +
      person({ x: 540, y: FLOOR + 10, s: .62, hat: true, suit: '#2a2a30', face: 'smirk', op: ap(lt, nOff, .4), t }) +
      tag(540, 300, 'SATSAN → AZADSAN', 46, C.yellow, C.ink, -2, pop(lt, L('satsan', s0))) +
      tag(540, 395, 'O → 10 İL', 46, C.red, C.white, 2, pop(lt, L('on', s0)));
  });
  S(T.ikisi1, T.indi, (lt, t) => {
    const x0 = 210, y0 = 520, cw = 330, chh = 260;
    const cells = [[0, 0, '1 İL', '1 İL', C.green, L('sussa', T.ikisi1)], [1, 0, '0', '10 İL', '#555c6b', 0], [0, 1, '10 İL', '0', '#555c6b', 0], [1, 1, '5 İL', '5 İL', C.red, L('ikisi2', T.ikisi1) + .9]];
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
  S(T.indi, T.neticede, (lt, t) => {
    const s0 = T.indi, mt = L('eyni', s0) - .4;
    const mirror = lt > mt;
    const inner1 = txt(0, -14, 'O SUSSA:', 40, C.ink) + txt(0, 46, 'SAT → 0 İL', 46, C.red);
    const inner2 = txt(0, -14, 'O SATSA:', 40, C.ink) + txt(0, 46, 'SAT → 5 İL', 46, C.red);
    const off = mirror ? mt : 0;
    return floorRect() + spotlight(mirror ? 760 : 320) +
      person({ x: 320, prisoner: true, face: mirror ? 'neutral' : 'smirk', t, op: mirror ? .45 : 1 }) +
      person({ x: 760, prisoner: true, face: mirror ? 'smirk' : 'neutral', flip: true, t, op: mirror ? 1 : .45 }) +
      g(thought(0, 0, inner1, 175, pop(lt - off, mirror ? .1 : L('sussa2', s0))), `translate(${mirror ? 780 : 300} 430)`) +
      g(thought(0, 0, inner2, 175, pop(lt - off, mirror ? .4 : L('satsa2', s0))), `translate(${mirror ? 400 : 680} 640)`) +
      tag(540, 280, 'SATMAQ SƏRFƏLİDİR', 48, C.red, C.white, -2, pop(lt, L('serfeli', s0)));
  });
  S(T.neticede, T.riyaz, (lt, t) => {
    const ghost = ap(lt, L('halbuki', T.neticede), .4);
    return floorRect() + person({ x: 320, prisoner: true, face: 'sad', t }) + person({ x: 760, prisoner: true, face: 'sad', t, flip: true }) +
      bars(120, 640, 840, 680, ap(lt, 0.15, .35), 9) +
      tag(320, 540, '5 İL', 64, C.red, C.white, -4, pop(lt, 1.0)) + tag(760, 540, '5 İL', 64, C.red, C.white, 4, pop(lt, 1.15)) +
      g(tag(540, 330, 'HALBUKİ: 1 İL', 50, C.green, C.ink, 0, 1), '', ghost);
  });
  // NEW: Nash equilibrium
  S(T.riyaz, T.bu3, (lt, t) => {
    const s0 = T.riyaz, h = L('hami', s0);
    const sad = lt > h;
    return floorRect() + portrait(540, 470, 'CON NEŞ', { hair: '#3a2a1a', suit: '#2d4b73' }, pop(lt, 0.1)) +
      tag(540, 250, 'NEŞ TARAZLIĞI', 60, C.yellow, C.ink, -2, pop(lt, L('nes', s0))) +
      person({ x: 200, prisoner: true, s: .8, face: sad ? 'sad' : 'smirk', t }) + person({ x: 880, prisoner: true, s: .8, face: sad ? 'sad' : 'smirk', flip: true, t }) +
      g(thought(0, 0, txt(0, 16, 'ƏN AĞILLI', 30, C.ink), 105, pop(lt, L('nes', s0) + 1.2)), 'translate(200 760)') +
      g(thought(0, 0, txt(0, 16, 'ƏN AĞILLI', 30, C.ink), 105, pop(lt, L('nes', s0) + 1.4)), 'translate(880 760)') +
      tag(540, 1180, 'HAMI BİRLİKDƏ UDUZUR', 46, C.red, C.white, 2, pop(lt, h));
  });
  // NEW: real-life examples
  S(T.bu3, T.bes2, (lt, t) => {
    const s0 = T.bu3;
    const panel = (y, label, inner, t0) => popG(`<rect x="70" y="${y - 125}" width="940" height="250" rx="28" fill="#222a3d"/>` + `<g transform="translate(540 ${y - 10}) scale(1.35) translate(-540 ${-(y - 10)})">${inner}</g>` + txt(540, y + 108, label, 38, C.white), 540, y, pop(lt, t0));
    const shop = (x, y, pct) => `<rect x="${x - 70}" y="${y - 50}" width="140" height="100" fill="#3d6b8c"/><path d="M${x - 85} ${y - 50} L${x} ${y - 100} L${x + 85} ${y - 50}Z" fill="${C.red}"/><rect x="${x - 20}" y="${y}" width="40" height="50" fill="#1b1d24"/>` + tag(x + 90, y - 70, pct, 30, C.yellow, C.ink, 8, 1);
    const rocket = (x, y, dir) => `<g transform="translate(${x} ${y}) scale(${dir} 1)"><rect x="-70" y="-18" width="120" height="36" rx="10" fill="#c9d1cf"/><path d="M50 -18 L95 0 L50 18Z" fill="${C.red}"/><path d="M-70 -18 L-95 -40 L-60 -18Z M-70 18 L-95 40 L-60 18Z" fill="#7c8491"/><path d="M-70 -10 L-110 0 L-70 10Z" fill="${C.yellow}" opacity="${.6 + .4 * Math.sin(t * 20)}"/></g>`;
    const p1 = panel(420, 'QİYMƏT SAVAŞI', shop(300, 420, '-10%') + shop(720, 420, '-20%') + txt(510, 440, '⇄', 60, C.white), L('qiymet', s0) - .1);
    const p2 = panel(705, 'SİLAHLANMA', rocket(330, 690, 1) + rocket(750, 690, -1), L('silah', s0) - .1);
    const p3 = panel(990, 'GÜVƏNSİZLİK', person({ x: 400, y: 1035, s: .36, face: 'angry', suit: '#5b3d8a', t }) + person({ x: 680, y: 1035, s: .36, face: 'angry', suit: '#2f6f73', flip: true, t }), L('guven', s0) - .1);
    return tag(540, 220, 'BU TƏLƏ HƏR YERDƏDİR', 48, C.red, C.white, -2, pop(lt, 0.1)) + p1 + p2 + p3 +
      popG(`<g transform="rotate(-12 540 700)"><rect x="250" y="620" width="580" height="150" rx="16" fill="none" stroke="${C.yellow}" stroke-width="12"/>${txt(540, 725, 'EYNİ OYUN', 92, C.yellow)}</g>`, 540, 700, pop(lt, L('hamisi', s0) + .6, .3));
  });
  S(T.bes2, T.mehz, (lt, t) => {
    const n = Math.max(1, Math.round(lerp(1, 100, easeOut((lt - L('oynansa', T.bes2) + .9) / 1.2))));
    const sp = n > 1 ? Math.sin(t * 18) * 3 : 0;
    return floorRect() + person({ x: 290, prisoner: true, face: 'worried', t }) + person({ x: 790, prisoner: true, face: 'worried', flip: true, t }) +
      `<rect x="420" y="1080" width="240" height="20" rx="8" fill="#4a3628"/><rect x="520" y="1100" width="40" height="200" fill="#3a2a20"/>` +
      popG(`<circle cx="540" cy="560" r="190" fill="none" stroke="${C.yellow}" stroke-width="12" stroke-dasharray="40 26" transform="rotate(${t * 60} 540 560)"/>` + txt(540 + sp, 600, '×' + n, 130, C.yellow), 540, 560, pop(lt, 0.2));
  });
  S(T.mehz, end + 10, (lt, t) => {
    const eT = L('bunu', T.mehz);
    const fin = lt > eT;
    return (fin ? `<circle cx="540" cy="760" r="520" fill="url(#glowY)" opacity="${0.5 + 0.2 * Math.sin(t * 3)}"/>` : '') +
      popG(txt(540, 640, 'HƏR ŞEY', 110, C.white) + txt(540, 770, 'DƏYİŞİR', 120, C.yellow), 540, 700, fin ? 1 - ap(lt, eT, .2) : pop(lt, 0.15)) +
      popG(tag(540, 560, 'DAVAMI', 54, C.white, C.ink, -3, 1) + txt(540, 780, '2-Cİ HİSSƏ', 120, C.yellow) + txt(540, 920, '→', 130, C.white, { op: 0.6 + 0.4 * Math.sin(t * 6) }) + heart(540, 1120, 1.1, C.red), 540, 760, pop(lt, eT + .15, .5));
  });
  return { scenes, KW, duration: +(end + 1.5).toFixed(2), T };
};
