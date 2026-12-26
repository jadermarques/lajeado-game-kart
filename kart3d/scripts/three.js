// Refaz three.module.min.js só com as partes do Three.js 0.188 usadas aqui (precisa de "three" e "esbuild" instalados).
const fs = require('fs'), path = require('path'), K = path.join(__dirname, '..'), n = new Set();
for (const f of fs.readdirSync(K)) if (/\.js$/.test(f) && !/^(three|jogo)/.test(f)) for (const m of fs.readFileSync(path.join(K, f), 'utf8').matchAll(/\bT\.([A-Z][A-Za-z0-9]+)/g)) n.add(m[1]);
require('esbuild').buildSync({ stdin: { contents: `export {${[...n].sort()}} from 'three'`, resolveDir: path.dirname(require.resolve('three')) }, bundle: true, minify: true, format: 'esm', legalComments: 'inline', outfile: path.join(K, 'three.module.min.js') });
console.log(n.size, 'nomes do Three.js');
