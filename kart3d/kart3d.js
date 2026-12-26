// Lajeado Bit Kart 3D (versão de teste): física, adversários, câmera, controles e telas.
// A física e a IA seguem as mesmas contas do Lajeado Bit Kart (game.js), sem chuva nem poças.
import * as T from './three.module.min.js';
import { criaPista, montaCena, criaKart, clamp, adiff } from './cena.js';

const VERSAO = '0.1.0', $ = id => document.getElementById(id), DT = 1 / 60, VOLTAS = 3, GRIP = 26;
const CC = [22, 31.8, 38.16], DIF = [{ v: .95, al: .58, var: 1.7, rub: [.06, .10] }, { v: .99, al: .68, var: 1.1, rub: [.07, .13] }, { v: 1.015, al: .75, var: .7, rub: [.07, .15] }];
const ITEM = ['', 'Chimarrão turbo', 'Casca de bergamota', 'Pinhão'], CAMS = [['atrás', 6.4, 2.7, 5], ['alta', 10.5, 5.6, 7], ['piloto', 0, 0, 0]];
const cfg = { sel: 0, cc: 1, q: matchMedia('(pointer:coarse)').matches ? 0 : 1, cam: 0 };
try { Object.assign(cfg, JSON.parse(localStorage.getItem('lbk3d') || '{}')); } catch { }
const salva = () => { try { localStorage.setItem('lbk3d', JSON.stringify(cfg)); } catch { } };

let P, cena, D, ren, cam, karts = [], modelos = [], eu, estado = 'load', tempo = 0, corrida = 0, conta = 0, pausado = false, caixas = [], cascas = [], tiros = [], msg = '', msgT = 0, errado = 0, fimT = 0, placar = [], pico = 0;

// ---------- carga ----------
async function carrega() {
  const passo = (p, t) => { $('bar').firstElementChild.style.width = p + '%'; if (t) $('lt').textContent = t; };
  // as imagens vêm por fetch e viram blob: funciona igual no site e dentro do Claude
  const img = async u => { const r = await fetch(u); if (!r.ok) throw new Error('não consegui carregar ' + u.slice(0, 40)); const t = await new T.TextureLoader().loadAsync(URL.createObjectURL(await r.blob())); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const desenho = async u => { const t = await new T.TextureLoader().loadAsync(u); t.colorSpace = T.SRGBColorSpace; return t; };
  D = await (await fetch('centro3d.json')).json(); passo(20, 'Carregando as fachadas…');
  let feito = 0; const conta1 = p => p.then(t => (passo(20 + 50 * ++feito / (D.npage + 1)), t));
  const [chao, ...fac] = await Promise.all([img('chao.webp'), ...Array.from({ length: D.npage }, (_, i) => img(`fachadas${i}.webp`))].map(conta1));
  const S = {}; await Promise.all(Object.entries(D.S).map(async ([k, u]) => { S[k] = await desenho(u); if (k.startsWith('duo')) { S[k].repeat.set(1, 146 / 236); S[k].offset.set(0, 1 - 146 / 236); } if (k.startsWith('led')) { const f = S[k].image; S[k].repeat.set(1, 72 / f.height); S[k].offset.set(0, 1 - 72 / f.height); } }));
  for (const t of fac) t.magFilter = T.NearestFilter;
  passo(75, 'Levantando os prédios…'); await new Promise(r => setTimeout(r, 30));
  P = criaPista(D.track); cena = montaCena(D, { chao, fac, S }, P); passo(92, 'Pintando os karts…'); await new Promise(r => setTimeout(r, 20));
  modelos = D.chars.map(c => { const m = criaKart(c); cena.cena.add(m.g); return m; });
  ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); ren.shadowMap.type = T.PCFShadowMap; cam = new T.PerspectiveCamera(64, 1, .15, 2200);
  criaItens(S.box0); criaPoeira(); mapa(); qualidade(); menu(); novaCorrida(true); $('load').remove(); $('ver').textContent = VERSAO;
  addEventListener('resize', tamanho); tamanho(); ultimo = performance.now(); requestAnimationFrame(quadro);
}
function tamanho() { const w = innerWidth, h = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio, cfg.q ? 2 : 1) * escala); ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 78 : 64; cam.updateProjectionMatrix(); }
let escala = 1;
function qualidade() { ren.shadowMap.enabled = !!cfg.q; cena.sol.castShadow = !!cfg.q; escala = 1; $('bQ').textContent = 'Gráfico: ' + (cfg.q ? 'completo' : 'leve'); cena.cena.traverse(o => { if (o.material) o.material.needsUpdate = true; }); }

// ---------- itens e efeitos ----------
let mCaixa, mCasca, mTiro, po;
function criaItens(tx) {
  tx.magFilter = T.NearestFilter;
  mCaixa = new T.InstancedMesh(new T.BoxGeometry(1.05, 1.05, 1.05), new T.MeshLambertMaterial({ map: tx, emissive: '#552211', emissiveIntensity: .5 }), 12);
  mCasca = new T.InstancedMesh(new T.SphereGeometry(.38, 8, 5).scale(1, .35, 1), new T.MeshLambertMaterial({ color: '#f08a12', flatShading: true }), 24);
  mTiro = new T.InstancedMesh(new T.SphereGeometry(.26, 9, 7).scale(1.4, 1, 1), new T.MeshLambertMaterial({ color: '#7a3e14' }), 12);
  for (const m of [mCaixa, mCasca, mTiro]) { m.castShadow = true; m.frustumCulled = false; cena.cena.add(m); }
}
function criaPoeira() { const n = 160, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3).fill(-999), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3), 3)); po = new T.Points(g, new T.PointsMaterial({ size: .3, vertexColors: true })); po.frustumCulled = false; po.l = Array.from({ length: n }, () => ({ t: 0 })); po.k = 0; cena.cena.add(po); }
function solta(x, y, z, vx, vy, vz, t, c) { const q = po.l[po.k = (po.k + 1) % po.l.length]; Object.assign(q, { x, y, z, vx, vy, vz, t }); new T.Color(c).toArray(po.geometry.attributes.color.array, po.k * 3); po.geometry.attributes.color.needsUpdate = true; }
function poeira(dt) { const a = po.geometry.attributes.position.array; po.l.forEach((q, i) => { if (q.t > 0) { q.t -= dt; q.vy -= 9 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; a[i * 3] = q.x; a[i * 3 + 1] = q.t > 0 ? q.y : -999; a[i * 3 + 2] = q.z; } }); po.geometry.attributes.position.needsUpdate = true; }

// ---------- corrida ----------
function novoKart(ci, g, ia) {
  const s = P.S0 - 6 - g * 7, d = P.grid(g), p = P.at(s, d), q = P.proj(p[0], p[1], -1);
  return { ci, x: p[0], y: p[1], a: p[2], m: p[2], v: 0, hz: 0, hv: 0, drift: 0, dc: 0, boost: 0, spin: 0, item: 0, roul: 0, s: q.s, d: q.d, idx: q.i, prog: -((P.S0 - q.s + P.L) % P.L), steer: 0, ia, lane: (Math.random() - .5) * 2, laneT: 0, skill: .94 + ((ci * 37) % 7) / 100, itemT: 2 + Math.random() * 4, bump: 0, place: g + 1, fim: 0, volta: 0, t0: 0, melhor: 0, rub: 1, off: false, slide: 0, giro: 0, alt: 0, sl: 0 };
}
function novaCorrida(demo) {
  const o = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => i !== cfg.sel); o.splice(4, 0, cfg.sel); karts = o.map((ci, g) => novoKart(ci, g, demo || ci !== cfg.sel)); eu = karts.find(k => k.ci === cfg.sel);
  caixas = []; cascas = []; tiros = []; placar = []; corrida = 0; fimT = 0; errado = 0; msg = ''; pausado = false; pico = 0;
  for (const of of P.BOXS) for (const f of [-.62, -.21, .21, .62]) { const s = P.S0 + of, p = P.at(s, f * P.HW[P.idx(s)]); caixas.push({ x: p[0], z: p[1], y: P.elv(s), t: 0 }); }
  if (demo) { estado = 'menu'; karts.forEach((k, i) => { const s = P.S0 + 30 - i * 9, p = P.at(s, P.RL[P.idx(s)]); Object.assign(k, { x: p[0], y: p[1], a: p[2], m: p[2], v: 15 }); const q = P.proj(k.x, k.y, -1); k.idx = q.i; k.s = q.s; k.prog = s - P.S0; }); }
  else { estado = 'conta'; conta = 4; }
  camS = null; $('menu').hidden = !demo; $('hud').hidden = $('tools').hidden = !!demo; $('res').hidden = $('pause').hidden = true; $('touch').classList.toggle('on', !demo);
}
function roda(k) { if (k.spin > 0) return; k.spin = 1.1; k.drift = 0; k.dc = 0; k.boost = 0; if (k === eu) som('roda'); }
function usa(k) {
  const it = k.item; if (!it || k.roul > 0) return; k.item = 0; const c = Math.cos(k.a), s = Math.sin(k.a);
  if (it === 1) { k.boost = 1.6; if (k === eu) som('turbo'); } if (it === 2) cascas.push({ x: k.x - c * 1.8, y: k.y - s * 1.8, h: P.elv(k.s), o: k, t: .5 });
  if (it === 3) { tiros.push({ x: k.x + c * 1.8, y: k.y + s * 1.8, a: k.a, v: Math.max(44, k.v + 16), vida: 3.5, o: k, idx: k.idx, h: 0 }); if (k === eu) som('tiro'); }
}
function fisica(k, inp, dt) {
  const base = CC[cfg.cc] * (k.ia ? k.skill * k.rub * DIF[cfg.cc].v : 1); k.hv -= 30 * dt; k.hz = Math.max(0, k.hz + k.hv * dt); if (k.hz === 0) k.hv = 0;
  if (k.ia) { k.preso = Math.abs(k.v) < 2 && k.spin <= 0 ? (k.preso || 0) + dt : 0; if (k.preso > 1.5) volta(k, 3); }
  if (k.spin > 0) { k.spin -= dt; k.giro = k.spin > 0 ? k.giro + 13 * dt : 0; k.v *= Math.pow(.25, dt); move(k, dt); return; }
  k.giro = 0;
  const pr = P.proj(k.x, k.y, k.idx), off = k.off = Math.abs(pr.d) > P.HW[pr.i] + .4, sl = k.sl = P.SLP[pr.i] * (Math.cos(adiff(k.m, Math.atan2(P.NY[pr.i], P.NX[pr.i]))) >= 0 ? 1 : -1);
  let vmax = (base * (off ? .55 : 1) + (k.boost > 0 ? 8 : 0)) * clamp(1 - sl * 1.7, .76, 1.16);
  if (k === eu && !k.fim && estado === 'corrida') { const lento = Math.abs(k.v) < 1.5; k.offT = lento && (off || Math.abs(pr.d) > P.HW[pr.i] - 1) ? (k.offT || 0) + dt : 0; if (k.offT > 5) { volta(k, 2); aviso('De volta à pista', 1.5); } }
  const vth = CC[cfg.cc] * .5, vac = k.vac = karts.some(o => o !== k && k.v > vth && o.prog - k.prog > 3 && o.prog - k.prog < 24 && Math.abs(o.d - k.d) < 1.7 && o.v > vth * .8); if (vac) vmax *= 1.075;
  if (k.boost > 0) { k.boost -= dt; k.v = Math.min(vmax, k.v + 40 * dt); } if (k.v > 0 || sl < 0) k.v -= sl * 15 * dt;
  const kc = Math.max(1, Math.sqrt(CC[cfg.cc] / 26.5));
  if (inp.acc) k.v += (k.v < vmax ? (13 - 6 * k.v / vmax) * kc + (vac ? 2.5 : 0) : -12) * dt; else if (inp.brk) k.v = Math.max(-7, k.v - (k.v > 0 ? 26 * kc : 8) * dt); else k.v -= Math.sign(k.v) * Math.min(Math.abs(k.v), 5 * dt);
  if (off && k.v > vmax) k.v -= 18 * dt; k.steer += (inp.st - k.steer) * Math.min(1, 10 * dt);
  if (inp.pulo && k.hz === 0 && k.v > 3) { k.hv = 6; k.hz = .01; if (k === eu) som('pulo'); }
  if (inp.seg && !k.drift && k.hz > 0 && k.hv < 0 && Math.abs(inp.st) > .3 && k.v > 10) k.drift = Math.sign(inp.st);
  if (k.drift && (!inp.seg || k.v < 8)) { if (k.dc > 1) { k.boost = Math.max(k.boost, k.dc > 2 ? 1.1 : .6); if (k === eu) som('turbo'); } k.drift = 0; k.dc = 0; }
  const av = Math.abs(k.v), sp = av < 9 ? Math.max(av / 9, Math.min(1, av / 2.5) * .75) : 1; let t;
  if (k.drift) { t = k.drift * (1.15 + .95 * k.steer * k.drift) * sp; k.dc += dt * (1 + (k.steer * k.drift > .3 ? .9 : 0)); } else t = k.steer * 2.15 * sp * (1 - .25 * av / base);
  if (k.v < 0) t = -t; const G = GRIP * (off ? .8 : 1), al = Math.abs(t * k.v); k.slide = 0;
  if (al > G && k.v > 6) { const ex = al / G; if (!k.drift) { t *= (1 + .3 * (ex - 1)) / ex; k.v -= (al - G) * .32 * dt; k.slide = ex - 1; } else if (ex > 1.35) k.v -= (al - 1.35 * G) * .12 * dt; }
  k.a += t * dt; if (!k.drift) k.v -= Math.abs(t) * k.v * .05 * dt; k.m += adiff(k.a, k.m) * Math.min(1, (k.drift ? 3.2 : 12) * dt); move(k, dt);
}
function volta(k, ad) { const p = P.at(k.s + ad, clamp(P.RL[k.idx], -3, 3)); k.x = p[0]; k.y = p[1]; k.a = k.m = p[2]; k.v = 4; k.preso = k.offT = 0; }
function bate(k) { if (k.v > 6 && k.bump <= 0) { k.bump = .3; if (k === eu) som('bate'); } }
function move(k, dt) {
  k.x += Math.cos(k.m) * k.v * dt; k.y += Math.sin(k.m) * k.v * dt; const p = P.proj(k.x, k.y, k.idx), W = Math.max(P.HW[p.i] + .3, (p.d > 0 ? P.WR[p.i] : P.WL[p.i]) - 1);
  if (Math.abs(p.d) > W) { const e = Math.abs(p.d) - W, sg = Math.sign(p.d); k.x -= p.nx * sg * e; k.y -= p.ny * sg * e; const into = (Math.cos(k.m) * p.nx + Math.sin(k.m) * p.ny) * sg * Math.sign(k.v);
    if (into > .12) { bate(k); k.v *= Math.abs(k.v) > 5 ? .6 : .85; if (Math.abs(k.v) > 6) { const ta = Math.atan2(P.NY[p.i], P.NX[p.i]), tg = Math.cos(adiff(k.m, ta)) > 0 ? ta : ta + Math.PI; k.m += adiff(tg, k.m) * .5; k.a += adiff(tg, k.a) * .25; } } }
  for (const t of D.trees) { const dx = k.x - t[0], dy = k.y - t[1], d = Math.hypot(dx, dy); if (d < 1 && d > 0) { k.x = t[0] + dx / d; k.y = t[1] + dy / d; bate(k); if ((Math.cos(k.m) * -dx + Math.sin(k.m) * -dy) / d * Math.sign(k.v) > .12) k.v *= .5; } }
  k.bump -= dt; const q = P.proj(k.x, k.y, k.idx); let ds = q.s - k.s; if (ds < -P.L / 2) ds += P.L; if (ds > P.L / 2) ds -= P.L; k.prog += ds; k.s = q.s; k.idx = q.i; k.d = q.d;
}
function ia(k, dt) {
  const F = DIF[cfg.cc], sw = F.var * (1.3 - (k.skill - .94) * 5); k.laneT -= dt; if (k.laneT < 0) { k.laneT = 2 + Math.random() * 3; k.lane = (Math.random() - .5) * 2 * sw; }
  const la = 6 + Math.max(0, k.v) * .45, ja = P.idx(k.s + la); let des = 0;
  for (const o of karts) { const ds = o.prog - k.prog; if (o !== k && ds > 0 && ds < 12 && Math.abs(o.d - k.d) < 2.2) des += (k.d > o.d ? 1 : -1) * 1.8; }
  for (const p of cascas) { const q = P.proj(p.x, p.y, k.idx), ds = q.s - k.s; if (ds > 0 && ds < 22 && Math.abs(q.d - k.d) < 2) des += (k.d > q.d ? 1 : -1) * 2.5; }
  const hw = P.HW[ja] - 1, t = P.at(k.s + la, clamp(P.RL[ja] + k.lane + des, -hw, hw)), st = clamp(adiff(Math.atan2(t[1] - k.y, t[0] - k.x), k.a) * 2.6, -1, 1);
  let vt = 99; const AL = GRIP * F.al * (1 + (k.skill - .97) * 2); for (let s = 0; s < Math.max(90, k.v * k.v / 24); s += 4) { const r = 1 / Math.max(1e-4, Math.abs(P.KR[P.idx(k.s + s)]) + Math.abs(k.lane) * .002); vt = Math.min(vt, Math.sqrt(AL * r + 28 * s)); }
  k.itemT -= dt; if (k.item && k.roul <= 0 && k.itemT < 0 && !k.fim && ((k.item === 1 && vt > 25) || (k.item === 2 && (Math.random() < .01 || karts.some(o => k.prog - o.prog > 0 && k.prog - o.prog < 25))) || (k.item === 3 && karts.some(o => o.prog - k.prog > 5 && o.prog - k.prog < 45 && Math.abs(o.d - k.d) < 3)))) { usa(k); k.itemT = 1 + Math.random() * 3; }
  return { acc: k.v < vt, brk: k.v > vt + 2, st, pulo: false, seg: false };
}
function passo(dt) {
  tempo += dt; if (msgT > 0) msgT -= dt; const inp = entrada();
  if (estado === 'conta') { const a = Math.ceil(conta); conta -= dt; const b = Math.ceil(conta); if (b !== a && b <= 3) som(b > 0 ? 'bip' : 'vai'); if (conta <= 0) { estado = 'corrida'; aviso('Vai!', 1); if (inp.acc && conta > -.1 && pico > 0 && pico < .75) { eu.boost = 1; som('turbo'); } } pico = inp.acc ? pico + dt : 0; for (const k of karts) k.gas = k.ia ? 1 : inp.acc; return; }
  if (estado === 'corrida') corrida += dt;
  for (const k of karts) {
    if (k.ia) { const dp = eu.prog - k.prog, R = DIF[cfg.cc].rub; k.rub = estado === 'menu' ? .8 : 1 + (dp > 0 ? Math.min(1, dp / 90) * R[0] : Math.max(-1, dp / 90) * R[1]); }
    fisica(k, k.ia || k.fim ? ia(k, dt) : inp, dt); if (!k.ia && !k.fim && inp.item) usa(k); if (k.roul > 0) { k.roul -= dt; if (k.roul <= 0 && k === eu) som('item'); }
    const v = Math.floor(k.prog / P.L) + 1; if (v > k.volta) { if (k.volta > 0 && estado === 'corrida') { const t = corrida - k.t0; if (!k.melhor || t < k.melhor) k.melhor = t; } k.t0 = corrida; k.volta = v; if (k === eu && estado === 'corrida' && v > 1 && v <= VOLTAS) { aviso(v === VOLTAS ? 'Última volta!' : 'Volta ' + v, 1.6); som('bip'); } if (v > VOLTAS && !k.fim && estado === 'corrida') { k.fim = corrida; placar.push(k); if (k === eu) { estado = 'fim'; fimT = 0; aviso(placar.length + 'º lugar!', 4); som('vai'); } } }
  }
  if (estado === 'fim') { corrida += dt; fimT += dt; for (const k of karts) if (!k.fim && k.prog >= P.L * VOLTAS) { k.fim = corrida; placar.push(k); } if (fimT > 4 && $('res').hidden) resultado(); }
  // batida entre karts
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const a = karts[i], b = karts[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d < 1.6 && d > .01 && Math.abs(a.hz - b.hz) < 1) { const e = (1.6 - d) / 2, nx = dx / d, ny = dy / d; a.x -= nx * e; a.y -= ny * e; b.x += nx * e; b.y += ny * e; const r = (a.v * Math.cos(a.m) - b.v * Math.cos(b.m)) * nx + (a.v * Math.sin(a.m) - b.v * Math.sin(b.m)) * ny; if (r > 0) { const f = nx * Math.cos(a.m) + ny * Math.sin(a.m); a.v -= r * .5 * f; b.v += r * .5 * f; if (r > 3 && (a === eu || b === eu)) som('bate'); } } }
  // itens
  for (const b of caixas) { if (b.t > 0) { b.t -= dt; continue; } for (const k of karts) if (Math.hypot(k.x - b.x, k.y - b.z) < 1.5) { b.t = 4; if (!k.item && !k.fim) { const l = k.place; k.item = Math.random() < .25 + l * .05 ? 1 : Math.random() < .5 ? 3 : 2; k.roul = 1; k.itemT = 1.5 + Math.random() * 3; } if (k === eu) som('caixa'); break; } }
  cascas = cascas.filter(p => { p.t -= dt; for (const k of karts) if ((k !== p.o || p.t < 0) && k.hz < .5 && Math.hypot(k.x - p.x, k.y - p.y) < 1.2) { roda(k); return false; } return true; }).slice(-24);
  tiros = tiros.filter(p => { p.vida -= dt; const q = P.proj(p.x, p.y, p.idx); p.idx = q.i; p.h = P.elv(q.s); const f = P.at(q.s + 9, q.d); let al = Math.atan2(f[1] - p.y, f[0] - p.x); for (const k of karts) if (k !== p.o && Math.hypot(k.x - p.x, k.y - p.y) < 14 && Math.cos(adiff(Math.atan2(k.y - p.y, k.x - p.x), p.a)) > .7) al = Math.atan2(k.y - p.y, k.x - p.x); p.a += clamp(adiff(al, p.a), -4 * dt, 4 * dt); p.x += Math.cos(p.a) * p.v * dt; p.y += Math.sin(p.a) * p.v * dt; if (Math.abs(q.d) > (q.d > 0 ? P.WR : P.WL)[q.i]) return false; for (const k of karts) if (k !== p.o && Math.hypot(k.x - p.x, k.y - p.y) < 1.4) { roda(k); return false; } return p.vida > 0; }).slice(-12);
  const od = [...karts].sort((a, b) => (a.fim || 1e9) - (b.fim || 1e9) || b.prog - a.prog); od.forEach((k, i) => k.place = i + 1);
  const c = Math.cos(adiff(eu.a, Math.atan2(P.NY[eu.idx], P.NX[eu.idx]))); errado = estado === 'corrida' && c < -.3 && eu.v > 3 ? errado + dt : 0;
  for (const k of karts) { if ((k.drift || k.slide > .15) && k.hz === 0 && Math.random() < .7) for (const l of [-.6, .6]) solta(k.x - Math.cos(k.a) * .8 - Math.sin(k.a) * l, k.alt + .12, k.y - Math.sin(k.a) * .8 + Math.cos(k.a) * l, (Math.random() - .5) * 2, 1 + Math.random() * 1.5, (Math.random() - .5) * 2, .35, k.drift ? k.dc > 2 ? '#ff7a1f' : k.dc > 1 ? '#5fc8ff' : '#e8e8e8' : '#d8d8d8'); if (k.off && k.v > 9 && Math.random() < .3) solta(k.x, k.alt + .1, k.y, (Math.random() - .5) * 2, 1.4, (Math.random() - .5) * 2, .4, '#c8b48a'); }
  poeira(dt);
}
const aviso = (t, s) => { msg = t; msgT = s; };

// ---------- desenho ----------
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), vA = new T.Vector3(), vB = new T.Vector3(), UM = new T.Vector3(1, 1, 1), NADA = new T.Vector3(0, 0, 0); let camS = null;
function altura(k) { // altura do chão embaixo do kart, com o degrau da calçada
  const i = k.idx, h = P.HW[i], t = (k.d > 0 ? P.TR : P.TL)[i]; return P.elv(k.s) + (t === 2 ? 0 : cena.CUP * clamp((Math.abs(k.d) - h) / .5, 0, 1)); }
function posicoes(dt) {
  for (const k of karts) {
    const m = modelos[k.ci]; k.alt += (altura(k) - k.alt) * Math.min(1, dt * 14); if (Math.abs(altura(k) - k.alt) > 1) k.alt = altura(k);
    m.g.position.set(k.x, k.alt + k.hz, k.y); const lado = k.steer * clamp(k.v / 20, -1, 1); m.g.rotation.set(0, -k.a - (k.drift ? k.drift * .35 : 0) - k.giro, Math.atan(k.sl || 0), 'YXZ');
    m.corpo.rotation.x += (lado * .09 - m.corpo.rotation.x) * Math.min(1, dt * 8); m.corpo.position.y = Math.sin(tempo * 43 + k.ci) * (estado === 'conta' && k.gas ? .018 : .006);
    for (const r of m.rodas) { r.roda.rotation.z -= k.v * dt / r.r; if (r.frente) r.pivo.rotation.y = -k.steer * .45; } m.fogo.visible = k.boost > 0; if (k.boost > 0) m.fogo.scale.setScalar(.8 + Math.random() * .5);
    m.g.visible = !(k === eu && cfg.cam === 2 && estado !== 'menu' && estado !== 'fim');
  }
  const poe = (m, l, f) => { for (let i = 0; i < m.count; i++) m.setMatrixAt(i, l[i] ? f(l[i], i) : M.compose(vA.set(0, -99, 0), Q.identity(), NADA)); m.instanceMatrix.needsUpdate = true; };
  poe(mCaixa, caixas, (b, i) => M.compose(vA.set(b.x, b.y + 1 + Math.sin(tempo * 3 + i) * .12, b.z), Q.setFromEuler(E.set(.3, tempo * 1.8 + i, .2)), b.t > 0 ? NADA : UM));
  poe(mCasca, cascas, p => M.compose(vA.set(p.x, p.h + .12, p.y), Q.identity(), UM)); poe(mTiro, tiros, p => M.compose(vA.set(p.x, p.h + .45, p.y), Q.setFromEuler(E.set(0, -p.a, tempo * 14)), UM));
}
function camera(dt) {
  const k = estado === 'menu' ? karts.find(o => o.ci === cfg.sel) : eu, frente = k.m + adiff(k.a, k.m) * .5; let mud = false;
  if (!camS || camS.k !== k) { camS = { k, a: frente, y: k.alt }; mud = true; }
  if (estado === 'fim' || estado === 'menu') { const t = tempo * .22 + (estado === 'menu' ? Math.floor(tempo / 14) * 1.3 : 0), r = 7.5; vA.set(k.x - Math.cos(k.m + Math.sin(t) * 1.1) * r, k.alt + 3 + Math.sin(t * .7), k.y - Math.sin(k.m + Math.sin(t) * 1.1) * r); vB.set(k.x, k.alt + 1.3, k.y); }
  else {
    camS.a += adiff(frente, camS.a) * Math.min(1, dt * 7.5); camS.y += (k.alt - camS.y) * Math.min(1, dt * 12); const [, d, h, f] = CAMS[cfg.cam], c = Math.cos(camS.a), s = Math.sin(camS.a);
    if (cfg.cam === 2) { const e = k.a + k.giro; vA.set(k.x + Math.cos(e) * .1, k.alt + k.hz + 1.25, k.y + Math.sin(e) * .1); vB.set(k.x + Math.cos(e) * 10, k.alt + 1 + (P.elv(k.s + 10) - P.elv(k.s)), k.y + Math.sin(e) * 10); }
    else { vA.set(k.x - c * d, camS.y + h, k.y - s * d); vB.set(k.x + c * f, camS.y + 1.1 + (P.elv(k.s + f) - P.elv(k.s)) * .8, k.y + s * f); }
  }
  // a câmera não entra nos prédios nem no chão
  const p = P.proj(vA.x, vA.z, k.idx), W = Math.max(P.HW[p.i], (p.d > 0 ? P.WR : P.WL)[p.i] - .5); if (Math.abs(p.d) > W) { const e = (Math.abs(p.d) - W) * Math.sign(p.d); vA.x -= p.nx * e; vA.z -= p.ny * e; } vA.y = Math.max(vA.y, P.elv(p.s) + .9);
  cam.position.copy(vA); cam.lookAt(vB); const al = (innerWidth < innerHeight ? 78 : 64) + clamp(k.v / 40, 0, 1) * 5 + (k.boost > 0 ? 6 : 0); if (mud) cam.fov = al; cam.fov += (al - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix();
  // o sol acompanha a câmera, em passos inteiros, para a sombra não tremer
  const sx = Math.round((k.x + Math.cos(k.m) * 35) / 4) * 4, sz = Math.round((k.y + Math.sin(k.m) * 35) / 4) * 4, sy = Math.round(k.alt / 2) * 2; cena.sol.target.position.set(sx, sy, sz); cena.sol.position.set(sx - 95, sy + 165, sz - 125); cena.ceu.position.copy(cam.position);
}

// ---------- painel ----------
const fmt = t => (t / 60 | 0) + ':' + (t % 60).toFixed(2).padStart(5, '0').replace('.', ','); let mp, base, hudT = 0; const txt = (id, v) => { const e = $(id); if (e._v !== v) { e._v = v; e.textContent = v; } };
function mapa() { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < P.N; i++) { a = Math.min(a, P.X[i]); c = Math.max(c, P.X[i]); b = Math.min(b, P.Y[i]); d = Math.max(d, P.Y[i]); } const s = Math.min(216 / (c - a), 236 / (d - b)); mp = (x, y) => [12 + (x - a) * s, 12 + (y - b) * s]; base = document.createElement('canvas'); base.width = 240; base.height = 260; const g = base.getContext('2d'); g.lineJoin = 'round'; for (const [w, cor] of [[13, '#16203acc'], [7, '#fff']]) { g.beginPath(); for (let i = 0; i <= P.N; i++) g.lineTo(...mp(P.X[i % P.N], P.Y[i % P.N])); g.lineWidth = w; g.strokeStyle = cor; g.stroke(); } const q = mp(...P.at(P.S0, 0)); g.fillStyle = '#d8402f'; g.fillRect(q[0] - 7, q[1] - 2, 14, 4); }
function painel() {
  if (estado === 'menu') return; const k = eu; txt('lap', `Volta ${clamp(k.volta, 1, VOLTAS)}/${VOLTAS}`); txt('tm', fmt(k.fim || corrida) + (k.melhor ? '  melhor ' + fmt(k.melhor) : '')); if ($('pos')._v !== k.place) { $('pos')._v = k.place; $('pos').innerHTML = k.place + '<small>º</small>'; } const v = Math.round(Math.abs(k.v) * 3.6); if ($('vel')._v !== v) { $('vel')._v = v; $('vel').innerHTML = v + '<small> km/h</small>'; }
  txt('rua', P.names[P.ni[k.idx]]); const it = k.roul > 0 ? ITEM[1 + (tempo * 12 | 0) % 3] : ITEM[k.item]; txt('item', it); txt('tItem', it ? it.split(' ')[0] : 'Item');
  let l = null; for (const p of D.places) { const ds = ((p.s - k.s) % P.L + P.L) % P.L; if (ds < 45 && (!l || ds < l[1])) l = [p, ds]; } $('loc').style.opacity = l ? 1 : 0; if (l) txt('loc', (l[0].sd < 0 ? '◀ ' : '') + l[0].n + (l[0].sd > 0 ? ' ▶' : ''));
  txt('msg', estado === 'conta' ? (conta <= 3 ? String(Math.ceil(conta)) : '') : errado > .7 ? 'Contramão!' : msgT > 0 ? msg : k.vac ? 'Vácuo!' : '');
  const g = $('map').getContext('2d'); g.clearRect(0, 0, 240, 260); g.drawImage(base, 0, 0); for (const o of [...karts].sort((a, b) => (a === eu) - (b === eu))) { const q = mp(o.x, o.y); g.beginPath(); g.arc(q[0], q[1], o === eu ? 9 : 6, 0, 7); g.fillStyle = D.chars[o.ci].kart; g.fill(); g.lineWidth = o === eu ? 4 : 1.5; g.strokeStyle = o === eu ? '#ffd23f' : '#16203a'; g.stroke(); }
}
function resultado() { const f = [...karts].sort((a, b) => a.place - b.place); $('rT').textContent = eu.place === 1 ? 'Vitória!' : eu.place + 'º lugar'; $('rL').replaceChildren(...f.map(k => { const li = document.createElement('li'); if (k === eu) li.className = 'me'; for (const t of [k.place + 'º', D.chars[k.ci].n, k.fim ? fmt(k.fim) : 'na pista']) { const s = document.createElement('span'); s.textContent = t; li.append(s); } return li; })); $('res').hidden = false; $('touch').classList.remove('on'); $('rGo').focus(); }
function menu() {
  const marca = () => { [...$('pil').children].forEach((b, i) => b.setAttribute('aria-pressed', i === cfg.sel)); [...$('cc').children].forEach((b, i) => b.setAttribute('aria-pressed', i === cfg.cc)); const c = D.chars[cfg.sel]; $('who').textContent = c.n + ', ' + c.d; salva(); }; menu.marca = marca;
  $('pil').replaceChildren(...D.chars.map((c, i) => { const b = document.createElement('button'); b.textContent = c.n; b.style.setProperty('--c', c.kart); b.onclick = () => { cfg.sel = i; marca(); som('bip'); }; return b; })); [...$('cc').children].forEach((b, i) => b.onclick = () => { cfg.cc = i; marca(); }); marca();
  const larga = () => { liga(); novaCorrida(false); $('c').focus(); }; $('go').onclick = $('rGo').onclick = $('pRe').onclick = larga; $('rMe').onclick = $('pMe').onclick = () => novaCorrida(true); $('bQ').onclick = () => { cfg.q ^= 1; salva(); qualidade(); tamanho(); }; $('bPause').onclick = $('pGo').onclick = pausa; $('bCam').onclick = trocaCam;
}
const pausa = () => { if (estado === 'menu' || !$('res').hidden) return; pausado = !pausado; $('pause').hidden = !pausado; $('c').focus(); }, trocaCam = () => { cfg.cam = (cfg.cam + 1) % 3; salva(); aviso('Câmera ' + CAMS[cfg.cam][0], .9); $('c').focus(); };

// ---------- controles ----------
const tec = {}, toque = {}, MAPA = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'a', KeyW: 'a', ArrowDown: 'b', KeyS: 'b', Space: 'h', KeyX: 'i', ShiftLeft: 'i', ShiftRight: 'i' }; let antes = {}, padAntes = {};
addEventListener('keydown', e => { if (estado === 'load') return; const k = MAPA[e.code]; if (k && estado !== 'menu' && $('res').hidden && !pausado) { tec[k] = 1; e.preventDefault(); } if (e.repeat) return; if (e.code === 'KeyP' || e.code === 'Escape') pausa(); if (e.code === 'KeyC' && estado !== 'menu') trocaCam(); if (e.code === 'KeyR') novaCorrida(true); if (estado === 'menu') { if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') { cfg.sel = (cfg.sel + (e.code === 'ArrowLeft' ? 7 : 1)) % 8; menu.marca(); } if (e.code === 'Enter' && e.target.tagName !== 'BUTTON') $('go').click(); } });
addEventListener('keyup', e => { const k = MAPA[e.code]; if (k) tec[k] = 0; }); addEventListener('blur', () => { for (const k in tec) tec[k] = 0; }); document.addEventListener('visibilitychange', () => { if (document.hidden && !pausado && (estado === 'corrida' || estado === 'conta')) pausa(); });
addEventListener('touchstart', () => document.body.classList.add('touch'), { passive: true }); if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
for (const b of document.querySelectorAll('#touch button')) { const s = v => e => { e.preventDefault(); toque[b.dataset.k] = v; b.classList.toggle('on', !!v); }; b.addEventListener('pointerdown', s(1)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, s(0)); b.addEventListener('contextmenu', e => e.preventDefault()); }
function pad() { const g = [...(navigator.getGamepads?.() || [])].find(p => p && p.connected); if (!g) return {}; const b = i => g.buttons[i]?.pressed, x = Math.abs(g.axes[0]) > .15 ? g.axes[0] : 0; return { eixo: x, l: b(14), r: b(15), a: b(0) || b(7), b: b(2) || b(6), h: b(5) || b(4), i: b(1) || b(3), ini: b(9), cam: b(8) }; }
let gp = {};
function entrada() { const o = k => !!(tec[k] || toque[k] || gp[k]), h = o('h'), i = o('i'), r = { acc: o('a'), brk: o('b'), st: gp.eixo || (o('r') ? 1 : 0) - (o('l') ? 1 : 0), seg: h, pulo: h && !antes.h, item: i && !antes.i }; antes = { h, i }; return r; }

// ---------- som ----------
let ac, mot;
function liga() { if (ac) { ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 600; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g).connect(ac.destination); o.start(); o2.start(); mot = { o, o2, f, g }; } catch { ac = null; } }
const SONS = { bip: [[520, 520, .13, 'square']], vai: [[1040, 1040, .4, 'square']], turbo: [[220, 900, .4, 'sawtooth']], pulo: [[300, 560, .12, 'square']], bate: [[130, 50, .16, 'square']], roda: [[700, 120, .7, 'triangle']], caixa: [[880, 1320, .12, 'square']], item: [[660, 990, .16, 'square']], tiro: [[900, 300, .18, 'square']] };
function som(n) { if (!ac || estado === 'menu') return; for (const [a, b, d, t] of SONS[n]) { const o = ac.createOscillator(), g = ac.createGain(), q = ac.currentTime; o.type = t; o.frequency.setValueAtTime(a, q); o.frequency.exponentialRampToValueAtTime(b, q + d); g.gain.setValueAtTime(.07, q); g.gain.exponentialRampToValueAtTime(.001, q + d); o.connect(g).connect(ac.destination); o.start(q); o.stop(q + d); } }
function motor() { if (!mot) return; const r = clamp(Math.abs(eu.v) / CC[cfg.cc], 0, 1.3), q = ac.currentTime, f = 52 + r * 125 + (estado === 'conta' && eu.gas ? 45 : 0); mot.o.frequency.setTargetAtTime(f, q, .05); mot.o2.frequency.setTargetAtTime(f * .5, q, .05); mot.f.frequency.setTargetAtTime(380 + r * 900, q, .05); mot.g.gain.setTargetAtTime(estado === 'menu' || pausado ? 0 : .035, q, .08); }

// ---------- laço ----------
let ultimo = 0, sobra = 0, lento = 0, nq = 0, somaQ = 0;
function quadro(t) {
  requestAnimationFrame(quadro); const dt = Math.min(.1, (t - ultimo) / 1000); ultimo = t; gp = pad();
  if (gp.ini && !padAntes.ini) estado === 'menu' || !$('res').hidden ? $('go').click() : pausa(); if (gp.cam && !padAntes.cam && estado !== 'menu') trocaCam(); padAntes = gp;
  if (!pausado) { sobra += dt; while (sobra >= DT) { passo(DT); sobra -= DT; } posicoes(dt); camera(dt); cena.anima(tempo); cena.luz.forEach((m, i) => m.color.set(estado === 'corrida' && corrida < 4 ? '#3dff5a' : estado === 'conta' && 4 - Math.ceil(conta) > i ? '#ff3020' : '#33100c')); hudT += dt; if (hudT > .05) { hudT = 0; painel(); } }
  motor(); ren.render(cena.cena, cam);
  // se o aparelho não dá conta, baixa a resolução aos poucos
  somaQ += dt; if (++nq === 90) { const m = somaQ / 90; nq = somaQ = 0; if (m > 1 / 42 && escala > .55 && !window.__semEscala) { if (++lento > 1) { escala *= .82; tamanho(); lento = 0; } } else lento = 0; }
}
window.__k3 = { get s() { return { estado, corrida, karts, eu, P, ren, cam, cfg, cena }; }, passo, novaCorrida, posicoes, camera, painel, set cam(v) { cfg.cam = v; }, pausa(v) { pausado = v; } };
carrega().catch(e => { console.error(e); $('lt').textContent = 'Não consegui montar o jogo neste aparelho: ' + e.message; });
