// Part 2 (yenilənmiş): turnir + təkamül simulyasiyası — zamanlama sözlərə bağlıdır
window.PART_FN = function (at, words) {
  const KW = [
    [C.yellow, ['yaxşılığın', 'yaxşılıq', 'elmi', 'əsaslara', 'akselrod', '1980-ci', 'tit', 'for', 'tat', 'sadəsi', 'yaxşılar', 'uzun', 'güclü', 'kömək', 'paylaşır', 'yekunlaşdıracağıq', 'təkrarla', 'çoxalır', 'qaldı', 'əməkdaşlıq', 'birlikdə', 'ağıllı', 'təkamülü']],
    [C.red, ['pislər', 'pislik', 'aldadırdılar', 'aldadılacaq', 'oldular', 'azalırdı', 'zəiflik', 'sərhədsiz']]
  ];
  const scenes = [];
  const S = (s, e, draw, extra = {}) => scenes.push(Object.assign({ s, e, draw }, extra));
  const end = words[words.length - 1].e;
  const T = {
    indi: at('indi'), elmi: at('elmi'), y1980: at('1980-ci'), akselrod: at('akselrod', 1), komp: at('kompüter'), proq: at('proqramlar'), yuzler: at('yüzlərlə'),
    qalib: at('qalib'), sadesi: at('sadəsi'), tit: at('tit'), ilk2: at('ilk', 2), sonra1: at('sonra', 1), sonra2: at('sonra', 2), cox: at('çox'), az: at('az'),
    evvel: at('əvvəlcə'), aldad: at('aldadırdılar'), amma: at('amma'), qarsi: at('qarşılaşdı'), pislik: at('pislik', 1), gorduler: at('gördülər'), yox: at('oldular'),
    uzun1: at('uzun', 1), emek: at('əməkdaşlıq'), tebiet: at('təbiətdə'), yemeyi: at('yeməyi'), komek: at('kömək'), netice: at('nəticə'), zeif: at('zəiflik'),
    gelecek: at('gələcəyin'), guclu: at('güclü'), sadece1: at('sadəcə', 1), agilli: at('ağıllı'), yaxsilar2: at('yaxşılar', 2), uzun2: at('uzun', 2)
  };
  const L = (k, s0) => T[k] - s0;
  const move = (x, y, col, sc = 1) => `<circle cx="${x}" cy="${y}" r="${30 * sc}" fill="${col}"/>`;
  const GOOD = '#3d6b8c', BAD = '#8a2b33';

  S(0, T.indi, (lt, t) => {
    const mini = `<rect x="340" y="420" width="190" height="150" rx="14" fill="${C.green}"/><rect x="550" y="420" width="190" height="150" rx="14" fill="#2a2f3d"/><rect x="340" y="590" width="190" height="150" rx="14" fill="#2a2f3d"/><rect x="550" y="590" width="190" height="150" rx="14" fill="${C.red}"/>` +
      txt(435, 510, '1 | 1', 46, C.white) + txt(645, 510, '0 | 10', 42, C.white) + txt(435, 680, '10 | 0', 42, C.white) + txt(645, 680, '5 | 5', 46, C.white);
    return floorRect() + tag(540, 300, '1-Cİ HİSSƏDƏ', 52, C.white, C.ink, -2, pop(lt, 0.05)) +
      popG(mini, 540, 580, pop(lt, 0.3)) +
      popG(`<circle cx="540" cy="960" r="110" fill="none" stroke="${C.yellow}" stroke-width="10" stroke-dasharray="30 20" transform="rotate(${t * 70} 540 960)"/>` + txt(540, 990, '×100', 72, C.yellow), 540, 960, pop(lt, T.indi - 2.6)) +
      person({ x: 200, prisoner: true, s: .8, face: 'worried', t }) + person({ x: 880, prisoner: true, s: .8, face: 'worried', flip: true, t });
  });
  S(T.indi, T.y1980, (lt, t) => {
    const e = L('elmi', T.indi);
    let books = '';
    ['#3d6b8c', C.red, '#5b7f4a', C.yellow].forEach((c, i) => books += popG(`<rect x="${370 + (i % 2) * 20}" y="${1200 - i * 70}" width="340" height="62" rx="8" fill="${c}"/><rect x="${390 + (i % 2) * 20}" y="${1212 - i * 70}" width="300" height="8" fill="#fff" opacity=".35"/>`, 540, 1230 - i * 70, pop(lt, e - .9 + i * 0.12)));
    const atom = `<g transform="translate(540 760)"><circle r="22" fill="${C.yellow}"/>${[0, 60, 120].map(a => `<ellipse rx="150" ry="52" fill="none" stroke="${C.white}" stroke-width="7" transform="rotate(${a + t * 30})"/>`).join('')}</g>`;
    return floorRect() + popG(txt(540, 400, '2-Cİ HİSSƏ', 110, C.yellow), 540, 380, pop(lt, 0.05)) +
      popG(atom, 540, 760, pop(lt, 1.6)) + books + tag(540, 560, 'TAM ELMİ ƏSAS', 48, C.red, C.white, 2, pop(lt, e));
  });
  S(T.y1980, T.proq, (lt, t) => {
    const cal = `<rect x="140" y="400" width="320" height="330" rx="22" fill="${C.white}"/><rect x="140" y="400" width="320" height="90" rx="22" fill="${C.red}"/><rect x="140" y="460" width="320" height="30" fill="${C.red}"/>` +
      `<circle cx="220" cy="400" r="14" fill="#333"/><circle cx="380" cy="400" r="14" fill="#333"/>` + txt(300, 650, '1980', 96, C.ink);
    return floorRect() + popG(cal, 300, 560, pop(lt, 0.1)) +
      portrait(760, 520, 'R. AKSELROD', { glasses: true, hair: '#6b5a48', suit: '#2d4b73' }, pop(lt, L('akselrod', T.y1980) - .3)) +
      tag(540, 1000, 'KOMPÜTER TURNİRİ', 58, C.yellow, C.ink, -3, pop(lt, L('komp', T.y1980)));
  });
  S(T.proq, T.qalib, (lt, t) => {
    let mons = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const k = r * 3 + c; const x = 220 + c * 320, y = 430 + r * 260;
      const a = Math.floor(t * 4 + k * 1.7) % 3, b = Math.floor(t * 3.3 + k * 2.3) % 3;
      mons += popG(monitor(x, y, 1, move(-40, -5, a ? C.green : C.red, .9) + move(40, -5, b ? C.green : C.red, .9)), x, y, pop(lt, 0.1 + k * 0.07));
    }
    return floorRect(1250) + mons + tag(540, 1180, 'YÜZLƏRLƏ OYUN', 52, C.white, C.ink, -2, pop(lt, L('yuzler', T.proq))) +
      txt(270, 1110, '●', 44, C.green) + txt(430, 1110, 'YAXŞILIQ', 34, C.white, { anchor: 'start' }) + txt(650, 1110, '●', 44, C.red) + txt(700, 1110, 'XƏYANƏT', 34, C.white, { anchor: 'start' });
  });
  S(T.qalib, T.tit, (lt, t) => {
    const sd = L('sadesi', T.qalib);
    const rise = easeOut((lt - sd + .2) / .6);
    let mons = '';
    [[200, 'HİYLƏGƏR'], [880, 'MÜRƏKKƏB']].forEach(([x, l], i) => {
      mons += g(monitor(x, 720, .9, txt(0, 10, l, 26, C.red)) + cross(x, 620, .8 * pop(lt, 0.3 + i * .2)), '', 1 - 0.5 * ap(lt, .3, .5));
    });
    const winY = lerp(860, 700, rise);
    return floorRect() + mons + (rise > 0 ? `<circle cx="540" cy="${winY}" r="260" fill="url(#glowY)"/>` : '') +
      g(monitor(540, winY, 1.2, txt(0, 10, 'SADƏ', 40, C.yellow)), '', 0.4 + 0.6 * clamp(rise)) +
      popG(trophy(540, winY - 260, .9), 540, winY - 260, pop(lt, sd + .2));
  });
  S(T.tit, T.ilk2, (lt, t) => `<circle cx="540" cy="700" r="480" fill="url(#glowY)"/>` +
    popG(txt(540, 640, 'TIT', 170, C.yellow) + txt(540, 770, 'FOR', 110, C.white) + txt(540, 930, 'TAT', 170, C.yellow), 540, 760, pop(lt, 0.0, .35)));
  S(T.ilk2, T.sonra2, (lt, t) => {
    const s0 = T.ilk2, so = L('sonra1', s0);
    const opp = [C.green, C.green, C.red, C.green, C.green];
    const tft = [C.green, C.green, C.green, C.red, C.green];
    let tape = txt(110, 1018, 'O:', 40, C.gray, { anchor: 'start' }) + txt(110, 1158, 'TFT:', 40, C.yellow, { anchor: 'start' });
    for (let i = 0; i < 5; i++) {
      tape += popG(move(330 + i * 150, 1005, opp[i], 1.4), 330 + i * 150, 1005, pop(lt, so + .3 + i * 0.3));
      tape += popG(move(330 + i * 150, 1145, tft[i], 1.4), 330 + i * 150, 1145, pop(lt, i === 0 ? 0.3 : so + .45 + i * 0.3));
      if (i > 0 && lt > so + .45 + i * .3) tape += `<path d="M${330 + (i - 1) * 150 + 30} 1030 L${330 + i * 150 - 22} 1118" stroke="${C.white}" stroke-width="5" opacity=".5"/>`;
    }
    return tag(540, 330, '1. İLK ADDIM: YAXŞILIQ', 46, C.green, C.ink, -2, pop(lt, 0.1)) +
      tag(540, 470, '2. SONRA: ONU TƏKRARLA', 46, C.yellow, C.ink, 2, pop(lt, so)) +
      `<rect x="80" y="920" width="920" height="300" rx="30" fill="#151925"/>` + tape +
      person({ x: 540, y: 860, s: .55, halo: true, face: 'happy', t });
  });
  // NEW: evolution rules
  S(T.sonra2, T.evvel, (lt, t) => {
    const s0 = T.sonra2;
    const gen = Math.min(3, 1 + Math.floor(Math.max(0, lt - 0.6) / 1.3));
    return tag(540, 290, 'TƏKAMÜL SINAĞI', 58, C.yellow, C.ink, -2, pop(lt, 0.1)) +
      txt(540, 430, 'NƏSİL ' + gen, 64, C.white, { op: ap(lt, .4) }) +
      popG(`<rect x="110" y="520" width="400" height="460" rx="30" fill="#163126"/>` + `<path d="M310 600 L380 700 L340 700 L340 800 L280 800 L280 700 L240 700Z" fill="${C.green}"/>` +
        txt(310, 880, 'ÇOX XAL', 44, C.white) + txt(310, 940, 'ÇOXALIR', 44, C.green), 310, 750, pop(lt, L('cox', s0))) +
      popG(`<rect x="570" y="520" width="400" height="460" rx="30" fill="#311619"/>` + `<path d="M770 800 L840 700 L800 700 L800 600 L740 600 L740 700 L700 700Z" fill="${C.red}"/>` +
        txt(770, 880, 'AZ XAL', 44, C.white) + txt(770, 940, 'AZALIR', 44, C.red), 770, 750, pop(lt, L('az', s0)));
  });
  // NEW: population dynamics — bad win first, then destroy each other
  S(T.evvel, T.uzun1, (lt, t, dur) => {
    const s0 = T.evvel;
    const tA = L('aldad', s0), tAm = L('amma', s0), tQ = L('qarsi', s0), tP = L('pislik', s0), tY = L('yox', s0);
    // red share curve over scene
    const share = (x) => { // x = scene time
      if (x < tAm) return lerp(0.33, 0.58, ease(x / tAm));
      if (x < tP) return lerp(0.58, 0.45, ease((x - tAm) / (tP - tAm)));
      return lerp(0.45, 0.0, ease((x - tP) / (tY + .8 - tP)));
    };
    // chart
    const cx0 = 140, cy0 = 300, cw = 800, chh = 360, N = 60;
    const prog = clamp(lt / (tY + 0.9));
    let rp = [], gp = [];
    for (let i = 0; i <= N; i++) { const x = i / N * prog; const r = share(x * (tY + 0.9)); rp.push([cx0 + i / N * cw * prog, cy0 + chh - r * chh]); gp.push([cx0 + i / N * cw * prog, cy0 + chh - (1 - r) * chh]); }
    const pl = (ps, col) => `<polyline points="${ps.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
    const chart = `<rect x="${cx0 - 40}" y="${cy0 - 70}" width="${cw + 80}" height="${chh + 140}" rx="28" fill="#151925"/>` +
      `<path d="M${cx0} ${cy0} L${cx0} ${cy0 + chh} L${cx0 + cw} ${cy0 + chh}" stroke="#555c6b" stroke-width="5" fill="none"/>` + pl(gp, C.green) + pl(rp, C.red) +
      txt(cx0 + 10, cy0 - 25, '● YAXŞILAR', 30, C.green, { anchor: 'start' }) + txt(cx0 + 300, cy0 - 25, '● PİSLƏR', 30, C.red, { anchor: 'start' }) +
      txt(cx0 + cw, cy0 + chh + 50, 'NƏSİLLƏR →', 30, C.gray, { anchor: 'end' });
    // vignette (y 780..1300)
    let v = '';
    const VF = 1290;
    if (lt < tAm) { // bad ones cheat the good
      const k = ((lt * 1.2) % 1);
      v += person({ x: 330, y: VF, s: .75, halo: true, face: lt > tA ? 'sad' : 'happy', suit: GOOD, arm: 'give', t }) +
        person({ x: 750, y: VF, s: .75, face: 'smirk', suit: BAD, t, flip: true }) +
        (lt > 0.4 ? `<circle cx="${lerp(420, 680, k)}" cy="${1010 - Math.sin(k * Math.PI) * 70}" r="26" fill="${C.yellow}" stroke="#d9a520" stroke-width="5"/>` : '') +
        tag(540, 830, 'ALDADIRDILAR', 40, C.red, C.white, -2, pop(lt, tA));
    } else if (lt < tY) { // bad meet bad
      const fight = lt > tP;
      const shake = fight ? Math.sin(t * 40) * 6 : 0;
      v += person({ x: 330 + shake, y: VF, s: .75, face: fight ? 'angry' : 'smirk', suit: BAD, t }) +
        person({ x: 750 - shake, y: VF, s: .75, face: fight ? 'angry' : 'smirk', suit: BAD, t, flip: true }) +
        tag(540, 830, fight ? 'PİSLİK ET → PİSLİK GÖR' : 'PİS × PİS', 40, C.red, C.white, 2, fight ? pop(lt, tP) : pop(lt, tQ - .3)) +
        (fight ? `<path d="M540 900 L500 990 L560 990 L520 1090" stroke="${C.yellow}" stroke-width="14" fill="none" stroke-linejoin="round" opacity="${0.5 + 0.5 * Math.abs(Math.sin(t * 12))}"/>` : '') +
        person({ x: 120, y: VF, s: .45, halo: true, face: 'happy', suit: GOOD, t, op: .55 }) + person({ x: 960, y: VF, s: .45, halo: true, face: 'happy', suit: GOOD, t, op: .55 });
    } else { // they vanish
      const f = 1 - ap(lt, tY, .8);
      v += person({ x: 330, y: VF, s: .75, face: 'sad', suit: BAD, t, op: f }) + person({ x: 750, y: VF, s: .75, face: 'sad', suit: BAD, t, flip: true, op: f }) +
        tag(540, 830, 'YOX OLDULAR', 52, C.red, C.white, -2, pop(lt, tY));
    }
    return floorRect(VF) + chart + v;
  });
  // NEW: long run the good stay
  S(T.uzun1, T.tebiet, (lt, t) => {
    const s0 = T.uzun1, em = L('emek', s0);
    let p = '';
    const xs = [150, 345, 540, 735, 930];
    xs.forEach((x, i) => p += popG(person({ x, s: .62, halo: true, face: 'happy', suit: ['#3d6b8c', '#5b7f4a', '#8a5a3c', '#5b3d8a', '#2f6f73'][i], t }), x, FLOOR, pop(lt, 0.1 + i * 0.1)));
    for (let i = 0; i < 4; i++) {
      const hx = (xs[i] + xs[i + 1]) / 2, k = clamp((lt - em - i * .15) / 1.0);
      if (k > 0) p += heart(hx, 940 - k * 60, .45 * back(k), C.red, 1 - Math.max(0, k - .8) * 3);
    }
    return `<circle cx="540" cy="900" r="560" fill="url(#glowY)" opacity=".5"/>` + floorRect() + p +
      tag(540, 360, 'UZUN MÜDDƏTDƏ', 52, C.white, C.ink, -2, pop(lt, 0.05)) +
      tag(540, 470, 'YAXŞILAR QALDI', 64, C.yellow, C.ink, 2, pop(lt, 0.7)) +
      tag(540, 640, '+ BİRLİKDƏ QAZANIRLAR', 40, C.green, C.ink, -1, pop(lt, em + .4));
  });
  // bats (short)
  S(T.tebiet, T.netice, (lt, t) => {
    const s0 = T.tebiet;
    const share = ap(lt, L('yemeyi', s0), 1.0);
    const dropX = lerp(425, 645, share), dropY = 760 + Math.sin(share * Math.PI) * -60;
    const recip = ap(lt, L('komek', s0) - .2, .4);
    return `<rect x="80" y="420" width="920" height="26" rx="13" fill="#4a3628"/>` +
      bat(205, 540, 2.0, 'neutral') + bat(425, 540, 2.0, 'happy') + bat(645, 540, 2.0, share > .9 ? 'happy' : 'sad') + bat(865, 540, 2.0, 'neutral') +
      (share > 0 && share < 1 ? `<path d="M${dropX} ${dropY - 20} Q${dropX + 18} ${dropY + 10} ${dropX} ${dropY + 20} Q${dropX - 18} ${dropY + 10} ${dropX} ${dropY - 20}Z" fill="${C.red}"/>` : '') +
      (share >= 1 ? heart(645, 760, .6 * pop(lt, L('yemeyi', s0) + 1.0), C.red) : '') +
      tag(540, 300, 'VAMPİR YARASALAR', 50, C.white, C.ink, -2, pop(lt, 0.15)) +
      g(`<path d="M425 940 Q535 1040 645 940" stroke="${C.yellow}" stroke-width="10" fill="none"/><path d="M645 940 l-40 -6 l20 34z" fill="${C.yellow}"/><path d="M425 940 l40 -6 l-20 34z" fill="${C.yellow}"/>` + txt(540, 1110, 'KÖMƏK EDƏNƏ KÖMƏK', 44, C.yellow), '', recip);
  });
  S(T.netice, T.sadece1, (lt, t) => {
    const s0 = T.netice, cr = L('guclu', s0);
    const beat = 1 + 0.05 * Math.max(0, Math.sin(t * 7));
    const crown = pop(lt, cr);
    return `<circle cx="540" cy="760" r="${360 * beat}" fill="url(#glowR)"/>` +
      popG(heart(540, 800, 2.6 * beat, C.red), 540, 780, pop(lt, 0.1)) +
      (crown > 0 ? popG(`<path d="M430 590 L460 480 L510 560 L540 460 L570 560 L620 480 L650 590Z" fill="${C.yellow}"/>`, 540, 540, crown) : '') +
      popG(txt(540, 330, 'YAXŞILIQ ≠ ZƏİFLİK', 70, C.white), 540, 310, pop(lt, L('zeif', s0) - .3)) +
      tag(540, 1130, 'ƏN GÜCLÜ STRATEGİYA', 50, C.yellow, C.ink, -2, pop(lt, cr));
  });
  S(T.sadece1, T.yaxsilar2, (lt, t) => {
    const a = L('agilli', T.sadece1);
    return popG(`<rect x="110" y="480" width="400" height="440" rx="30" fill="#2a2f3d"/>` + heart(310, 680, 1.4, C.red, .5) + txt(310, 860, 'SƏRHƏDSİZ', 44, C.gray) + cross(310, 520, 1), 310, 700, pop(lt, 0.3)) +
      popG(`<rect x="570" y="480" width="400" height="440" rx="30" fill="#2a2f3d" stroke="${C.yellow}" stroke-width="8"/>` + heart(770, 680, 1.4, C.red) +
        `<path d="M700 610 L840 610 L840 700 Q840 760 770 790 Q700 760 700 700Z" fill="none" stroke="${C.yellow}" stroke-width="10"/>` + txt(770, 860, 'AĞILLI', 50, C.yellow) + check(770, 520, 1), 770, 700, pop(lt, a - .1));
  });
  S(T.yaxsilar2, end + 10, (lt, t) => {
    const walk = lt * 22;
    const sun = ap(lt, 1.8, 2);
    return `<circle cx="540" cy="${1060 - sun * 120}" r="${200 + sun * 60}" fill="${C.yellow}" opacity="${0.25 + sun * .45}"/><circle cx="540" cy="${1060 - sun * 120}" r="520" fill="url(#glowY)" opacity="${sun}"/>` +
      floorRect(1120) + `<path d="M470 1120 L610 1120 L1000 1920 L80 1920Z" fill="#2a2f3d"/>` +
      [0, 1, 2, 3].map(i => `<rect x="532" y="${1150 + ((i * 120 + walk * 3) % 480)}" width="16" height="${50 + ((i * 120 + walk * 3) % 480) * .2}" fill="${C.yellow}" opacity=".5"/>`).join('') +
      person({ x: 540, y: 1180 + Math.abs(Math.sin(t * 5)) * -8, s: .7, halo: true, face: 'happy', t }) +
      popG(txt(540, 380, 'YAXŞILAR UDUZMUR', 74, C.white), 540, 360, pop(lt, 0.1)) +
      popG(txt(540, 520, 'UZUN OYUN OYNAYIRLAR', 60, C.yellow), 540, 500, pop(lt, L('uzun2', T.yaxsilar2) - .2));
  });
  return { scenes, KW, duration: +(end + 1.3).toFixed(2), T };
};
