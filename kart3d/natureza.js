// Árvores e plantas em 3D: tronco e galhos em malha, copa em ramos de folhas com recorte.
import * as T from './three.module.min.js';
import { sorteio, tela, textura } from './malha.js';

function desenho() { // atlas 1024x512: ramo de folhas | casca | folha de palmeira | capim/milho | agulhas
  const r = sorteio(3), c = tela(1024, 512, g => {
    const folha = (x, y, a, l, w, cor) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cor; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -w, l, 0); g.quadraticCurveTo(l * .5, w, 0, 0); g.fill(); g.strokeStyle = 'rgba(255,255,235,.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(l, 0); g.stroke(); g.restore(); };
    const V = ['#3f6b2a', '#4c7d32', '#5c8f3b', '#6da046', '#7fb052', '#34591f'];
    g.save(); g.beginPath(); g.rect(0, 0, 384, 384); g.clip(); g.strokeStyle = '#4a3a24'; g.lineWidth = 3; for (let i = 0; i < 11; i++) { const a = r() * 6.28; g.beginPath(); g.moveTo(192, 192); g.quadraticCurveTo(192 + Math.cos(a) * 70, 192 + Math.sin(a) * 90, 192 + Math.cos(a + .3) * 150, 192 + Math.sin(a + .3) * 150); g.stroke(); }
    for (let i = 0; i < 620; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 168 * (.82 + .18 * Math.sin(a * 5)), l = 20 + r() * 16; folha(192 + Math.cos(a) * d - l / 2, 192 + Math.sin(a) * d, r() * 6.28, l, 5 + r() * 4, V[Math.min(5, i / 620 * 5 | 0) ^ (r() < .25 ? 1 : 0)]); } g.restore();
    g.fillStyle = '#7a6a56'; g.fillRect(390, 0, 122, 384); for (let i = 0; i < 700; i++) { g.fillStyle = ['#5f5141', '#8d7c66', '#6d5e4b', '#9a8a74'][i & 3]; g.fillRect(390 + r() * 118, r() * 384, 2 + r() * 3, 8 + r() * 26); }
    // folha de palmeira (deitada, base à esquerda)
    g.strokeStyle = '#8a9a4a'; g.lineWidth = 5; g.beginPath(); g.moveTo(516, 64); g.lineTo(1016, 64); g.stroke(); for (let i = 0; i < 92; i++) { const x = 524 + i * 5.3, l = 56 * Math.sin(Math.min(1, (i + 8) / 60) * 1.57) * (1 - Math.max(0, i - 62) / 40), cor = ['#4d7d34', '#5d9040', '#41702b'][i % 3]; for (const s of [-1, 1]) folha(x, 64, s * (1.0 - i * .004), l + 6, 4, cor); }
    // capim e milho
    for (let i = 0; i < 90; i++) { const x = 530 + r() * 220, h = 150 + r() * 90, k = (r() - .5) * 90; g.strokeStyle = ['#6f9a3c', '#86ad4a', '#5c8433', '#9fb95c'][i & 3]; g.lineWidth = 3 + r() * 4; g.beginPath(); g.moveTo(x, 384); g.quadraticCurveTo(x, 384 - h * .6, x + k, 384 - h); g.stroke(); }
    // ramo de agulhas (araucária, cipreste)
    g.strokeStyle = '#5a4a30'; g.lineWidth = 6; g.beginPath(); g.moveTo(780, 256); g.lineTo(1015, 256); g.stroke(); for (let i = 0; i < 520; i++) { const x = 790 + r() * 220, k = r() < .5 ? -1 : 1; g.strokeStyle = ['#2f5a2c', '#3d6d35', '#4a7c3f', '#264a24'][i & 3]; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, 256 + (r() - .5) * 60); g.lineTo(x + 14 + r() * 20, 256 + k * (20 + r() * 90)); g.stroke(); }
    g.save(); g.beginPath(); g.rect(0, 390, 1024, 122); g.clip(); for (let i = 0; i < 260; i++) { const x = r() * 1024, h = 40 + r() * 70; g.strokeStyle = ['#6d9a44', '#83ad55', '#59843a', '#97b866'][i & 3]; g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, 512); g.quadraticCurveTo(x, 512 - h * .6, x + (r() - .5) * 46, 512 - h); g.stroke(); } g.restore();
  });
  // espalha a cor das folhas no transparente, para a borda não ficar escura
  const g = c.getContext('2d'), d = g.getImageData(0, 0, 1024, 512), a = d.data; for (let k = 0; k < a.length; k += 4) if (a[k + 3] < 20) { a[k] = 82; a[k + 1] = 122; a[k + 2] = 56; a[k + 3] = 1; } const o = tela(1024, 512, q => q.putImageData(d, 0, 0)); return textura(o);
}
const UV = { folha: [.004, .254, .371, .746], casca: [.385, .26, .495, .99], palma: [.504, .75, .992, .998], milho: [.512, .252, .74, .74], agulha: [.758, .27, .994, .73], capim: [0, 0, 1, .236] };
class Planta {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  v(p, n, u, w, k) { this.p.push(...p); this.n.push(...n); this.u.push(u, w); this.c.push(k, k, k); }
  tronco(a, b, r0, r1, n = 6, k = 1) { const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(); d.normalize(); const e = Math.abs(d.y) > .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), s = new T.Vector3().crossVectors(d, e).normalize(), t = new T.Vector3().crossVectors(d, s), o = this.p.length / 3, U = UV.casca;
    for (let j = 0; j < 2; j++) for (let i = 0; i <= n; i++) { const g = i / n * 6.2832, x = Math.cos(g), z = Math.sin(g), r = j ? r1 : r0, m = [s.x * x + t.x * z, s.y * x + t.y * z, s.z * x + t.z * z], q = j ? b : a; this.v([q[0] + m[0] * r, q[1] + m[1] * r, q[2] + m[2] * r], m, U[0] + (U[2] - U[0]) * i / n, U[1] + (U[3] - U[1]) * Math.min(1, j * l / 5), k); }
    for (let i = 0; i < n; i++) this.i.push(o + i, o + i + 1, o + n + 2 + i, o + i, o + n + 2 + i, o + n + 1 + i); }
  carta(c, ax, ay, U, nor, k) { const o = this.p.length / 3; for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.v([c[0] + ax[0] * s + ay[0] * t, c[1] + ax[1] * s + ay[1] * t, c[2] + ax[2] * s + ay[2] * t], nor, s < 0 ? U[0] : U[2], t < 0 ? U[1] : U[3], k); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g; }
}
const eixos = (r, n) => { const a = r() * 6.28, t = (r() - .5) * 2.2, u = [Math.cos(a), 0, Math.sin(a)], v = [-Math.sin(a) * Math.sin(t), Math.cos(t), Math.cos(a) * Math.sin(t)]; return [u.map(x => x * n), v.map(x => x * n)]; };
// copa = bolas [x,y,z,rx,ry,ramos]; altura da árvore perto de 1 quando w=1 (escala = largura do desenho original)
function arvore(sem, alt, troncoR, bolas, tam, galhos = true) {
  const r = sorteio(sem), P = new Planta(), base = [0, 0, 0], topo = [(r() - .5) * .15, alt, (r() - .5) * .15]; P.tronco(base, topo, troncoR, troncoR * .7);
  let cx = 0, cy = 0, cz = 0; for (const b of bolas) { cx += b[0] / bolas.length; cy += b[1] / bolas.length; cz += b[2] / bolas.length; if (galhos) P.tronco(topo, [b[0] * .8, b[1] - b[4] * .2, b[2] * .8], troncoR * .55, troncoR * .18, 4, .9); }
  const min = Math.min(...bolas.map(b => b[1] - b[4])), max = Math.max(...bolas.map(b => b[1] + b[4]));
  for (const b of bolas) for (let i = 0; i < b[5]; i++) { const a = r() * 6.28, z = r() * 2 - 1, q = Math.sqrt(1 - z * z), d = .55 + .45 * Math.sqrt(r()), p = [b[0] + Math.cos(a) * q * b[3] * d, b[1] + z * b[4] * d, b[2] + Math.sin(a) * q * b[3] * d], [u, v] = eixos(r, tam * (.8 + r() * .45)); let n = [p[0] - cx, (p[1] - cy) * .9 + .35, p[2] - cz]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l); P.carta(p, u, v, UV.folha, n, (.52 + .5 * (p[1] - min) / (max - min)) * (.8 + .22 * d)); }
  return P.geo();
}
function palmeira(sem, alt, n, comp) { const r = sorteio(sem), P = new Planta(), c = [(r() - .5) * .5, alt, (r() - .5) * .5]; P.tronco([0, 0, 0], [c[0] * .4, alt * .5, c[2] * .4], .17, .13); P.tronco([c[0] * .4, alt * .5, c[2] * .4], c, .13, .11);
  for (let i = 0; i < n; i++) { const a = i * 2.4 + r() * .3, sob = .9 - (i / n) * 1.5, dx = Math.cos(a), dz = Math.sin(a), lx = -dz, lz = dx, L = 4, U = UV.palma, o = P.p.length / 3; let x = c[0], y = c[1], z = c[2], e = sob; for (let k = 0; k <= L; k++) { const t = k / L, w = .42 * comp / 2; for (const s of [-1, 1]) P.v([x + lx * w * s, y - .12 * (k ? 1 : 0), z + lz * w * s], [dx * .3, .9, dz * .3], U[0] + (U[2] - U[0]) * t, s < 0 ? U[1] : U[3], .8 + .25 * (1 - i / n)); if (k < L) P.i.push(o + k * 2, o + k * 2 + 1, o + k * 2 + 3, o + k * 2, o + k * 2 + 3, o + k * 2 + 2); x += dx * Math.cos(e) * comp / L; z += dz * Math.cos(e) * comp / L; y += Math.sin(e) * comp / L; e -= .5; } }
  return P.geo(); }
function conifera(sem, alt, n, raio, tipo) { const r = sorteio(sem), P = new Planta(); P.tronco([0, 0, 0], [0, alt, 0], .2, .06); for (let i = 0; i < n; i++) { const t = i / n, a = i * 2.4, y = tipo === 'arau' ? alt * (.72 + .28 * t) : alt * (.08 + .92 * t), l = tipo === 'arau' ? raio * (1 - Math.abs(t - .35) * .9) : raio * (1 - t * .92), dx = Math.cos(a), dz = Math.sin(a), sob = tipo === 'arau' ? .25 : tipo === 'cip' ? 1.1 : -.15; const c = [dx * l * .5, y + sob * l * .5, dz * l * .5]; P.carta(c, [dx * l * .55, sob * l * .5, dz * l * .55], [-dz * l * .38, .1, dx * l * .38], UV.agulha, [dx * .6, .7, dz * .6], .62 + .4 * t); P.carta(c, [dx * l * .55, sob * l * .5, dz * l * .55], [0, l * .3, 0], UV.agulha, [dx * .8, .4, dz * .8], .6 + .35 * t); } return P.geo(); }
function moita(sem, n, tam, uv = UV.folha, alto = .6) { const r = sorteio(sem), P = new Planta(); for (let i = 0; i < n; i++) { const a = i * 2.4 + r(), d = Math.sqrt(i / n) * .8, p = [Math.cos(a) * d, alto * (.7 - d * .3), Math.sin(a) * d], [u, v] = uv === UV.folha ? eixos(r, tam) : [[Math.cos(a) * tam, 0, Math.sin(a) * tam], [0, alto, 0]]; if (uv !== UV.folha) p[1] = alto; P.carta(p, u, v, uv, [p[0] * .7, .8, p[2] * .7], .75 + r() * .3); } return P.geo(); }

export function especies() {
  return {
    redonda: arvore(5, 1.7, .13, [[0, 3.1, 0, 1.25, .95, 26], [.95, 2.6, .3, .85, .7, 14], [-.85, 2.7, -.35, .85, .7, 14], [-.1, 2.55, .95, .8, .65, 12], [.2, 2.6, -.95, .8, .65, 12]], .62),
    larga: arvore(9, 1.9, .16, [[0, 3.0, 0, 1.3, .6, 18], [1.4, 2.8, .5, 1, .5, 16], [-1.3, 2.9, -.6, 1, .5, 16], [-.4, 2.8, 1.4, .95, .5, 14], [.6, 2.85, -1.3, .95, .5, 14]], .6),
    alta: arvore(13, 3.2, .14, [[0, 4.9, 0, .8, 1.1, 20], [.5, 4.1, .4, .7, .7, 12], [-.55, 4.4, -.3, .7, .8, 12], [.1, 3.5, -.5, .55, .5, 8]], .55),
    palmeira: palmeira(3, 5.4, 15, 2.5), jeriva: palmeira(8, 6.6, 17, 2.9), arau: conifera(4, 9, 34, 2.9, 'arau'), cipreste: conifera(6, 6, 46, 1.15, 'cip'), pinheiro: conifera(7, 7, 52, 1.9, 'pin'),
    moita: moita(5, 13, .55), flor: moita(9, 12, .3, UV.folha, .3), milho: moita(4, 7, .6, UV.milho, 1.05), capim: moita(2, 5, .7, UV.capim, .28), bambu: moita(6, 12, .9, UV.milho, 2.6),
  };
}
let TEX = null; export const texPlantas = () => TEX || (TEX = desenho());
export function matPlanta(relogio, dupla = true) { const m = new T.MeshLambertMaterial({ map: texPlantas(), alphaTest: .42, side: dupla ? T.DoubleSide : T.FrontSide, vertexColors: true });
  m.onBeforeCompile = s => { s.uniforms.uT = relogio; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat vv=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;transformed.x+=sin(uT*1.6+vv+position.y)*.02*position.y;transformed.z+=cos(uT*1.3+vv)*.014*position.y;\n#endif'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; return m; }
