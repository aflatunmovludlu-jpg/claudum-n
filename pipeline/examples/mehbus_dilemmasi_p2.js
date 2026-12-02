// Part 2: Niyə yaxşılıq yox olmadı
(function () {
  const KW = [
    [C.yellow, ['yaxşılığın', 'yaxşılıq', 'elmi', 'əsaslara', 'akselrod', '1980-ci', 'tit', 'for', 'tat', 'sadəsi', 'yaxşı', 'başla', 'yaşa', 'yaşat', 'bağışlayan', 'ağıllı', 'yaxşılar', 'uzun', 'güclü', 'kömək', 'paylaşır', 'yekunlaşdıracağıq', 'təkrarla']],
    [C.red, ['xəyanəti', 'hiyləgər', 'zəiflik', 'kin', 'düşmən', 'sərhədsiz', 'atəş', 'müharibəsində']]
  ];
  const scenes = [];
  const S = (s, e, draw, extra = {}) => scenes.push(Object.assign({ s, e, draw }, extra));
  const move = (x, y, col, sc = 1) => `<circle cx="${x}" cy="${y}" r="${30 * sc}" fill="${col}"/>`;

  // A: recap of part 1
  S(0, 7.95, (lt, t) => {
    const mini = `<rect x="340" y="420" width="190" height="150" rx="14" fill="${C.green}"/><rect x="550" y="420" width="190" height="150" rx="14" fill="#2a2f3d"/><rect x="340" y="590" width="190" height="150" rx="14" fill="#2a2f3d"/><rect x="550" y="590" width="190" height="150" rx="14" fill="${C.red}"/>` +
      txt(435, 510, '1 | 1', 46, C.white) + txt(645, 510, '0 | 10', 42, C.white) + txt(435, 680, '10 | 0', 42, C.white) + txt(645, 680, '5 | 5', 46, C.white);
    return floorRect() + tag(540, 300, '1-Cİ HİSSƏDƏ', 52, C.white, C.ink, -2, pop(lt, 0.05)) +
      popG(mini, 540, 580, pop(lt, 0.3)) +
      popG(`<circle cx="540" cy="960" r="110" fill="none" stroke="${C.yellow}" stroke-width="10" stroke-dasharray="30 20" transform="rotate(${t * 70} 540 960)"/>` + txt(540, 990, '×100', 72, C.yellow), 540, 960, pop(lt, 5.4)) +
      person({ x: 200, prisoner: true, s: .8, face: 'worried', t }) + person({ x: 880, prisoner: true, s: .8, face: 'worried', flip: true, t });
  });
  // B: part 2 + science
  S(7.95, 14.0, (lt, t) => {
    let books = '';
    ['#3d6b8c', C.red, '#5b7f4a', C.yellow].forEach((c, i) => books += popG(`<rect x="${370 + (i % 2) * 20}" y="${1200 - i * 70}" width="340" height="62" rx="8" fill="${c}"/><rect x="${390 + (i % 2) * 20}" y="${1212 - i * 70}" width="300" height="8" fill="#fff" opacity=".35"/>`, 540, 1230 - i * 70, pop(lt, 3.6 + i * 0.12)));
    const atom = `<g transform="translate(540 760)"><circle r="22" fill="${C.yellow}"/>${[0, 60, 120].map(a => `<ellipse rx="150" ry="52" fill="none" stroke="${C.white}" stroke-width="7" transform="rotate(${a + t * 30})"/>`).join('')}</g>`;
    return floorRect() + popG(txt(540, 400, '2-Cİ HİSSƏ', 110, C.yellow), 540, 380, pop(lt, 0.05)) +
      popG(atom, 540, 760, pop(lt, 1.6)) + books + tag(540, 560, 'TAM ELMİ ƏSAS', 48, C.red, C.white, 2, pop(lt, 4.55));
  });
  // C: 1980, Axelrod
  S(14.0, 18.75, (lt, t) => {
    const cal = `<rect x="140" y="400" width="320" height="330" rx="22" fill="${C.white}"/><rect x="140" y="400" width="320" height="90" rx="22" fill="${C.red}"/><rect x="140" y="460" width="320" height="30" fill="${C.red}"/>` +
      `<circle cx="220" cy="400" r="14" fill="#333"/><circle cx="380" cy="400" r="14" fill="#333"/>` + txt(300, 650, '1980', 96, C.ink);
    return floorRect() + popG(cal, 300, 560, pop(lt, 0.1)) +
      portrait(760, 520, 'R. AKSELROD', { glasses: true, hair: '#6b5a48', suit: '#2d4b73' }, pop(lt, 2.7)) +
      tag(540, 1000, 'TURNİR', 64, C.yellow, C.ink, -3, pop(lt, 3.6));
  });
  // D: computers play hundreds of games
  S(18.75, 25.25, (lt, t) => {
    let mons = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const k = r * 3 + c; const x = 220 + c * 320, y = 430 + r * 260;
      const a = Math.floor(t * 4 + k * 1.7) % 3, b = Math.floor(t * 3.3 + k * 2.3) % 3;
      const inner = move(-40, -5, a ? C.green : C.red, .9) + move(40, -5, b ? C.green : C.red, .9);
      mons += popG(monitor(x, y, 1, inner), x, y, pop(lt, 0.1 + k * 0.09));
    }
    const n = Math.round(lerp(0, 999, clamp((lt - 4) / 2)));
    return floorRect(1250) + mons + (lt > 3.8 ? tag(540, 1180, 'YÜZLƏRLƏ OYUN', 52, C.white, C.ink, -2, pop(lt, 3.9)) : '') +
      txt(270, 1110, '●', 44, C.green) + txt(430, 1110, 'YAXŞILIQ', 34, C.white, { anchor: 'start' }) + txt(650, 1110, '●', 44, C.red) + txt(700, 1110, 'XƏYANƏT', 34, C.white, { anchor: 'start' });
  });
  // E: not the cunning one – the simplest wins
  S(25.25, 29.05, (lt, t) => {
    const lose = ap(lt, 1.0, .5);
    const rise = easeOut((lt - 2.75) / .6);
    let mons = '';
    [[200, 'HİYLƏGƏR'], [880, 'MÜRƏKKƏB']].forEach(([x, l], i) => {
      mons += g(monitor(x, 720, .9, txt(0, 10, l, 26, C.red)) + (lose > 0 ? cross(x, 620, .8 * pop(lt, 1.0 + i * .2)) : ''), '', 1 - 0.5 * lose);
    });
    const winY = lerp(860, 700, rise);
    return floorRect() + mons + (rise > 0 ? `<circle cx="540" cy="${winY}" r="260" fill="url(#glowY)"/>` : '') +
      g(monitor(540, winY, 1.2, txt(0, 10, 'SADƏ', 40, C.yellow)), '', 0.4 + 0.6 * clamp(rise)) +
      popG(trophy(540, winY - 260, .9), 540, winY - 260, pop(lt, 3.0));
  });
  // F: Tit for Tat title
  S(29.05, 30.15, (lt, t) => {
    return `<circle cx="540" cy="700" r="480" fill="url(#glowY)"/>` +
      popG(txt(540, 640, 'TIT', 170, C.yellow) + txt(540, 770, 'FOR', 110, C.white) + txt(540, 930, 'TAT', 170, C.yellow), 540, 760, pop(lt, 0.0, .35));
  });
  // G: rules + move tape
  S(30.15, 36.35, (lt, t) => {
    const opp = [C.green, C.green, C.red, C.green, C.green];
    const tft = [C.green, C.green, C.green, C.red, C.green];
    let tape = txt(110, 1018, 'O:', 40, C.gray, { anchor: 'start' }) + txt(110, 1158, 'TFT:', 40, C.yellow, { anchor: 'start' });
    for (let i = 0; i < 5; i++) {
      tape += popG(move(330 + i * 150, 1005, opp[i], 1.4), 330 + i * 150, 1005, pop(lt, 3.6 + i * 0.35));
      tape += popG(move(330 + i * 150, 1145, tft[i], 1.4), 330 + i * 150, 1145, pop(lt, i === 0 ? 1.3 : 3.75 + i * 0.35));
      if (i > 0 && lt > 3.75 + i * .35) tape += `<path d="M${330 + (i - 1) * 150 + 30} ${1030} L${330 + i * 150 - 22} ${1118}" stroke="${C.white}" stroke-width="5" opacity=".5" marker-end=""/>`;
    }
    return tag(540, 330, '1. İLK ADDIM: YAXŞILIQ', 46, C.green, C.ink, -2, pop(lt, 1.1)) +
      tag(540, 470, '2. SONRA: ONU TƏKRARLA', 46, C.yellow, C.ink, 2, pop(lt, 3.25)) +
      `<rect x="80" y="920" width="920" height="300" rx="30" fill="#151925"/>` + tape +
      person({ x: 540, y: 860, s: .55, halo: true, face: 'happy', t });
  });
  // H: three principles
  S(36.35, 40.9, (lt, t) => {
    const items = [[300, 'YAXŞI BAŞLA', C.green, 0.6, 'happy'], [540, 'CAVAB VER', C.red, 1.6, 'angry'], [780, 'KİN SAXLAMA', C.yellow, 3.6, 'happy']];
    let s = '';
    items.forEach(([x, l, col, t0, f], i) => {
      const y = 560 + (i % 2) * 340;
      s += popG(`<circle cx="${x}" cy="${y}" r="135" fill="${col}" opacity=".18"/>` + person({ x, y: y + 110, s: .45, face: f, halo: i !== 1, t }) + tag(x, y + 190, l, 34, col, C.ink, 0, 1), x, y, pop(lt, t0));
    });
    return s;
  });
  // I: WWI trenches – live and let live
  S(40.9, 51.15, (lt, t) => {
    const calm = ap(lt, 6.1, .8);
    const flash = calm < 1 && Math.sin(t * 9) > .92 ? 1 : 0;
    const trench = (x0, flip) => `<path d="M${x0} 1080 Q${x0 + 200} 1040 ${x0 + 420} 1080 L${x0 + 420} 1320 L${x0} 1320Z" fill="#3a2e22"/>` +
      [0, 1].map(i => person({ x: x0 + 130 + i * 170, y: 1120, s: .62, helmet: true, suit: '#5d6b4a', face: calm > .5 ? 'happy' : 'worried', flip, t })).join('') +
      `<path d="M${x0} 1090 Q${x0 + 210} 1060 ${x0 + 420} 1095 L${x0 + 420} 1140 L${x0} 1140Z" fill="#4b3b2b"/>`;
    const smoke = calm < 1 ? `<circle cx="540" cy="${700 - (t * 40) % 200}" r="${60 + (t * 30) % 40}" fill="#888" opacity="${.25 * (1 - calm)}"/>` : '';
    return `<rect width="${W}" height="${H}" fill="#2a2a2a" opacity=".25"/>` + floorRect(1120) +
      trench(40, false) + trench(620, true) + smoke +
      (flash ? `<circle cx="300" cy="1010" r="26" fill="${C.yellow}"/><circle cx="780" cy="1010" r="26" fill="${C.yellow}"/>` : '') +
      tag(540, 330, '1914 – 1918', 52, C.white, C.ink, -2, pop(lt, 0.2)) +
      popG(`<rect x="525" y="700" width="10" height="300" fill="#ccc"/><path d="M535 705 Q620 690 690 720 Q620 760 535 750Z" fill="#fff"/>`, 535, 900, pop(lt, 6.2)) +
      tag(540, 520, '“YAŞA VƏ YAŞAT”', 62, C.yellow, C.ink, 2, pop(lt, 8.8));
  });
  // J: vampire bats
  S(51.15, 58.05, (lt, t) => {
    const share = ap(lt, 2.7, 1.0);
    const dropX = lerp(425, 645, share), dropY = 760 + Math.sin(share * Math.PI) * -60;
    const recip = ap(lt, 5.6, .4);
    return `<rect x="80" y="420" width="920" height="26" rx="13" fill="#4a3628"/>` +
      bat(205, 540, 2.0, 'neutral') + bat(425, 540, 2.0, 'happy') + bat(645, 540, 2.0, share > .9 ? 'happy' : 'sad') + bat(865, 540, 2.0, 'neutral') +
      (share > 0 && share < 1 ? `<path d="M${dropX} ${dropY - 20} Q${dropX + 18} ${dropY + 10} ${dropX} ${dropY + 20} Q${dropX - 18} ${dropY + 10} ${dropX} ${dropY - 20}Z" fill="${C.red}"/>` : '') +
      (share >= 1 ? heart(645, 760, .6 * pop(lt, 3.8), C.red) : '') +
      tag(540, 300, 'VAMPİR YARASALAR', 50, C.white, C.ink, -2, pop(lt, 0.15)) +
      tag(645, 360 + 470, 'AC QALAN', 36, C.red, C.white, 3, pop(lt, 1.45) * (1 - share)) +
      g(`<path d="M425 940 Q535 1040 645 940" stroke="${C.yellow}" stroke-width="10" fill="none"/><path d="M645 940 l-40 -6 l20 34z" fill="${C.yellow}"/><path d="M425 940 l40 -6 l-20 34z" fill="${C.yellow}"/>` + txt(540, 1110, 'KÖMƏK EDƏNƏ KÖMƏK', 44, C.yellow), '', recip);
  });
  // K: Nowak & Sigmund – forgiveness wins
  S(58.05, 64.35, (lt, t) => {
    const k = clamp((lt - 3.2) / 2.6);
    const pts = (f, n = 40) => Array.from({ length: n }, (_, i) => { const x = i / (n - 1); return [160 + x * 760 * k, 1200 - f(x * k) * 440]; });
    const line = (ps, col) => k > 0 ? `<polyline points="${ps.map(p => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` : '';
    const a = pts(x => 0.55 * x + 0.06 * Math.sin(x * 20)), b = pts(x => 0.9 * x * x * 0.4 + 0.55 * x);
    return portrait(330, 430, 'NOVAK', { glasses: true, hair: '#3a2a1a' }, pop(lt, 1.2)) + portrait(750, 430, 'ZİQMUND', { hair: '#8a7a6a', beard: false }, pop(lt, 1.8)) +
      g(`<path d="M160 740 L160 1210 L940 1210" stroke="#555c6b" stroke-width="6" fill="none"/>` + line(a, C.gray) + line(b, C.green) +
        txt(190, 790, '— BAĞIŞLAYAN TFT', 34, C.green, { anchor: 'start' }) + txt(190, 840, '— ADİ TFT', 34, C.gray, { anchor: 'start' }), '', ap(lt, 3.1, .3));
  });
  // L: conclusion – kindness is not weakness
  S(64.35, 70.85, (lt, t) => {
    const beat = 1 + 0.05 * Math.max(0, Math.sin(t * 7));
    const crown = pop(lt, 5.0);
    return `<circle cx="540" cy="760" r="${360 * beat}" fill="url(#glowR)"/>` +
      popG(heart(540, 800, 2.6 * beat, C.red), 540, 780, pop(lt, 0.1)) +
      (crown > 0 ? popG(`<path d="M430 590 L460 480 L510 560 L540 460 L570 560 L620 480 L650 590Z" fill="${C.yellow}"/>`, 540, 540, crown) : '') +
      popG(txt(540, 330, 'YAXŞILIQ ≠ ZƏİFLİK', 70, C.white), 540, 310, pop(lt, 1.5)) +
      tag(540, 1130, 'ƏN GÜCLÜ STRATEGİYA', 50, C.yellow, C.ink, -2, pop(lt, 5.0));
  });
  // M: not limitless – smart kindness
  S(70.85, 73.75, (lt, t) => {
    return popG(`<rect x="110" y="480" width="400" height="440" rx="30" fill="#2a2f3d"/>` + heart(310, 680, 1.4, C.red, .5) + txt(310, 860, 'SƏRHƏDSİZ', 44, C.gray) + cross(310, 520, 1), 310, 700, pop(lt, 0.4)) +
      popG(`<rect x="570" y="480" width="400" height="440" rx="30" fill="#2a2f3d" stroke="${C.yellow}" stroke-width="8"/>` + heart(770, 680, 1.4, C.red) +
        `<path d="M700 610 L840 610 L840 700 Q840 760 770 790 Q700 760 700 700Z" fill="none" stroke="${C.yellow}" stroke-width="10"/>` + txt(770, 860, 'AĞILLI', 50, C.yellow) + check(770, 520, 1), 770, 700, pop(lt, 1.6));
  });
  // N: the good don't lose – they play the long game
  S(73.75, 90, (lt, t) => {
    const walk = lt * 22;
    const sun = ap(lt, 1.8, 2);
    return `<circle cx="540" cy="${1060 - sun * 120}" r="${200 + sun * 60}" fill="${C.yellow}" opacity="${0.25 + sun * .45}"/><circle cx="540" cy="${1060 - sun * 120}" r="520" fill="url(#glowY)" opacity="${sun}"/>` +
      floorRect(1120) + `<path d="M470 1120 L610 1120 L1000 1920 L80 1920Z" fill="#2a2f3d"/>` +
      [0, 1, 2, 3].map(i => `<rect x="${532}" y="${1150 + ((i * 120 + walk * 3) % 480)}" width="16" height="${50 + ((i * 120 + walk * 3) % 480) * .2}" fill="${C.yellow}" opacity=".5"/>`).join('') +
      person({ x: 540, y: 1180 + Math.abs(Math.sin(t * 5)) * -8, s: .7, halo: true, face: 'happy', t }) +
      popG(txt(540, 380, 'YAXŞILAR UDUZMUR', 74, C.white), 540, 360, pop(lt, 0.1)) +
      popG(txt(540, 520, 'UZUN OYUN OYNAYIRLAR', 60, C.yellow), 540, 500, pop(lt, 2.5));
  });
  window.PART = { scenes, KW, duration: 79.4 };
})();
