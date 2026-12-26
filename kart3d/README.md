# Lajeado Bit Kart 3D (versão de teste)

Corrida em 3D de verdade (Three.js) no Circuito do Centro do Lajeado Bit Kart. Não altera o jogo principal. Versão **0.1.0** (26 dez 2026).

- `index.html`: telas. `kart3d.js`: física, adversários, câmera, controles e som. `cena.js`: ruas, prédios, árvores e torcida.
- `centro3d.json`, `fachadas*.webp`, `chao.webp`: dados gerados por `scripts/gera.js` a partir do `game.js` e do `data.json` da raiz. Se o centro mudar no jogo principal, rode o script de novo.
- `three.module.min.js`: Three.js 0.188.0, reduzido com o esbuild só às peças usadas. Se usar uma peça nova do Three.js, é preciso refazer este arquivo.
- Precisa de servidor web (`python3 -m http.server`).

## Histórico

- **0.1.0** (26 dez 2026): primeira versão. Circuito do centro com traçado, relevo, prédios, fachadas e letreiros do Kart 0.30.0; 8 pilotos, 3 cilindradas, 3 voltas, itens, 3 câmeras, teclado, toque e controle.
