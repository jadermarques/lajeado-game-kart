# Lajeado Bit Kart 3D (versão de teste)

O Lajeado Bit Kart inteiro com o mundo em 3D de verdade (Three.js): as 7 pistas, corrida avulsa, campeonato, online, recordes, músicas, pódio e clipe. Não altera o jogo principal. Versão **0.2.0** (26 dez 2026).

## Como é feito

- **As regras são as mesmas do Kart**: `jogo.js` é gerado por `scripts/monta.js` a partir do `../game.js`, com trocas conferidas só na parte do desenho. Física, adversários, itens, menus e campeonato não são reescritos.
- `mundo.js`: câmera, luz, clima, karts, pessoas, trânsito, placas, itens e pódio, lendo o estado do jogo a cada quadro.
- `pista.js`: ruas, calçadas, relevo, pontes, viaduto, fachadas, telhados, água e shopping. `malha.js`, `pessoas.js`, `natureza.js`, `veiculos.js` e `ceu.js`: peças.
- `pistas/cN/`: fachadas pintadas em alta definição por `scripts/gera.js`; o jogo carrega só as que estão perto.
- `scripts/detalhe.js`: vitrines, caixilhos, letreiros nítidos. `scripts/revisao.js`: cores e letreiros corrigidos pelas fotos de rua do Google (dez 2026).
- `three.module.min.js`: Three.js 0.188.0 só com as peças usadas (`scripts/three.js` refaz).
- Sem WebGL, o jogo abre no desenho 2D do Kart.

Mudou o Kart? `node scripts/monta.js` e depois `node scripts/gera.js` (1 a 2 minutos por pista). Precisa de `playwright`, `sharp` e `esbuild`. Para rodar: `python3 -m http.server` na raiz do repositório e abrir `/kart3d/`.

## Histórico

- **0.2.0** (26 dez 2026): as 7 pistas em 3D com o jogo completo; pessoas novas; revisão pelas fotos do Google Street View a cada 200 m (100 m no centro).
- **0.1.0** (26 dez 2026): primeira versão, só o circuito do centro.
