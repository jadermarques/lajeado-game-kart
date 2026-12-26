// Abre o Lajeado Bit Kart num navegador sem janela, com acesso às variáveis internas (__ev)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');
const troca=(s,a,b)=>{if(s.split(a).length!==2)throw new Error('trecho mudou no game.js: '+a);return s.replace(a,()=>b)};
const jogo=()=>{let s=fs.readFileSync(R+'/game.js','utf8');s=troca(s,"const h=window.claude?.hot;if(h?.ready)","window.__ev=x=>eval(x);const h=window.claude?.hot;if(h?.ready)");
  s=troca(s,"E.pc.push(f);FAC.push(f);BP.push([f,ZM,PD,E]);","f.bi=bi;E.pc.push(f);FAC.push(f);BP.push([f,ZM,PD,E]);");return troca(s,"(b.far?FARF:FAC).push(f)}}","f.cb=CTB.B.indexOf(b);(b.far?FARF:FAC).push(f)}}")};
http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');try{const d=u==='/game.js'?jogo():fs.readFileSync(path.join(R,u));r.writeHead(200,{'content-type':u.endsWith('.html')?'text/html':u.endsWith('.js')?'text/javascript':'application/json'});r.end(d)}catch(e){console.log(u,e.message);r.writeHead(404);r.end()}}).listen(8123);
module.exports=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('http://localhost:8123/');await p.waitForFunction('window.__ev&&__ev("LOADED")===0',null,{timeout:60000});return{b,p}};
