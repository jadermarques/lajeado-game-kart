// Peças comuns do mundo 3D: montador de malhas, texturas desenhadas na hora e o kart.
import * as T from './three.module.min.js';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const adiff = (a, b) => { let d = (a - b) % 6.283185307; if (d > Math.PI) d -= 6.283185307; if (d < -Math.PI) d += 6.283185307; return d; };
export const suave = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function sorteio(s) { s = (s * 7919 + 13) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const rnd = sorteio(7);
export const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); f(g, w, h); return c; };
export const textura = (c, rep) => { const t = new T.CanvasTexture(c); if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

// ---------- montador de malhas ----------
export class Malha {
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
const CC = new Map();
export const C = h => { let c = CC.get(h); if (!c) CC.set(h, c = new T.Color(h)); return c; };
export const cinza = (c, f) => new T.Color(c.r * f, c.g * f, c.b * f);

export function telaRuido(w, base, tons, n, tam, extra) {
  const c = document.createElement('canvas'); c.width = c.height = w; const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, w);
  for (let i = 0; i < n; i++) { g.fillStyle = tons[i % tons.length]; g.fillRect(rnd() * w | 0, rnd() * w | 0, 1 + rnd() * tam, 1 + rnd() * tam); }
  if (extra) extra(g, w);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- karts ----------
export function criaKart(ch) {
  const g = new T.Group(), corpo = new T.Group(), m = new Malha(), rodas = []; g.add(corpo);
  for (const b of ch.parts) { if (b.t || b.c === '#888888') continue; if (!ch.empe && b.c === '#1b1b1b' && b.z0 === 0) { const r = b.z1 / 2, w = b.y1 - b.y0, pivo = new T.Group(), roda = new T.Mesh(new T.CylinderGeometry(r, r, w, 14).rotateX(Math.PI / 2), lamb('#1d1d1f')), cubo = new T.Mesh(new T.CylinderGeometry(r * .5, r * .5, w + .03, 6).rotateX(Math.PI / 2), lamb('#b9bcc2')); roda.castShadow = true; roda.add(cubo); pivo.add(roda); pivo.position.set((b.x0 + b.x1) / 2, r, (b.y0 + b.y1) / 2); g.add(pivo); rodas.push({ pivo, roda, r, frente: b.x0 > 0 }); continue; }
    m.box((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, (b.y0 + b.y1) / 2, (b.x1 - b.x0) / 2, (b.z1 - b.z0) / 2, (b.y1 - b.y0) / 2, 0, C(b.c)); }
  const c = new T.Mesh(m.geo(), new T.MeshLambertMaterial({ vertexColors: true })); c.castShadow = true; corpo.add(c);
  for (const b of ch.parts) if (b.t) { const e = new T.Mesh(new T.SphereGeometry(b.r, 16, 12), lamb(b.c)); e.scale.set(b.sx, b.sz, b.sy); e.position.set(b.x, b.z, b.y); e.castShadow = true; corpo.add(e); }
  const fogo = new T.Mesh(new T.ConeGeometry(.16, .9, 7).rotateZ(Math.PI / 2).translate(-1.45, .36, 0), new T.MeshBasicMaterial({ color: '#ff9a1f' })); fogo.visible = false; corpo.add(fogo);
  return { g, corpo, rodas, fogo };
}
const lamb = c => new T.MeshLambertMaterial({ color: c });
