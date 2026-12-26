// Céu, luz do dia, entardecer, inverno e noite.
import * as T from './three.module.min.js';
import { tela, textura, sorteio, C, clamp } from './malha.js';
export function criaCeu(relogio) {
  const n = 512, nuv = tela(n, n, g => { const d = g.createImageData(n, n), r = sorteio(21), G = []; let f = 4; for (let o = 0; o < 6; o++, f *= 2) { const a = new Float32Array(f * f); for (let i = 0; i < a.length; i++) a[i] = r(); G.push([f, a]); }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0, p = .5; for (const [f, a] of G) { const u = x / n * f, w = y / n * f, i = u | 0, j = w | 0, s = u - i, t = w - j, S = s * s * (3 - 2 * s), Q = t * t * (3 - 2 * t), q = (a, b) => G && a0(a, b); const a0 = (b, c) => a[(c % f) * f + b % f]; v += p * ((q(i, j) * (1 - S) + q(i + 1, j) * S) * (1 - Q) + (q(i, j + 1) * (1 - S) + q(i + 1, j + 1) * S) * Q); p *= .52; } const k = (y * n + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = clamp(v * 255, 0, 255); d.data[k + 3] = 255; } g.putImageData(d, 0, 0); });
  const tn = new T.CanvasTexture(nuv); tn.wrapS = tn.wrapT = T.RepeatWrapping;
  const U = { uT: relogio, uN: { value: tn }, uTopo: { value: C('#2f78cf').clone() }, uHor: { value: C('#cfe6f5').clone() }, uNuv: { value: C('#ffffff').clone() }, uCob: { value: .5 }, uMorro: { value: C('#5d8f78').clone() }, uNoite: { value: 0 }, uSol: { value: new T.Vector3(.4, .6, .5) }, uSolC: { value: C('#fff2d0').clone() }, uLua: { value: new T.Vector3(1, .33, 0).normalize() } };
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: U, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform float uT,uCob,uNoite;uniform sampler2D uN;uniform vec3 uTopo,uHor,uNuv,uMorro,uSol,uSolC,uLua;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 r=normalize(d);float e=r.y,az=atan(r.z,r.x);vec3 c=mix(uHor,uTopo,pow(clamp(e*1.35,0.,1.),.62));
 float s=max(0.,dot(r,normalize(uSol)));c+=uSolC*(pow(s,900.)*1.6+pow(s,24.)*.16)*(1.-uNoite);
 if(e>.0){ if(uNoite>.01){vec2 g=vec2(az*60.,e*90.);vec2 i=floor(g);float q=h1(i);vec2 f=fract(g)-.5;c+=uNoite*vec3(.9,.93,1.)*step(.955,q)*smoothstep(.16,.02,length(f+vec2(h1(i+3.)-.5,h1(i+7.)-.5)*.5))*(.55+.45*sin(uT*2.+q*90.))*smoothstep(.02,.25,e);
   float l=dot(r,uLua),k=acos(clamp(l,-1.,1.));vec3 X=normalize(cross(uLua,vec3(0.,1.,0.))),Y=cross(X,uLua);vec2 p=vec2(dot(r,X),dot(r,Y))/.095;c+=uNoite*vec3(.5,.52,.62)*(exp(-k*7.)*.55+exp(-k*28.)*.6);if(k<.097){float cr=texture2D(uN,p*.16+.3).r;float m=smoothstep(.097,.093,k);vec3 L=vec3(1.,.97,.86)*(.62+.6*smoothstep(.35,.62,cr))*(1.-.14*length(p));c=mix(c,L*1.05,m*uNoite);}}
  vec2 q=r.xz/(e+.16)*.16;float a=texture2D(uN,q+uT*.0009).r*.7+texture2D(uN,q*2.7-uT*.0014).r*.3;float v=smoothstep(1.02-uCob*.92,1.2-uCob*.72,a*1.55)*smoothstep(.0,.13,e);float t=smoothstep(.45,.75,texture2D(uN,q+normalize(uSol.xz+.001)*.012+uT*.0009).r*1.25);c=mix(c,mix(uNuv,uNuv*.74+uTopo*.08,t*.75),v*.93);}
 float m1=.012+.03*(.5+.5*sin(az*3.+1.))*(.6+.4*sin(az*6.9+2.))+.006*sin(az*23.),m2=.004+.02*(.5+.5*sin(az*5.+2.))*(.6+.4*sin(az*11.5+4.))+.004*sin(az*41.);
 c=mix(c,mix(uMorro,uHor,.55),smoothstep(m1+.002,m1-.002,e));c=mix(c,mix(uMorro,uHor,.25),smoothstep(m2+.002,m2-.002,e));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}` });
  const o = new T.Mesh(new T.SphereGeometry(10, 32, 20), m); o.frustumCulled = false; o.renderOrder = -10; return { o, U };
}
// estado da luz: d = -1 dia, 0..1 entardecer; noite, inverno e chuva
const K = (h) => C(h).clone();
export const LUZ = {
  dia: { topo: K('#2a72cc'), hor: K('#cfe4f2'), nuv: K('#ffffff'), cob: .52, morro: K('#5c8c74'), sol: K('#fff1d6'), si: 2.55, ceu: K('#dbe9fa'), ter: K('#97907c'), hi: 1.55, nev: K('#cfe2ef'), n0: 220, n1: 1700, dir: [-60, 95, -80] },
  tarde: { topo: K('#3d63a8'), hor: K('#ffc27a'), nuv: K('#ffd9b0'), cob: .5, morro: K('#6a6a72'), sol: K('#ffb066'), si: 2.7, ceu: K('#e2d3cf'), ter: K('#8f7460'), hi: 1.25, nev: K('#eec39a'), n0: 200, n1: 1500, dir: [-120, 42, 10] },
  ocaso: { topo: K('#2b3a7c'), hor: K('#f0786e'), nuv: K('#e08a8c'), cob: .5, morro: K('#4a4460'), sol: K('#ff7a5a'), si: 1.1, ceu: K('#b7a3c4'), ter: K('#6a5560'), hi: 1.45, nev: K('#b87f88'), n0: 160, n1: 1300, dir: [-120, 24, 10] },
  noite: { topo: K('#0b1236'), hor: K('#3a3a72'), nuv: K('#39406e'), cob: .34, morro: K('#1b2042'), sol: K('#9fb4ff'), si: .5, ceu: K('#8f9cd8'), ter: K('#4a4462'), hi: 1.15, nev: K('#2c2e58'), n0: 150, n1: 1300, dir: [90, 60, 8] },
  inverno: { topo: K('#8f9da9'), hor: K('#ccd3d8'), nuv: K('#d5dade'), cob: .86, morro: K('#7b8a8c'), sol: K('#e6ebf0'), si: .85, ceu: K('#dfe6ec'), ter: K('#8b8a82'), hi: 1.95, nev: K('#c6ced4'), n0: 70, n1: 620, dir: [-60, 95, -80] },
  chuva: { topo: K('#6f7f8e'), hor: K('#b7c1c9'), nuv: K('#aab4bd'), cob: .95, morro: K('#66767a'), sol: K('#dfe6ee'), si: .5, ceu: K('#cfd8e0'), ter: K('#7d7d78'), hi: 1.7, nev: K('#aeb9c2'), n0: 60, n1: 560, dir: [-60, 95, -80] },
};
export function mistura(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; const o = {}; for (const k in a) o[k] = a[k].isColor ? a[k].clone().lerp(b[k], t) : Array.isArray(a[k]) ? a[k].map((v, i) => v + (b[k][i] - v) * t) : a[k] + (b[k] - a[k]) * t; return o; }
