// Monta o jogo 3D a partir do Kart: as regras, a física, os menus, o campeonato, o online, a música e os
// recordes são os do ../../game.js; aqui só se troca o desenho do mundo (render) pelo mundo 3D de mundo.js.
// Mudou o Kart? Rode de novo:  node kart3d/scripts/monta.js   (e depois gera.js, se mudou alguma fachada)
const fs = require('fs'), path = require('path'), K = path.join(__dirname, '..'), R = path.join(K, '..');
const troca = (s, a, b, n = 1) => { const k = s.split(a).length - 1; if (k !== n) throw Error(`trecho mudou no game.js (${k}x, esperava ${n}): ${a}`); return s.split(a).join(b); };

// variáveis do jogo que o mundo 3D lê (sempre o valor do momento)
const VER = `K sel PODS PODX PODH PODC cam CAMH camE camP camL H0 F CX VH VW WL Y0 CIR CI D L N DS S0 P2P LF LAPS TX TY TNX TNY TK HWA WLA WRA TLA TRA ELV SLP HMP HV DKL DKR FAC FARF SPR TREES PLACES LM2 BOXES PEELS SHOTS SPL XTRA WALK WOK NWK KARTS PL state lightState time raceT paused count DUSK NW WIN rainK RAIN PUD NLT MALL TL TCW TCH RES BX0 BY0 GROUND ledOrd LEDP SPRITES KSPR KF CHARS CTB EDG MODE cobK NF MOONA BRL BRV RS6 POD PODS TGRID`.split(/\s+/);
const FUN = `standModel elv belv hmp elo ptAt idxOf proj onTrack wetAt tilt7 facCol kartModel mallWalk mallPlane stepNWK drawBR drawRS rsPath moonSpr cobY inMall rnd adiff clamp`.split(/\s+/);

function jogo(bake) {
  let s = fs.readFileSync(path.join(R, 'game.js'), 'utf8');
  const tem = n => new RegExp(`(function|const|let|,|var)\\s*${n}\\b\\s*(=|\\(|,|;)`).test(s);
  const v = VER.filter(tem), f = FUN.filter(tem), falta = [...VER, ...FUN].filter(n => !tem(n)); if (falta.length) console.log('não existem no game.js:', falta.join(' '));
  // identificação das paredes por prédio e semente fixa: as fachadas pintadas em gera.js casam com as do jogo
  s = troca(s, 'E.pc.push(f);FAC.push(f);BP.push([f,ZM,PD,E]);', 'f.bi=bi;E.pc.push(f);FAC.push(f);BP.push([f,ZM,PD,E]);');
  s = troca(s, '(b.far?FARF:FAC).push(f)}}', 'f.cb=CTB.B.indexOf(b);(b.far?FARF:FAC).push(f)}}');
  s = troca(s, 'buildTrack();buildTexture();buildScene();cleanTrack();if(CIR.night)night7();buildMini();LOADED=ci}',
    'buildTrack();buildTexture();seed=4242;buildScene();revisa3D();cleanTrack();if(CIR.night)night7();buildMini();if(window.R3D)if(R3D.on)await R3D.monta(ci,window.KG);LOADED=ci}');
  s = troca(s, 'const r=await fetch(CIR.file+', "const r=await fetch((window.LBK_BASE||'')+CIR.file+");
  // desenho: mundo 3D no canvas de baixo; placar e menus no de cima, transparente
  s = troca(s, 'function render(){', `function limpa(y){if(window.R3D&&R3D.on){ctx.clearRect(-OX,0,WL,448);return}ctx.imageSmoothingEnabled=false;if(y)ctx.drawImage(buf,-OX,-2+y,WL,452);else ctx.drawImage(buf,-OX,0,WL,448)}
function render(){if(window.R3D&&R3D.on){clima3D();R3D.quadro();return}render2D()}
function clima3D(){
  if(CIR&&CIR.night){DUSK=1;NW=.62}else{DUSK=CIR&&CIR.dusk?((state==='race'||state==='done'||state==='result')&&PL?clamp(PL.prog/LF,0,1):(state==='count'?0:.15)):-1;NW=DUSK<0?0:clamp((DUSK-.42)/.4,0,1)}
  const now=performance.now(),dt=Math.min(.1,(now-lastR)/1000||0);lastR=now;const cp=proj(cam.x,cam.y,PL&&state!=='title'?PL.idx:-1),cs=cp.s;camE=elv(cs);const tg=SLP[cp.i]*.6;camP+=(tg-camP)*Math.min(1,dt*3);const lt=HV?2.2*smst(1,7,HMP?hmp(cs):camE):0;camL+=(lt-camL)*Math.min(1,dt*2.5);CAMH=3+camL;Y0=H0+F*camP-camL*F/CAMD+(CIR.night&&state!=='title'?tilt7(cs)*RS:0);
  if(CIR.night)stepNWK();
  WIN=!!(CIR&&CIR.winter);if(WIN||(CIR&&CIR.wx)){const tk=PL&&state!=='title'?wetAt(PL.s):0;rainK+=(tk-rainK)*.08;if(rainK<.01)rainK=0}else rainK=0}
function render2D(){`);
  s = troca(s, "ctx.drawImage(buf,-OX,0,WL,448);XTRA=[];", 'limpa(0);XTRA=[];');
  s = troca(s, "ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,-OX,0,WL,448);resultScreen();", 'limpa(0);resultScreen();');
  s = troca(s, "{const sy=cobY();if(sy)ctx.drawImage(buf,-OX,-2+sy,WL,452);else ctx.drawImage(buf,-OX,0,WL,448)};", '{const sy=cobY();if(window.R3D)R3D.treme=sy;limpa(sy)};');
  s = troca(s, "ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,-OX,0,WL,448);ctx.fillStyle='rgba(15,12,50,.55)'", "limpa(0);ctx.fillStyle='rgba(15,12,50,.45)'");
  // clipe do campeão: copia o quadro do canvas 3D
  s = troca(s, 'g.drawImage(buf,0,0,c.width,c.height);', 'g.drawImage(window.R3D&&R3D.on?R3D.tela:buf,0,0,c.width,c.height);if(window.R3D&&R3D.on&&state===\'result\')render();');
  // qualidade: no 3D ela muda sombra, alcance e nitidez, não o tamanho interno; placar sempre nítido
  s = troca(s, 'function setQ(q){', 'function setQ(q){if(window.R3D&&R3D.on){R3D.qualidade(q);CS=q===2?1.5:2;setW(WL,true);return}');
  s = troca(s, 'if(slowT>1.5&&CFG.q<0&&RS>.5){', 'if(window.R3D&&R3D.on)slowT=0;if(slowT>1.5&&CFG.q<0&&RS>.5){');
  s = troca(s, "'lbk-cfg'", "'lbk3-cfg'", 2);
  s = troca(s, "'lbk-last'", "'lbk3-last'", 2); s = troca(s, "BroadcastChannel('lajeado-bit-kart')", "BroadcastChannel('lajeado-bit-kart-3d')");
  s = troca(s, "txt('KART',256,76,38,'#ff5a4a','center')", "txt('KART 3D',256,76,34,'#ff5a4a','center')");
  // letreiros e placas em alta definição e com letra comum; na pintura das fachadas entram também os detalhes de detalhe.js
  { const [dA, dB] = fs.readFileSync(path.join(__dirname, 'detalhe.js'), 'utf8').split('/*SO_PINTURA*/'); const l = s.split('\n'), at = re => { const i = l.findIndex(x => re.test(x)); if (i < 0) throw Error('não achei ' + re); return i; };
    const i0 = at(/^function wallSign\(/); for (let i = 0; i < l.length; i++) if (/^\s*g\.|^\s*const c=cnv\(w,H\)/.test(l[i]) && i > i0 && i < i0 + 5 || i === i0) l[i] = l[i].replaceAll('cnv(w,h)', 'cnvH(w,h)').replaceAll('cnv(w,H)', 'cnvH(w,H)').replaceAll('cnv(8,8)', 'cnvH(8,8)');
    { const i = at(/^function makeSign\(/); l[i] = l[i].replaceAll('cnv(', 'cnvH('); } { const i = at(/^function c2\(w,h\)/); l[i] = 'function c2(w,h){const c=cnvH(w,h,6);return[c,c.getContext("2d")]}'; }
    { const i = at(/cc=\(w,h\)=>\{const c=cnv\(w,h\)/); l[i] = l[i].replace('cc=(w,h)=>{const c=cnv(w,h)', 'cc=(w,h)=>{const c=cnvH(w,h,3)'); }
    if (bake) { const i = at(/^function fxPaint\(/); l[i] = l[i].replace('Math.min(H>18?6:H>11?8:12,340/L)', 'Math.min(H>18?12:H>11?16:22,900/L)'); const j = at(/const fl=Math\.floor\(h\/3\),fy=h-fl\*3;let c=f\.col;/); l[j] = '  {const q=facHD(f,u,h);if(q)return q}\n' + l[j]; }
    s = l.join('\n') + ''; s = troca(s, 'function toSpr(c){', dA + fs.readFileSync(path.join(__dirname, 'revisao.js'), 'utf8') + (bake ? dB : '') + 'function toSpr(c){'); }
  const v3 = /VERSAO3D *= *'([^']+)'/.exec(fs.readFileSync(path.join(K, 'mundo.js'), 'utf8'));
  s = troca(s, "const VERSION='", `const V3D='${v3 ? v3[1] : ''}',VERSION='`);
  s = troca(s, "txt('v'+VERSION,", "txt('3D '+V3D+' (regras '+VERSION+')',", 3);
  s = troca(s, 'const h=window.claude?.hot;if(h?.ready)', `window.KG={${v.map(n => `get ${n}(){return ${n}}`).join(',')},${f.join(',')}};${bake ? 'window.__ev=x=>eval(x);' : ''}\nconst h=window.claude?.hot;if(h?.ready)`);
  return '// GERADO por scripts/monta.js a partir de ../game.js. Não editar aqui.\n' + s;
}
module.exports = { jogo, troca };
if (require.main === module) { const s = jogo(false); fs.writeFileSync(path.join(K, 'jogo.js'), s); console.log('jogo.js', s.length); }
