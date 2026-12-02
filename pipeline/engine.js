// ---- Shared animation engine (SVG, 1080x1920) ----
const W = 1080, H = 1920, FLOOR = 1300;
const C = {
  bg1: '#1c2233', bg2: '#0b0d13', floor: '#141824', white: '#f4f1ea', ink: '#14161c',
  yellow: '#FFC531', red: '#FF3B47', green: '#3ddc84', blue: '#2d4b73', gray: '#8a8f98',
  orange: '#e07a2e', purple: '#5b3d8a', teal: '#2f6f73'
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = t => { t = clamp(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
const easeOut = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
const back = t => { t = clamp(t); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const ap = (lt, t0, d = .35) => clamp((lt - t0) / d);           // linear 0..1
const pop = (lt, t0, d = .4) => lt < t0 ? 0 : back((lt - t0) / d); // overshoot scale
const lerp = (a, b, t) => a + (b - a) * t;
const g = (inner, tr = '', op = 1) => `<g transform="${tr}" opacity="${op}">${inner}</g>`;
const popG = (inner, x, y, sc, op = 1) => sc <= 0.001 ? '' : `<g transform="translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})" opacity="${op}">${inner}</g>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function txt(x, y, s, size = 60, fill = C.white, o = {}) {
  const { w = 900, anchor = 'middle', op = 1, rot = 0, stroke = null, ls = 0 } = o;
  const st = stroke ? `stroke="${stroke}" stroke-width="${size * 0.16}" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${x}" y="${y}" font-family="Montserrat" font-weight="${w}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" opacity="${op}" letter-spacing="${ls}" ${st} transform="rotate(${rot} ${x} ${y})">${esc(s)}</text>`;
}
// label plate like "FİZİKİ AĞRI KİMİ" tag
function tag(x, y, s, size = 44, bg = C.red, fg = C.white, rot = -3, sc = 1) {
  const wdt = s.length * size * 0.72 + 60, h = size * 1.6;
  return popG(`<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - wdt / 2}" y="${y - h / 2}" width="${wdt}" height="${h}" rx="14" fill="${bg}"/>${txt(x, y + size * 0.36, s, size, fg)}</g>`, x, y, sc);
}
function bubble(x, y, s, size = 40, sc = 1, fg = C.ink, bg = C.white, tail = 'down') {
  const lines = s.split('\n');
  const wdt = Math.max(...lines.map(l => l.length)) * size * 0.68 + 70, h = lines.length * size * 1.25 + 46;
  const tl = tail === 'down' ? `<path d="M${x - 20} ${y + h / 2 - 2} L${x - 34} ${y + h / 2 + 36} L${x + 12} ${y + h / 2 - 2} Z" fill="${bg}"/>` : '';
  let t = ''; lines.forEach((l, i) => t += txt(x, y - (lines.length - 1) * size * 0.62 + i * size * 1.25 + size * 0.36, l, size, fg));
  return popG(`<rect x="${x - wdt / 2}" y="${y - h / 2}" width="${wdt}" height="${h}" rx="26" fill="${bg}"/>${tl}${t}`, x, y, sc);
}
function thought(x, y, inner, r = 120, sc = 1, fromX = null, fromY = null) {
  let dots = '';
  if (fromX !== null) for (let i = 1; i <= 2; i++) { const k = i / 3; dots += `<circle cx="${lerp(fromX, x, k)}" cy="${lerp(fromY, y + r, k)}" r="${8 + i * 6}" fill="#e9e6df"/>`; }
  return popG(`${dots}<circle cx="${x}" cy="${y}" r="${r}" fill="#e9e6df"/>${inner}`, x, y, sc);
}

function background(t, tint = null) {
  return `<defs>
   <radialGradient id="bgG" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${tint || C.bg1}"/><stop offset="1" stop-color="${C.bg2}"/></radialGradient>
   <linearGradient id="flG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#181c28"/><stop offset="1" stop-color="#0a0b10"/></linearGradient>
   <radialGradient id="spot" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <radialGradient id="glowY" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.yellow}" stop-opacity=".55"/><stop offset="1" stop-color="${C.yellow}" stop-opacity="0"/></radialGradient>
   <radialGradient id="glowR" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.red}" stop-opacity=".55"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
   <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bgG)"/>`;
}
const floorRect = (y = FLOOR) => `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#flG)"/><rect x="0" y="${y}" width="${W}" height="4" fill="#ffffff" opacity=".05"/>`;
const spotlight = (x, op = 1) => `<path d="M${x - 70} 0 L${x + 70} 0 L${x + 330} ${FLOOR + 40} L${x - 330} ${FLOOR + 40} Z" fill="url(#spot)" opacity="${op}"/><ellipse cx="${x}" cy="${FLOOR + 10}" rx="300" ry="40" fill="#fff" opacity="${0.05 * op}"/>`;

// ---- Character ----
function mouth(face) {
  switch (face) {
    case 'happy': return `<path d="M-22 -268 Q0 -246 22 -268" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'big': return `<path d="M-24 -272 Q0 -236 24 -272 Z" fill="${C.ink}"/>`;
    case 'sad': return `<path d="M-20 -256 Q0 -274 20 -256" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'smirk': return `<path d="M-18 -264 Q8 -262 24 -276" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'worried': return `<ellipse cx="0" cy="-262" rx="9" ry="12" fill="${C.ink}"/>`;
    case 'angry': return `<path d="M-20 -258 Q0 -270 20 -258" stroke="${C.ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    default: return `<path d="M-16 -264 L16 -264" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  }
}
function person(o) {
  const { x = 540, y = FLOOR, s: s0 = 1, suit = C.blue, face = 'neutral', halo = false, hat = false, helmet = false,
    prisoner = false, op = 1, look = 0, flip = false, arm = 'down', glasses = false, beard = false, hair = null, t = 0, blink = 0 } = o;
  const s = s0 * 1.3; const body = prisoner ? C.orange : suit;
  const breathe = 1 + Math.sin(t * 2.2 + x) * 0.006;
  const armL = arm === 'up' ? 'rotate(150 -46 -235)' : arm === 'give' ? 'rotate(-70 -46 -235)' : 'rotate(8 -46 -235)';
  const armR = arm === 'up' ? 'rotate(-150 46 -235)' : arm === 'give' ? 'rotate(70 46 -235)' : 'rotate(-8 46 -235)';
  let eyes = blink ? `<path d="M-28 -305 h16 M12 -305 h16" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`
    : `<ellipse cx="${-20 + look}" cy="-305" rx="6.5" ry="9" fill="${C.ink}"/><ellipse cx="${20 + look}" cy="-305" rx="6.5" ry="9" fill="${C.ink}"/>`;
  if (face === 'angry') eyes += `<path d="M-34 -326 L-8 -316 M34 -326 L8 -316" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
  if (face === 'sad' || face === 'worried') eyes += `<path d="M-32 -318 L-10 -326 M32 -318 L10 -326" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  let extra = '';
  if (glasses) extra += `<circle cx="-20" cy="-305" r="17" fill="none" stroke="${C.ink}" stroke-width="4"/><circle cx="20" cy="-305" r="17" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M-3 -305 h6" stroke="${C.ink}" stroke-width="4"/>`;
  if (beard) extra += `<path d="M-50 -290 Q-48 -220 0 -212 Q48 -220 50 -290 Q30 -262 0 -258 Q-30 -262 -50 -290Z" fill="#cfcac0"/>`;
  if (hair) extra += `<path d="M-58 -310 Q-60 -372 0 -366 Q60 -372 58 -310 Q40 -350 0 -346 Q-40 -350 -58 -310Z" fill="${hair}"/>`;
  if (hat) extra += `<ellipse cx="0" cy="-338" rx="86" ry="14" fill="#15171d"/><path d="M-50 -338 Q-52 -400 0 -398 Q52 -400 50 -338Z" fill="#15171d"/><rect x="-50" y="-352" width="100" height="12" fill="#3a3d46"/>`;
  if (helmet) extra += `<path d="M-68 -318 Q-66 -392 0 -392 Q66 -392 68 -318 Z" fill="#5d6b4a"/><rect x="-80" y="-324" width="160" height="12" rx="6" fill="#4a5639"/>`;
  if (halo) extra += `<ellipse cx="0" cy="-392" rx="44" ry="11" fill="none" stroke="${C.yellow}" stroke-width="7" opacity=".95"/>`;
  const shirt = prisoner ? `<path d="M-48 -200 H48 M-48 -160 H48 M-48 -120 H48" stroke="#b85f1e" stroke-width="6"/>`
    : `<path d="M-18 -250 L0 -205 L18 -250 Z" fill="${C.white}"/><path d="M-5 -240 L5 -240 L8 -170 L0 -160 L-8 -170 Z" fill="${C.red}" opacity=".85"/>`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s * breathe})" opacity="${op}">
   <ellipse cx="0" cy="4" rx="60" ry="10" fill="#000" opacity=".35"/>
   <rect x="-26" y="-112" width="20" height="108" rx="6" fill="#1b1d24"/><rect x="6" y="-112" width="20" height="108" rx="6" fill="#1b1d24"/>
   <ellipse cx="-18" cy="-4" rx="18" ry="8" fill="#c9d1cf"/><ellipse cx="18" cy="-4" rx="18" ry="8" fill="#c9d1cf"/>
   <g transform="${armL}"><rect x="-58" y="-240" width="22" height="120" rx="11" fill="${body}"/><circle cx="-47" cy="-118" r="13" fill="${C.white}"/></g>
   <g transform="${armR}"><rect x="36" y="-240" width="22" height="120" rx="11" fill="${body}"/><circle cx="47" cy="-118" r="13" fill="${C.white}"/></g>
   <rect x="-50" y="-256" width="100" height="150" rx="22" fill="${body}"/>${shirt}
   <rect x="-14" y="-262" width="28" height="16" fill="${C.white}"/>
   <circle cx="0" cy="-305" r="60" fill="${C.white}"/><circle cx="-20" cy="-290" r="62" fill="#000" opacity="0" />
   ${eyes}${mouth(face)}${extra}
  </g>`;
}
function heart(x, y, s = 1, fill = C.red, op = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M0 40 C-90 -20 -60 -100 0 -60 C60 -100 90 -20 0 40Z" fill="${fill}"/><path d="M-38 -52 Q-50 -40 -46 -26" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/></g>`;
}
function bars(x, y, w, h, prog = 1, n = 7) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const yy = y - h * (1 - easeOut(prog));
  for (let i = 0; i <= n; i++) s += `<rect x="${x + i * w / n - 7}" y="${yy}" width="14" height="${h}" rx="7" fill="#7c8491"/>`;
  s += `<rect x="${x - 10}" y="${yy}" width="${w + 20}" height="18" rx="6" fill="#5f6672"/><rect x="${x - 10}" y="${yy + h - 18}" width="${w + 20}" height="18" rx="6" fill="#5f6672"/>`;
  return s;
}
function portrait(x, y, label, opt = {}, sc = 1) {
  const inner = person({ x: x, y: y + 330, s: .62, suit: opt.suit || '#3a3a46', beard: opt.beard, glasses: opt.glasses, hair: opt.hair, face: opt.face || 'neutral' });
  return popG(`<rect x="${x - 150}" y="${y - 150}" width="300" height="340" rx="10" fill="#b48a3c"/><rect x="${x - 132}" y="${y - 132}" width="264" height="304" fill="#2a2f3d"/>
    <clipPath id="pc${label.length}${Math.round(x)}"><rect x="${x - 132}" y="${y - 132}" width="264" height="304"/></clipPath><g clip-path="url(#pc${label.length}${Math.round(x)})">${inner}</g>
    ${tag(x, y + 230, label, 40, C.white, C.ink, 0)}`, x, y, sc);
}
function wolf(x, y, s = 1, op = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-150 60 L-120 -160 L-60 -80 L60 -80 L120 -160 L150 60 L80 150 L0 210 L-80 150 Z" fill="#05060a"/>
  <path d="M-80 0 L-30 20 L-80 30Z M80 0 L30 20 L80 30Z" fill="${C.red}"/></g>`;
}
function monitor(x, y, s, inner, op = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><rect x="-110" y="-80" width="220" height="150" rx="14" fill="#2b3040"/><rect x="-96" y="-66" width="192" height="122" rx="6" fill="#0e1118"/>${inner}<rect x="-16" y="70" width="32" height="30" fill="#2b3040"/><rect x="-60" y="96" width="120" height="12" rx="6" fill="#2b3040"/></g>`;
}
function trophy(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -120 H70 Q70 0 0 20 Q-70 0 -70 -120Z" fill="${C.yellow}"/><path d="M-70 -100 Q-120 -100 -110 -50 Q-100 -20 -60 -20" stroke="${C.yellow}" stroke-width="14" fill="none"/><path d="M70 -100 Q120 -100 110 -50 Q100 -20 60 -20" stroke="${C.yellow}" stroke-width="14" fill="none"/><rect x="-14" y="18" width="28" height="40" fill="#d9a520"/><rect x="-55" y="56" width="110" height="24" rx="6" fill="#d9a520"/></g>`;
}
function bat(x, y, s = 1, face = 'neutral', op = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M0 -70 L0 -40" stroke="#555" stroke-width="5"/>
   <path d="M-20 -30 Q-80 -60 -100 10 Q-70 0 -60 30 Q-40 10 -22 30Z M20 -30 Q80 -60 100 10 Q70 0 60 30 Q40 10 22 30Z" fill="#3b2f52"/>
   <ellipse cx="0" cy="10" rx="34" ry="46" fill="#4a3b66"/><path d="M-22 50 L-30 70 L-12 56Z M22 50 L30 70 L12 56Z" fill="#4a3b66"/>
   <circle cx="-12" cy="22" r="5" fill="#fff"/><circle cx="12" cy="22" r="5" fill="#fff"/>
   ${face === 'sad' ? `<path d="M-10 2 Q0 10 10 2" stroke="#fff" stroke-width="3" fill="none"/>` : `<path d="M-10 6 Q0 -2 10 6" stroke="#fff" stroke-width="3" fill="none"/>`}</g>`;
}
function check(x, y, s = 1, col = C.green) { return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="40" fill="${col}"/><path d="M-18 0 L-4 14 L20 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function cross(x, y, s = 1, col = C.red) { return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="40" fill="${col}"/><path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`; }

// ---- Captions ----
function buildChunks(words) {
  const chunks = []; let cur = [];
  words.forEach((w, i) => {
    cur.push(i);
    const len = cur.map(j => words[j].t).join(' ').length;
    const punct = /[.,:?!…”"—]$/.test(w.t) || w.t.endsWith('...');
    const next = words[i + 1];
    const gap = next ? next.s - w.e : 9;
    if (punct || cur.length >= 3 || len > 16 || gap > 0.35) { chunks.push(cur); cur = []; }
  });
  if (cur.length) chunks.push(cur);
  return chunks.map((c, k) => ({ idx: c, s: words[c[0]].s - 0.05, e: chunks[k + 1] ? words[chunks[k + 1][0]].s - 0.05 : words[c[c.length - 1]].e + 1.2 }));
}
function wordColor(word, KW) {
  const w = word.toLocaleLowerCase('az').replace(/[“”".,:?!…—]/g, '');
  for (const [col, list] of KW) if (list.some(k => w === k || (k.endsWith('*') && w.startsWith(k.slice(0, -1))))) return col;
  return C.white;
}
function captionHTML(t, words, chunks, KW) {
  const ch = chunks.find(c => t >= c.s && t < c.e);
  if (!ch) return '';
  const inP = easeOut((t - ch.s) / 0.12);
  let html = `<div class="cap" style="opacity:${inP};transform:translateY(${(1 - inP) * 14}px)">`;
  ch.idx.forEach(i => {
    const w = words[i]; const spoken = t >= w.s - 0.02;
    const col = wordColor(w.t, KW);
    const active = t >= w.s && t < w.e + 0.08;
    const sc = active ? 1 + 0.05 * Math.sin(clamp((t - w.s) / 0.2) * Math.PI) : 1;
    const shown = w.t.replace(/^—$/, '');
    if (!shown) return;
    html += `<span style="color:${spoken ? col : 'rgba(150,155,165,.55)'};display:inline-block;margin:0 .2em;transform:scale(${sc})">${esc(shown.toLocaleUpperCase('az'))}</span>`;
  });
  return html + '</div>';
}

const normW = w => w.toLocaleLowerCase('az').replace(/[“”"'.,:;?!…—]/g, '');
window.makeAt = function (words) {
  return (w, n = 1) => {
    let c = 0; const k = normW(w);
    for (const x of words) if (normW(x.t) === k && ++c === n) return x.s;
    throw new Error('word not found: ' + w + ' #' + n);
  };
};
window.setupVideo = function (cfg) {
  if (window.PART_FN) Object.assign(cfg, window.PART_FN(makeAt(cfg.words), cfg.words));
  window.__cfg = cfg;
  cfg.chunks = buildChunks(cfg.words);
};
window.renderAt = function (t) {
  const cfg = window.__cfg;
  const sc = cfg.scenes.find(s => t >= s.s && t < s.e) || cfg.scenes[cfg.scenes.length - 1];
  const lt = t - sc.s, dur = sc.e - sc.s;
  const zoom = 1 + 0.035 * clamp(lt / dur);
  const fadeIn = clamp(lt / 0.22);
  let inner = sc.draw(lt, t, dur);
  const flash = lt < 0.12 ? (1 - lt / 0.12) * 0.25 : 0;
  document.getElementById('svg').innerHTML = background(t, sc.tint) +
    `<g transform="translate(540 900) scale(${zoom}) translate(-540 -900)" opacity="${fadeIn}">${inner}</g>` +
    `<rect width="${W}" height="${H}" fill="url(#vig)"/>` + (flash ? `<rect width="${W}" height="${H}" fill="#000" opacity="${flash}"/>` : '');
  document.getElementById('cap').innerHTML = (sc.noCap ? '' : captionHTML(t, cfg.words, cfg.chunks, cfg.KW));
};
