// Abre o jogo num navegador sem janela. bake=true: Kart 2D com as marcas do 3D (para pintar as fachadas).
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const { jogo } = require('./monta'), R = path.join(__dirname, '../..');
const TIPO = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp', txt: 'text/plain' };
module.exports = async (porta = 8123, bake = true) => {
  const src = bake ? jogo(true) : null;
  http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; try { const d = bake && u === '/game.js' ? src : fs.readFileSync(path.join(R, u)); r.writeHead(200, { 'content-type': TIPO[u.split('.').pop()] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(porta);
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('ERRO', e.message));
  if (bake) { await p.goto(`http://localhost:${porta}/`); await p.waitForFunction('window.__ev&&__ev("LOADED")===0', null, { timeout: 90000 }); }
  return { b, p };
};
