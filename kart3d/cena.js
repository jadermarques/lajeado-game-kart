// Cena 3D do circuito do centro: relevo, rua, calçadas, prédios, árvores, torcida e placas.
// Coordenadas dos dados: x = leste, y = sul (metros). No Three.js: X = x, Z = y, Y = altura.
import * as T from './three.module.min.js';

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const adiff = (a, b) => { let d = (a - b) % 6.283185307; if (d > Math.PI) d -= 6.283185307; if (d < -Math.PI) d += 6.283185307; return d; };
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- pista ----------
export function criaPista(d) {
  const N = d.N, DS = d.DS, L = N * DS, X = d.x, Y = d.y, NX = new Float32Array(N), NY = new Float32Array(N), SLP = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = X[b] - X[a], dy = Y[b] - Y[a], l = Math.hypot(dx, dy); NX[i] = dx / l; NY[i] = dy / l; SLP[i] = (d.elv[b] - d.elv[i]) / DS; }
  const P = { N, DS, L, S0: d.S0, X, Y, NX, NY, SLP, HW: d.hw, WL: d.wl, WR: d.wr, TL: d.tl, TR: d.tr, K: d.k, ELV: d.elv, RL: d.rl, KR: d.kr, names: d.names, ni: d.ni, BOXS: d.BOXS };
  P.idx = s => Math.floor((((s % L) + L) % L) / DS) % N;
  P.elv = s => { const q = (((s % L) + L) % L) / DS, i = Math.floor(q) % N, f = q - Math.floor(q); return d.elv[i] * (1 - f) + d.elv[(i + 1) % N] * f; };
  // ponto a s metros da linha zero e d metros à direita do eixo; [x, y, direção]
  P.at = (s, o) => {
    s = ((s % L) + L) % L; const i = Math.floor(s / DS) % N, j = (i + 1) % N, f = s / DS - Math.floor(s / DS);
    let tx = NX[i] + (NX[j] - NX[i]) * f, ty = NY[i] + (NY[j] - NY[i]) * f; const l = Math.hypot(tx, ty); tx /= l; ty /= l;
    return [X[i] + (X[j] - X[i]) * f - ty * o, Y[i] + (Y[j] - Y[i]) * f + tx * o, Math.atan2(ty, tx)];
  };
  // projeção de um ponto na pista. hint < 0 procura na volta toda
  P.proj = (x, y, hint) => {
    let bi = 0, bd = 1e9, bt = 0; const from = hint < 0 ? 0 : hint - 14, to = hint < 0 ? N : hint + 14;
    for (let k = from; k < to; k++) {
      const i = (k + N) % N, j = (i + 1) % N, dx = X[j] - X[i], dy = Y[j] - Y[i], l = dx * dx + dy * dy, t = clamp(((x - X[i]) * dx + (y - Y[i]) * dy) / l, 0, 1),
        ex = x - X[i] - t * dx, ey = y - Y[i] - t * dy, q = ex * ex + ey * ey; if (q < bd) { bd = q; bi = i; bt = t; }
    }
    const j = (bi + 1) % N, dx = X[j] - X[bi], dy = Y[j] - Y[bi], l = Math.hypot(dx, dy);
    return { i: bi, s: (bi + bt) * DS, d: ((x - X[bi] - bt * dx) * -dy + (y - Y[bi] - bt * dy) * dx) / l, nx: -dy / l, ny: dx / l };
  };
  return P;
}

// ---------- montador de malhas ----------
class Malha {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; this.k = 0; }
  // quatro cantos em volta; a normal sai do produto vetorial
  quad(a, b, c, d, col, uv, n) {
    if (!n) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2]; n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l); }
    for (const q of [a, b, c, d]) { this.p.push(q[0], q[1], q[2]); this.n.push(n[0], n[1], n[2]); this.c.push(col.r, col.g, col.b); }
    if (uv) this.u.push(...uv); else this.u.push(0, 0, 0, 0, 0, 0, 0, 0);
    const k = this.k; this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); this.k += 4;
  }
  // caixa com centro, meias medidas, giro em Y
  box(x, y, z, hx, hy, hz, rot, col) {
    const c = Math.cos(rot), s = Math.sin(rot), P = (a, b, d) => [x + a * hx * c + d * hz * s, y + b * hy, z - a * hx * s + d * hz * c];
    const f = [[[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]];
    for (const q of f) this.quad(P(...q[0]), P(...q[1]), P(...q[2]), P(...q[3]), col);
  }
  geo() {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); return g;
  }
}
const CC = new Map(), C = h => { let c = CC.get(h); if (!c) CC.set(h, c = new T.Color(h)); return c; };
const cinza = (c, f) => new T.Color(c.r * f, c.g * f, c.b * f);

function telaRuido(w, base, tons, n, tam, extra) {
  const c = document.createElement('canvas'); c.width = c.height = w; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, w);
  for (let i = 0; i < n; i++) { g.fillStyle = tons[i % tons.length]; g.fillRect(rnd() * w | 0, rnd() * w | 0, 1 + rnd() * tam, 1 + rnd() * tam); }
  if (extra) extra(g, w);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- cena ----------
export function montaCena(D, tex, P) {
  const cena = new T.Scene(), { N, DS, L, ELV } = P, W = (i, sd) => sd > 0 ? P.WR[i] : P.WL[i], TP = (i, sd) => (sd > 0 ? P.TR : P.TL)[i];
  const vivo = { t: { value: 0 } }; // relógio usado pelos shaders
  const lam = o => new T.MeshLambertMaterial(o);

  // céu, luz e neblina
  const HORIZ = new T.Color('#cfe6f5'); cena.fog = new T.Fog(HORIZ, 130, 760);
  const ceu = new T.Mesh(new T.SphereGeometry(1800, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color('#2f86d6') }, b: { value: HORIZ } },
    vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.02,.55,h)),1.);\n#include <colorspace_fragment>\n}' }));
  ceu.renderOrder = -2; ceu.frustumCulled = false; cena.add(ceu);
  cena.add(new T.HemisphereLight('#dcecff', '#8d8878', 1.75));
  const sol = new T.DirectionalLight('#fff1d6', 2.5); sol.position.set(-60, 95, -80); cena.add(sol, sol.target);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 1, far: 420 }); sol.shadow.bias = -.0006; sol.shadow.normalBias = .06;
  { // morros no horizonte e nuvens facetadas
    const m = new Malha(), a = C('#6f9a72'), b = C('#87aebd');
    for (const [R, h0, h1, col] of [[1250, 40, 120, b], [950, 14, 62, a]]) { const n = 90, H = []; for (let i = 0; i < n; i++) H.push(h0 + (h1 - h0) * (.5 + .28 * Math.sin(i * .31 + R) + .22 * Math.sin(i * .83 + R * 2)));
      for (let i = 0; i < n; i++) { const p = (q, y) => { const t = q / n * 6.2832; return [Math.cos(t) * R - 120, y, Math.sin(t) * R]; }; m.quad(p(i + 1, -60), p(i, -60), p(i, H[i]), p(i + 1, H[(i + 1) % n]), col); } }
    const h = new T.Mesh(m.geo(), new T.MeshBasicMaterial({ vertexColors: true, fog: false, side: T.DoubleSide })); h.frustumCulled = false; cena.add(h);
    const g = new T.IcosahedronGeometry(1, 1), nu = new T.InstancedMesh(g, new T.MeshLambertMaterial({ color: '#ffffff', flatShading: true, fog: false, emissive: '#9fb4c6', emissiveIntensity: .55 }), 78), M = new T.Matrix4(), q = new T.Quaternion();
    for (let i = 0, k = 0; i < 13; i++) { const t = i / 13 * 6.28 + rnd(), R = 520 + rnd() * 420, y = 190 + rnd() * 130; for (let j = 0; j < 6; j++, k++) { const s = 16 + rnd() * 24; M.compose(new T.Vector3(Math.cos(t) * R + (j - 2.5) * 24 * -Math.sin(t) - 120, y + rnd() * 9, Math.sin(t) * R + (j - 2.5) * 24 * Math.cos(t)), q, new T.Vector3(s, s * .42, s)); nu.setMatrixAt(k, M); } }
    nu.frustumCulled = false; cena.add(nu);
  }

  // relevo do terreno
  const G = D.ter, hTer = (x, y) => { const u = clamp((x - G.x0) / G.st, 0, G.nx - 1.001), v = clamp((y - G.y0) / G.st, 0, G.ny - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, h = G.h; return (h[j * G.nx + i] * (1 - a) + h[j * G.nx + i + 1] * a) * (1 - b) + (h[(j + 1) * G.nx + i] * (1 - a) + h[(j + 1) * G.nx + i + 1] * a) * b; };
  {
    const g = new T.BufferGeometry(), p = [], u = [], ix = [], gr = D.gr;
    // embaixo da rua o terreno desce um pouco para não furar o asfalto
    const baixa = new Float32Array(G.nx * G.ny);
    for (let i = 0; i < N; i++) { const R = Math.max(P.WL[i], P.WR[i]) + 4, ci = (P.X[i] - G.x0) / G.st, cj = (P.Y[i] - G.y0) / G.st, r = Math.ceil(R / G.st); for (let j = Math.floor(cj) - r; j <= cj + r + 1; j++) for (let k = Math.floor(ci) - r; k <= ci + r + 1; k++) if (k >= 0 && j >= 0 && k < G.nx && j < G.ny && Math.hypot(k - ci, j - cj) * G.st < R) baixa[j * G.nx + k] = .3; }
    for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const x = G.x0 + i * G.st, y = G.y0 + j * G.st, k = j * G.nx + i; p.push(x, G.h[k] - baixa[k] - .02, y); u.push((x - gr.x0) / gr.w, 1 - (y - gr.y0) / gr.h); if (i < G.nx - 1 && j < G.ny - 1) ix.push(k, k + G.nx, k + 1, k + 1, k + G.nx, k + G.nx + 1); }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals();
    const m = new T.Mesh(g, lam({ map: tex.chao })); m.receiveShadow = true; cena.add(m);
    const fora = new T.Mesh(new T.RingGeometry(380, 1500, 40).rotateX(-Math.PI / 2), lam({ color: '#5f8f45' })); fora.position.set(-120, -13, 0); cena.add(fora);
  }

  // rua, calçada e meio-fio, amostra por amostra
  const asf = telaRuido(256, '#5d5f65', ['#55575d', '#66686e', '#595b60', '#6c6e73'], 2600, 2.4), par = telaRuido(256, '#5b5750', ['#5b5750'], 1, 1, (g, w) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = ['#7a756c', '#6e6961', '#868076', '#736d63'][(rnd() * 4) | 0]; g.fillRect(x * 16 + (y & 1) * 8 - 6, y * 16 + 1, 14, 14); } });
  const cal = telaRuido(256, '#d3cab6', ['#c9bfa9', '#dbd3c1', '#cfc5b1'], 900, 3, (g, w) => { g.strokeStyle = '#b3a990'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, w); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } });
  const mR = new Malha(), mP = new Malha(), mC = new Malha(), mF = new Malha(), mM = new Malha(), mZ = new Malha(), BR = C('#ffffff'), CUP = .14;
  const pt = (s, d, h) => { const q = P.at(s, d); return [q[0], P.elv(s) + h, q[1]]; };
  const faixa = (m, i, d0, d1, e0, e1, h0, h1, col, esc) => { // tira entre os deslocamentos d0..d1 (na amostra i) e e0..e1 (na seguinte)
    const s = i * DS, a = pt(s, d0, h0), b = pt(s, d1, h1), c = pt(s + DS, e1, h1), d = pt(s + DS, e0, h0); m.quad(a, b, c, d, col, esc && [d0 / esc, s / esc, d1 / esc, s / esc, e1 / esc, (s + DS) / esc, e0 / esc, (s + DS) / esc], h0 === h1 ? [0, 1, 0] : 0); };
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, s = i * DS, ped = s >= 530 && s < 772; faixa(ped ? mP : mR, i, -P.HW[i], P.HW[i], -P.HW[j], P.HW[j], 0, 0, BR, ped ? 3 : 6);
    for (const sd of [-1, 1]) {
      const a0 = sd * P.HW[i], a1 = sd * (W(i, sd) + .3), b0 = sd * P.HW[j], b1 = sd * (W(j, sd) + .3), aberta = TP(i, sd) === 2 || TP(j, sd) === 2;
      const F = (m, p, q, r, t, h0, h1, c, e) => sd > 0 ? faixa(m, i, p, q, r, t, h0, h1, c, e) : faixa(m, i, q, p, t, r, h1, h0, c, e);
      if (aberta) { F(mR, a0, a1, b0, b1, 0, 0, BR, 6); F(mR, a1, a1 + sd * 7, b1, b1 + sd * 7, 0, -.4, BR, 6); }
      else { F(mC, a0 + sd * .18, a1, b0 + sd * .18, b1, CUP, CUP, BR, 4); F(mF, a0, a0 + sd * .02, b0, b0 + sd * .02, 0, CUP, C('#b9b5a8')); F(mF, a0 + sd * .02, a0 + sd * .18, b0 + sd * .02, b0 + sd * .18, CUP, CUP, C('#dedacd')); F(mF, a1, a1 + sd * .02, b1, b1 + sd * .02, CUP, -1.2, C('#9c9484')); }
      if (Math.abs(P.K[i]) >= 1 / 45) { const c = i & 1 ? C('#dd3527') : C('#f4f4f0'), z = CUP + .03; F(mZ, a0 - sd * .3, a0, b0 - sd * .3, b0, .02, z, c); F(mZ, a0, a0 + sd * 1.05, b0, b0 + sd * 1.05, z, z, c); }
    }
  }
  // tampas da calçada nas bocas de rua
  for (const sd of [-1, 1]) for (let i = 0; i < N; i++) { const a = TP(i, sd) === 2, j = (i + 1) % N, b = TP(j, sd) === 2; if (a === b) continue; const k = a ? j : i, s = (a ? i + 1 : i) * DS, d0 = sd * P.HW[k], d1 = sd * (W(k, sd) + .3), p = pt(s, d0, 0), q = pt(s, d1, 0), u = CUP; const c = C('#b9b5a8'), A = [p, q, [q[0], q[1] + u, q[2]], [p[0], p[1] + u, p[2]]]; mF.quad(...A, c); mF.quad(A[1], A[0], A[3], A[2], c); }
  // pintura: faixas, linhas de borda, travessias, largada e vagas do grid
  const tinta = (s0, s1, dA, dB, col) => { for (let s = s0; s < s1 - .01; s += DS) { const e = Math.min(s + DS, s1), i = P.idx(s), h = .015, f = d => typeof d === 'function' ? d : () => d, A = f(dA), B = f(dB); mM.quad(pt(s, A(i), h), pt(s, B(i), h), pt(e, B(P.idx(e)), h), pt(e, A(P.idx(e)), h), col, 0, [0, 1, 0]); } };
  const bra = C('#eceae0'), ama = C('#f0be2c');
  for (let s = 0; s < L; s += DS) { const i = P.idx(s), h = P.HW[i]; tinta(s, s + DS, i => -P.HW[i] + .36, i => -P.HW[i] + .52, bra); tinta(s, s + DS, i => P.HW[i] - .52, i => P.HW[i] - .36, bra); }
  for (let s = 0; s < L - 3; s += 8) { const i = P.idx(s); if (P.HW[i] > 5.6) for (const f of [-1 / 3, 1 / 3]) tinta(s, s + 3, i => P.HW[i] * f - .09, i => P.HW[i] * f + .09, bra); else tinta(s, s + 3, -.09, .09, ama); }
  { let ult = -99; for (let i = 1; i < N; i++) { const s = i * DS; if (![-1, 1].some(sd => TP(i, sd) === 2 && TP(i - 1, sd) !== 2) || s - ult < 14 || Math.abs(s - P.S0) < 14 || Math.abs(P.K[i]) > 1 / 45) continue; ult = s; const h = P.HW[i]; for (let d = -h + .8; d < h - .9; d += 1) tinta(s - 4.6, s - 1.6, d, d + .5, bra); } }
  { const h = P.HW[P.idx(P.S0)], n = Math.round(2 * h), w = 2 * h / n; for (let r = 0; r < 3; r++) for (let k = 0; k < n; k++) tinta(P.S0 + r, P.S0 + r + 1, -h + k * w, -h + k * w + w, (r + k) & 1 ? C('#151515') : C('#ffffff')); }
  P.grid = g => (g & 1 ? 1 : -1) * Math.min(2.6, P.HW[P.idx(P.S0 - 6 - g * 7)] - 1.6);
  for (let g = 0; g < 8; g++) { const s = P.S0 - 4.6 - g * 7, d = P.grid(g); tinta(s, s + .25, d - 1.2, d + 1.2, BR); tinta(s - 1.6, s, d - 1.2, d - 1, BR); tinta(s - 1.6, s, d + 1, d + 1.2, BR); }
  const po = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
  const mesh = (m, mat, cs, rs) => { const q = new T.Mesh(m.geo ? m.geo() : m, mat); q.castShadow = !!cs; q.receiveShadow = rs !== 0; cena.add(q); return q; };
  mesh(mR, lam({ map: asf, side: T.DoubleSide })); mesh(mP, lam({ map: par, side: T.DoubleSide })); mesh(mC, lam({ map: cal, side: T.DoubleSide })); mesh(mF, lam({ vertexColors: true, side: T.DoubleSide })); mesh(mZ, lam({ vertexColors: true, side: T.DoubleSide, ...po })); mesh(mM, lam({ vertexColors: true, side: T.DoubleSide, ...po }));
  { // LAJEADO escrito no asfalto
    const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#ffd23f'; g.font = 'bold 118px sans-serif'; g.textAlign = 'center'; g.fillText('LAJEADO', 256, 122, 500); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    const m = new Malha(), s = P.S0 + 14, a = 4.2; m.quad(pt(s, -a, .02), pt(s, a, .02), pt(s + 5, a, .02), pt(s + 5, -a, .02), BR, [0, 0, 1, 0, 1, 1, 0, 1], [0, 1, 0]); mesh(m, lam({ map: t, transparent: true, opacity: .85, side: T.DoubleSide, ...po }));
  }

  // ---------- prédios ----------
  const PG = 2048, fac = tex.fac.map(() => new Malha()), vid = tex.fac.map(() => new Malha()), liso = new Malha(), tel = new Malha();
  const telhas = ['#9a9a98', '#b0a99c', '#8b8d92', '#a7583f', '#c0b7a6', '#77797f'].map(C);
  const bases = new Map(), base = h => { let c = bases.get(h); if (!c) bases.set(h, c = cinza(C(h).clone().lerp(C('#a39c8d'), .45), .72)); return c; };
  for (const q of D.quad) {
    const [b, x1, y1, x2, y2, zb, zt, nx, ny, pg, r, aw, tr, sl] = q, B = D.bld[b], e = B ? B.e : P.elv(P.S0), n = [nx, 0, ny], y0 = e + zb;
    let ta = zt, tb = zt; if (sl > 0) tb = zt - sl; if (sl < 0) ta = zt + sl;
    const v = [[x1, y0, y1], [x2, y0, y2], [x2, e + tb, y2], [x1, e + ta, y1]], fr = Math.abs(nx) < 1e-6 && Math.abs(ny) < 1e-6 ? [-P.NX[P.idx(P.S0)], 0, -P.NY[P.idx(P.S0)]] : n;
    if (pg < 0) liso.quad(...v, C(r), 0, fr);
    else { const [px, py, pw, ph] = r, u0 = px / PG, u1 = (px + pw) / PG, v0 = 1 - (py + ph) / PG, v1 = 1 - py / PG, h = zt - zb; (tr ? vid : fac)[pg].quad(...v, BR, [u0, v0, u1, v0, u1, v0 + (v1 - v0) * (tb - zb) / h, u0, v0 + (v1 - v0) * (ta - zb) / h], fr); }
    if (zb === 0 && B) liso.quad([x1, y0 - 6, y1], [x2, y0 - 6, y2], [x2, y0, y2], [x1, y0, y1], base(B.c), 0, n);
    if (aw && zt > 4) { const c = C(aw), o = .95, h = 2.86, p = (x, y, k, z) => [x + nx * o * k, e + z, y + ny * o * k]; tel.quad(p(x1, y1, 0, h + .16), p(x1, y1, 1, h), p(x2, y2, 1, h), p(x2, y2, 0, h + .16), c); tel.quad(p(x1, y1, 1, h - .2), p(x2, y2, 1, h - .2), p(x2, y2, 1, h), p(x1, y1, 1, h), c, 0, n); }
  }
  const laje = (pol, ys, col, m) => { let v = []; for (let i = 0; i < pol.length; i += 2) v.push(new T.Vector2(pol[i], pol[i + 1])); if (v.length > 3 && v[0].distanceTo(v[v.length - 1]) < .05) v.pop(); let tri; try { tri = T.ShapeUtils.triangulateShape(v, []); } catch { return; } for (const t of tri) { const [a, b, c] = t.map(k => [v[k].x, typeof ys === 'number' ? ys : ys[k], v[k].y]); m.quad(a, b, c, c, col, 0, [0, 1, 0]); } };
  D.bld.forEach((b, i) => {
    if (!b.q || (b.tr && !b.sl)) return; const col = telhas[(i * 7) % 6];
    if (b.sl) { laje(b.q, [b.t, b.t - b.sl, b.t - b.sl, b.t].map(v => b.e + v), C('#7fb0d8'), tel); return; }
    if (b.s === 13) { laje(b.q, b.e + b.t, C('#f2f2f2'), tel); laje(b.q, b.e + 4.5, C('#e4e4e0'), tel); return; }
    laje(b.q, b.e + b.t - .45, col, tel);
    if (b.t > 9) { let x = 0, y = 0; const n = b.q.length / 2; for (let k = 0; k < n; k++) { x += b.q[2 * k] / n; y += b.q[2 * k + 1] / n; } const a = Math.atan2(b.q[3] - b.q[1], b.q[2] - b.q[0]); tel.box(x, b.e + b.t + 1, y, 1.9, 1.6, 1.5, -a, C('#c9c5ba')); if (b.t > 20) tel.box(x + 2.6 * Math.cos(a), b.e + b.t + .5, y + 2.6 * Math.sin(a), .8, 1.1, .8, -a, C('#5d86b0')); }
  });
  for (const m of [tex.fac.map((t, k) => mesh(fac[k], lam({ map: t, side: T.DoubleSide, vertexColors: true }), 1)), tex.fac.map((t, k) => vid[k].k && mesh(vid[k], lam({ map: t, side: T.DoubleSide, alphaTest: .5 }), 1))]) void m;
  // casas mais longe da pista, sem fachada própria
  const casas = ['#e8dcc4', '#d9c3a5', '#cfd8dc', '#f0e6d2', '#d8b8a0', '#c8d4c0'].map(C), telhado = ['#a7583f', '#b86a48', '#8e8e8e', '#96492f'].map(C);
  D.low.forEach((q, i) => { let A = 0; const n = q.length / 2 - 1; for (let k = 0; k < n; k++) A += q[2 * k] * q[2 * k + 3] - q[2 * k + 2] * q[2 * k + 1]; const h = 3.4 + (i * 37 % 10) * .42, e = hTer(q[0], q[1]), c = casas[i % 6]; for (let k = 0; k < n; k++) { const x1 = q[2 * k], y1 = q[2 * k + 1], x2 = q[2 * k + 2], y2 = q[2 * k + 3], l = Math.hypot(x2 - x1, y2 - y1); if (l < .3) continue; const g = A < 0 ? -1 : 1, nn = [(y2 - y1) / l * g, 0, -(x2 - x1) / l * g]; liso.quad([x1, e - 4, y1], [x2, e - 4, y2], [x2, e + h, y2], [x1, e + h, y1], c, 0, nn); if (l > 4) { const m = l / 2, ux = (x2 - x1) / l, uy = (y2 - y1) / l, f = (t, z) => [x1 + ux * t + nn[0] * .04, e + z, y1 + uy * t + nn[2] * .04]; for (let t = 1.6; t < l - 1.4; t += 3) liso.quad(f(t - .6, 1), f(t + .6, 1), f(t + .6, 2.2), f(t - .6, 2.2), C('#4d6a86'), 0, nn); } } laje(q, e + h, telhado[i % 4], tel); });
  for (const [x1, y1, x2, y2] of D.muro) { const a = P.proj(x1, y1, -1), b = P.proj(x2, y2, -1), h = 1.4, l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = (y2 - y1) / l * .1, ny = -(x2 - x1) / l * .1, e1 = P.elv(a.s), e2 = P.elv(b.s), c = C('#d8d0bd'), v = (x, y, e, s, z) => [x + nx * s, e + z, y + ny * s]; for (const s of [-1, 1]) liso.quad(v(x1, y1, e1, s, -.6), v(x2, y2, e2, s, -.6), v(x2, y2, e2, s, h), v(x1, y1, e1, s, h), c, 0, [nx * s * 10, 0, ny * s * 10]); liso.quad(v(x1, y1, e1, -1, h), v(x2, y2, e2, -1, h), v(x2, y2, e2, 1, h), v(x1, y1, e1, 1, h), C('#efe8d8'), 0, [0, 1, 0]); }
  mesh(liso, lam({ vertexColors: true, side: T.DoubleSide }), 1); mesh(tel, lam({ vertexColors: true, side: T.DoubleSide }), 1);

  // ---------- objetos ----------
  const obj = new Malha(), M4 = new T.Matrix4(), QT = new T.Quaternion(), V = (x, y, z) => new T.Vector3(x, y, z), UP = V(0, 1, 0);
  const placas = []; const placa = (img, x, y, z, w, h, rot, gira) => { // painel com desenho na frente e atrás
    const g = new T.Group(), t = tex.S[img], cx = new T.Mesh(new T.BoxGeometry(w + .3, h + .3, .3), lam({ color: '#23262b' })), f = new T.PlaneGeometry(w, h), mat = new T.MeshBasicMaterial({ map: t }); cx.castShadow = true; const a = new T.Mesh(f, mat), b = new T.Mesh(f, mat); a.position.z = .17; b.position.z = -.17; b.rotation.y = Math.PI; g.add(cx, a, b); g.position.set(x, y, z); g.rotation.y = rot; cena.add(g); if (gira) placas.push([mat, gira]); return g; };
  const fans = [], arv = [];
  for (const [im, x, y, z, w] of D.spr) {
    if (im.startsWith('fan')) { fans.push([+im.slice(3), x, y]); continue; } if (im === 'fren') { fans.push([-1, x, y]); continue; } if (im === 'tree') { arv.push([x, hTer(x, y), y, w / 3.8]); continue; }
    const pr = P.proj(x, y, -1), e = P.elv(pr.s), dir = Math.atan2(P.NY[pr.i], P.NX[pr.i]), pv = P.at(pr.s - 55, 0), olha = Math.atan2(pv[0] - x, pv[1] - y);
    if (im === 'cav') { const c = Math.cos(dir), s = Math.sin(dir); for (let k = 0; k < 6; k++) obj.box(x + c * (k - 2.5) * .43, e + .95, y + s * (k - 2.5) * .43, .215, .16, .05, -dir, k & 1 ? BR : C('#d8301f')); for (const k of [-1, 1]) obj.box(x + c * k, e + .45, y + s * k, .05, .5, .22, -dir, C('#3a3a3a')); }
    else if (im === 'tl') { obj.box(x, e + 2, y, .07, 2, .07, 0, C('#5a5f5a')); obj.box(x, e + 4.4, y, .2, .55, .18, olha, C('#1c1e20')); ['#d8281e', '#4a3a10', '#123a18'].forEach((c, k) => obj.box(x + Math.sin(olha) * .19, e + 4.75 - k * .34, y + Math.cos(olha) * .19, .11, .11, .03, olha, C(c))); }
    else if (im.startsWith('jcar')) { const a = -dir + .5, c = C(['#c9ccd2', '#b8322a', '#2c5fa8'][+im.slice(4)]); obj.box(x, e + .62, y, 2.05, .32, .85, a, c); obj.box(x, e + 1.15, y, 1.1, .3, .74, a, C('#26313c')); obj.box(x, e + 1.47, y, 1, .05, .7, a, c); for (const [p, q] of [[-1.3, -.8], [1.3, -.8], [-1.3, .8], [1.3, .8]]) obj.box(x + p * Math.cos(a) + q * Math.sin(a), e + .32, y - p * Math.sin(a) + q * Math.cos(a), .32, .32, .12, a, C('#17181a')); }
    else if (im === 'church2') { const a = olha, br = C('#f3efe4'), F = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), y - u * Math.sin(a) + v * Math.cos(a)]; let p = F(0, -8); obj.box(p[0], e + 4, p[1], 4.5, 4, 9, a, br); p = F(0, 0); obj.box(p[0], e + 8, p[1], 1.6, 8, 1.6, a, br); p = F(0, 1.65); obj.box(p[0], e + 1.6, p[1], .6, 1.6, .05, a, C('#7a4a22')); obj.box(p[0], e + 12.5, p[1], .4, 1.3, .05, a, C('#3b4048')); const co = new T.Mesh(new T.ConeGeometry(2.1, 7, 4, 1).rotateY(Math.PI / 4), lam({ color: '#b8281f', flatShading: true })); co.position.set(x, e + 19.5, y); co.rotation.y = a; co.castShadow = true; cena.add(co); }
    else if (im === 'led0') { placa('led0', x, e + 10, y, w, w * .56, olha, ['led0', 'led2', 'led4', 'led6', 'led8']); obj.box(x, e + 3.8, y, .35, 3.8, .35, 0, C('#3a3f46')); }
    else if (im === 'duo0') { placa('duo0', x, e + 10, y, w, w * 146 / 128, olha, ['duo0', 'duo2', 'duo4', 'duo6']); obj.box(x, e + 2.8, y, .4, 2.8, .4, 0, C('#3a3f46')); }
    else if (im === 'ceatsign') placa(im, x, e + z + 1.9, y, w, w / 3, olha);
    else if (im === 'b130') placa(im, x, e + z + 4.4, y, w, w * 5.2, olha);
    else if (im === 'umtotem') placa(im, x, e + 4.2, y, w, w * 5, olha);
    else if (im === 'antena') { const h = w * 3.9, col = [C('#d8281e'), C('#f4f4f4')], b0 = e + z; const Q = (k, t) => { const r = w * .36 * (1 - t * .93), a = k * Math.PI / 2 + .78; return V(x + Math.cos(a) * r, b0 + h * t, y + Math.sin(a) * r); }; const vara = (a, b, c) => { const m = a.clone().add(b).multiplyScalar(.5), d = b.clone().sub(a), l = d.length(), s = Math.abs(d.y) > l * .8 ? .09 : .06; const q = new T.Quaternion().setFromUnitVectors(UP, d.normalize()); const P8 = (u, v, t) => { const p = V(u * s, t * l / 2, v * s).applyQuaternion(q).add(m); return [p.x, p.y, p.z]; }; for (const [u, v, u2, v2] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) obj.quad(P8(u, v, -1), P8(u2, v2, -1), P8(u2, v2, 1), P8(u, v, 1), c); }; for (let n = 0; n < 11; n++) for (let k = 0; k < 4; k++) { const c = col[n & 1]; vara(Q(k, n / 11), Q(k, (n + 1) / 11), c); vara(Q(k, n / 11), Q(k + 1, (n + 1) / 11), c); vara(Q(k, n / 11), Q(k + 1, n / 11), c); } }
    else if (im === 'piram') { const g = new T.Mesh(new T.ConeGeometry(w * .62, w * .7, 4, 1), lam({ color: '#5fb8dc', flatShading: true, emissive: '#1d5a7a', emissiveIntensity: .4 })), a = new T.LineSegments(new T.WireframeGeometry(new T.ConeGeometry(w * .625, w * .705, 4, 6)), new T.LineBasicMaterial({ color: '#f4fbff' })); g.add(a); g.position.set(x, e + z + w * .35 - 1.2, y); g.rotation.y = .4; g.castShadow = true; cena.add(g); }
    else if (im === 'pillar') { obj.box(x, e + 2.4, y, .22, 2.4, .22, 0, BR); obj.box(x, e + .4, y, .25, .45, .25, 0, C('#d42a2a')); }
    else if (im === 'pump') { obj.box(x, e + .75, y, .42, .75, .28, 0, C('#e8e8e4')); obj.box(x, e + 1.65, y, .44, .18, .3, 0, C('#d42a2a')); obj.box(x, e + 1.1, y, .3, .2, .3, 0, C('#2a2f36')); }
  }
  // postes de luz na calçada
  for (let s = 12; s < L; s += 34) { const sd = (s / 34 | 0) & 1 ? 1 : -1, i = P.idx(s); if (TP(i, sd) === 2 || Math.abs(s - P.S0) < 12 || W(i, sd) - P.HW[i] < 1) continue; const d = sd * (W(i, sd) - .25), q = P.at(s, d), e = P.elv(s), k = P.at(s, d - sd * 1.1), k2 = P.at(s, d - sd * 2.2), a = -q[2]; obj.box(q[0], e + 3.6, q[1], .08, 3.6, .08, a, C('#4a4f55')); obj.box(k[0], e + 7.15, k[1], .05, .05, 1.15, a, C('#4a4f55')); obj.box(k2[0], e + 7.05, k2[1], .16, .07, .4, a, C('#f4eecb')); }
  // pórtico da largada com semáforo
  const luz = [];
  { const s = P.S0 + .5, i = P.idx(s), e = P.elv(s), a = P.at(s, -P.WL[i] + .3), b = P.at(s, P.WR[i] - .3), r = -a[2], m = P.at(s, (P.WR[i] - P.WL[i]) / 2), l = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2; for (const q of [a, b]) obj.box(q[0], e + 3.5, q[1], .2, 3.5, .2, r, C('#aeb4ba')); const f = P.at(s + .16, (P.WR[i] - P.WL[i]) / 2); obj.box(f[0], e + 6, f[1], .12, .84, l, r, C('#1a1a1a')); const c = P.at(s - .05, 0); obj.box(c[0], e + 4.6, c[1], .14, .42, 1.25, r, C('#15171a')); obj.box(c[0], e + 5.1, c[1], .05, .15, .05, r, C('#15171a')); for (let k = 0; k < 4; k++) { const q = P.at(s - .22, -.84 + k * .56), o = new T.Mesh(new T.SphereGeometry(.21, 12, 8), new T.MeshBasicMaterial({ color: '#33100c' })); o.position.set(q[0], e + 4.6, q[1]); cena.add(o); luz.push(o.material); } }
  mesh(obj, lam({ vertexColors: true, side: T.DoubleSide }), 1);

  // árvores: as da pista e outras nas áreas verdes do mapa
  { const c = document.createElement('canvas'), n = 832; c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(tex.chao.image, 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data, verde = (x, y) => { if (x < 0 || y < 0 || x >= n || y >= n) return 0; const k = ((y | 0) * n + (x | 0)) * 4; return d[k + 1] > d[k] + 25 && d[k + 1] > d[k + 2] + 35; };
    for (let t = 0; t < 2600 && arv.length < 620; t++) { const u = rnd() * n, v = rnd() * n; if (![[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]].every(o => verde(u + o[0], v + o[1]))) continue; const x = D.gr.x0 + u, y = D.gr.y0 + v, p = P.proj(x, y, -1); if (Math.abs(p.d) < Math.max(P.WL[p.i], P.WR[p.i]) + 4) continue; arv.push([x, hTer(x, y), y, 1 + rnd() * .9]); }
    const n2 = arv.length, tr = new T.InstancedMesh(new T.CylinderGeometry(.16, .24, 2.4, 6).translate(0, 1.2, 0), lam({ color: '#6b4a2c' }), n2), co = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), lam({ flatShading: true, color: '#fff' }), n2 * 3), vs = ['#3f7d33', '#4c8f3c', '#5da048', '#37702f'].map(C);
    arv.forEach(([x, e, y, s], i) => { QT.setFromAxisAngle(UP, i * 1.7); tr.setMatrixAt(i, M4.compose(V(x, e, y), QT, V(s, s, s))); for (let k = 0; k < 3; k++) { const a = i + k * 2.1, r = k ? .8 : 0, z = [1.55, 1.15, 1.05][k]; co.setMatrixAt(i * 3 + k, M4.compose(V(x + Math.cos(a) * r * s, e + (k ? 2.9 : 3.5) * s, y + Math.sin(a) * r * s), QT, V(z * s, z * s * .9, z * s))); co.setColorAt(i * 3 + k, vs[(i + k) % 4]); } });
    for (const m of [tr, co]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; cena.add(m); } }

  // torcida: uma pessoa de blocos repetida, com cores próprias e braços que se mexem no shader
  { const g = new Malha(), px = [], caixa = (x, y, z, hx, hy, hz, parte) => { const a = g.k; g.box(x, y, z, hx, hy, hz, 0, BR); for (let k = a; k < g.k; k++) px.push(parte); };
    caixa(-.11, .4, 0, .09, .4, .1, 3); caixa(.11, .4, 0, .09, .4, .1, 3); caixa(0, 1.1, 0, .25, .32, .15, 1); caixa(0, 1.6, 0, .16, .18, .16, 0); caixa(0, 1.77, -.03, .18, .07, .18, 2); caixa(-.33, 1.12, 0, .07, .32, .08, 4); caixa(.33, 1.12, 0, .07, .32, .08, 5);
    const ge = g.geo(); ge.setAttribute('parte', new T.Float32BufferAttribute(px, 1)); ge.deleteAttribute('color'); const n = fans.length, cs = [0, 1, 2, 3].map(() => new Float32Array(n * 3)), fase = new Float32Array(n), F = D.fans;
    const mat = lam({}); mat.onBeforeCompile = s => { s.uniforms.uT = vivo.t; s.vertexShader = 'attribute float parte,fase;attribute vec3 c0,c1,c2,c3;uniform float uT;varying vec3 vCor;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vCor=parte<.5?c0:parte<1.5?c1:parte<2.5?c2:parte<3.5?c3:c0;
      if(parte>3.5){float s=parte>4.5?1.:-1.;float a=2.5+.5*sin(uT*7.+fase*9.+s);if(fract(fase*3.7)>.6&&s<0.)a=.25;vec2 q=vec2(transformed.x-s*.27,transformed.y-1.4);float ca=cos(a*s),sa=sin(a*s);transformed.xy=vec2(s*.27,1.4)+vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);}
      transformed.y+=max(0.,sin(uT*6.+fase*20.))*.12*step(.35,fract(fase*5.3));`); s.fragmentShader = 'varying vec3 vCor;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb*=vCor;'); };
    const im = new T.InstancedMesh(ge, mat, n); fans.forEach(([k, x, y], i) => { const f = F[Math.max(0, k)], p = P.proj(x, y, -1), h = k < 0 ? 1 : clamp((64 - f.y0) / 60, .62, 1.05), cor = k < 0 ? ['#e0a880', '#d8281e', '#d8281e', '#23262b'] : [f.px[0] || '#c98f68', f.px[1] || '#3d6fd6', f.hair || '#2a1c12', f.px[3] || '#23304a'], a = P.at(p.s, 0); cs.forEach((v, j) => C(cor[j]).toArray(v, i * 3)); fase[i] = rnd(); QT.setFromAxisAngle(UP, Math.atan2(a[0] - x, a[1] - y) + (rnd() - .5) * .7); im.setMatrixAt(i, M4.compose(V(x, P.elv(p.s) + CUP, y), QT, V(h, h, h))); });
    cs.forEach((v, j) => ge.setAttribute('c' + j, new T.InstancedBufferAttribute(v, 3))); ge.setAttribute('fase', new T.InstancedBufferAttribute(fase, 1)); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; cena.add(im); }

  let tp = 0;
  return { cena, sol, luz, ceu, hTer, CUP, anima(t) { vivo.t.value = t; const n = t / 4.5 | 0; if (n !== tp) { tp = n; for (const [m, l] of placas) m.map = tex.S[l[n % l.length]]; } } };
}

// ---------- karts ----------
export function criaKart(ch) {
  const g = new T.Group(), corpo = new T.Group(), m = new Malha(), rodas = []; g.add(corpo);
  for (const b of ch.parts) { if (b.t || b.c === '#888888') continue; if (b.c === '#1b1b1b' && b.z0 === 0) { const r = b.z1 / 2, w = b.y1 - b.y0, pivo = new T.Group(), roda = new T.Mesh(new T.CylinderGeometry(r, r, w, 14).rotateX(Math.PI / 2), lamb('#1d1d1f')), cubo = new T.Mesh(new T.CylinderGeometry(r * .5, r * .5, w + .03, 6).rotateX(Math.PI / 2), lamb('#b9bcc2')); roda.castShadow = true; roda.add(cubo); pivo.add(roda); pivo.position.set((b.x0 + b.x1) / 2, r, (b.y0 + b.y1) / 2); g.add(pivo); rodas.push({ pivo, roda, r, frente: b.x0 > 0 }); continue; }
    m.box((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, (b.y0 + b.y1) / 2, (b.x1 - b.x0) / 2, (b.z1 - b.z0) / 2, (b.y1 - b.y0) / 2, 0, C(b.c)); }
  const c = new T.Mesh(m.geo(), new T.MeshLambertMaterial({ vertexColors: true })); c.castShadow = true; corpo.add(c);
  for (const b of ch.parts) if (b.t) { const e = new T.Mesh(new T.SphereGeometry(b.r, 16, 12), lamb(b.c)); e.scale.set(b.sx, b.sz, b.sy); e.position.set(b.x, b.z, b.y); e.castShadow = true; corpo.add(e); }
  const fogo = new T.Mesh(new T.ConeGeometry(.16, .9, 7).rotateZ(Math.PI / 2).translate(-1.45, .36, 0), new T.MeshBasicMaterial({ color: '#ff9a1f' })); fogo.visible = false; corpo.add(fogo);
  return { g, corpo, rodas, fogo };
}
const lamb = c => new T.MeshLambertMaterial({ color: c });
