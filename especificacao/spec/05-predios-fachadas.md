# 05 · Prédios, fachadas e letreiros

## Paredes prontas (`cena-paredes.json`)
- **FAC-01** `paredes` são os prédios, muros e guard-rails perto da pista; `longe` são os prédios do horizonte. Cada item é uma lista na ordem de `colunas`:
  x1, y1, x2, y2 (pontas no mapa); zBase, zTopo (m acima do chão local); cor e corAux; u0, u1 (metros ao longo da fachada nas duas pontas); tipo (0 prédio, 1 muro ou viga, 2 faixa da largada, 3 guard-rail); luz (0,7 a 1); nx, ny (normal para fora, ou nulo); loja (1 = térreo com vitrine); estilo; grupo; elevacao (altura do chão ali); caixaNova; transparente; telhadoInclinado; inclinacaoInvertida; letreiros.
- **FAC-02** Cada letreiro é [desenho, uA, uB, z0, z1, invertido, desenho2]. O desenho é o índice em `cena-letreiros.json`, que traz a grade de pontos ou {"pintura": nome}, que está em `arte/pinturas-centro.json`. `desenho2`, quando existe, alterna com o primeiro 2,2 vezes por segundo.
- **FAC-03** Formato das grades de pontos: ver `arte/LEIA-ME.md`.

## Como desenhar uma parede
- **FAC-10** Pule se a câmera está atrás dela (vetor da câmera até a ponta 1 · normal > 0), se as duas pontas estão a menos de 0,5 m de profundidade ou se as duas passam do alcance. Alcance: 300 m para `paredes` (230 no modo CELULAR); `longe` 5.000 m, mas no circuito 1 só 620 m (420 no CELULAR).
- **FAC-11** Corte em 0,5 m de profundidade, ajustando u na mesma proporção. Projete as pontas em X. Para cada coluna, interpole 1/profundidade e u/profundidade em linha reta; isso dá a profundidade p e o u certos.
- **FAC-12** Altura h do ponto na linha Y: altura da câmera − (elevacao − altura do chão na câmera) − (Y − Y0)·p/360. Pinte de zBase a zTopo, só onde p é menor que a profundidade guardada, com a cor da receita (FAC-20 em diante). "Vazio" não pinta.
- **FAC-13** Neblina: mistura com a cor da neblina em (p − A)/B, de 0 a 0,9 (A e B da CHA-03). Para `longe`: (p − 110)/2600, de 0 a 0,4.
- **FAC-14** Paredes do mesmo `grupo` com letreiro usam a mesma elevacao (a menor), para o letreiro não quebrar em degraus. Já vem aplicado.
- **FAC-15** À noite (ver 07) cada janela pode acender: ponto de prédio, fora de `longe`, cujo azul passa do vermelho em mais de 28. A janela é a célula de 1,7 m × 2,6 m; um sorteio fixo por célula e grupo acende até 72% delas quando a noite é total. Cores acesas #ffd86a e #ffe89a, que não escurecem.

## Contas das receitas
- **FAC-20** h = altura no prédio; u = posição ao longo da fachada; T = zTopo. "u%p" é o resto da divisão. `C` = cor, `A` = corAux. `escuro(X, k)` = cada canal × k, sem passar de 255. A cor final é sempre multiplicada por `luz`. Cores com nome (GLASS, WARM...) estão em `dados/constantes.json`, em `coresFachada`; aqui, "branco" é WHITE (#f5f5f5) e "preto" é BLACK (#141414). Partes de paredes sem `loja` seguem a regra dos andares também no térreo.
- **FAC-21** Nas receitas que terminam em "× (...)", junte esse fator com `luz` e só então limite a 255. Ordem: faixa da largada (tipo 2); letreiros; estilos 40 a 47; guard-rail (tipo 3); estilo 13; telhado; muro (tipo 1); o resto. Vale a primeira regra que servir.
- **FAC-22** Letreiro: se u está entre uA e uB e h entre z0 e z1, use o ponto do desenho (de cima para baixo; se `invertido`, espelhe na horizontal). Ponto vazio deixa passar a fachada, menos nas pinturas `stop` e `stopside`, onde é vidro sem nada.
- **FAC-23** Telhado: nos últimos 0,35 m de altura a cor é ROOF; no tipo 1 e no estilo 10 é C.
- **FAC-24** Guard-rail (tipo 3): poste quando u%2 < 0,14 (POST). Fora dele, vazio abaixo de 0,42 m; branco acima de 0,68; senão C.
- **FAC-25** Muro (tipo 1): C, com blocos MURO2 alternados de 1,2 m abaixo de 0,25 m.
- **FAC-26** Faixa da largada (tipo 2, entre 5,2 e 6,8 m): v = de cima para baixo (0 a 1). Preto em v < 0,12 ou > 0,88. Entre u 0,3 e 0,7, fundo #c8201a com a palavra LARGADA em branco (`arte/faixa-largada.json`). Fora disso, xadrez branco e preto de 18 colunas × 3 linhas.

## Estilos comuns (andar a cada 3 m)
fl = andar (0 = térreo); y = altura dentro do andar.
- **FAC-30** Térreo de loja (loja = 1), com m = u%5: entre y 2,35 e 2,85, toldo em listras de 1 m: branco quando a parte inteira de u é par, A quando é ímpar (no estilo 12 é C). Abaixo de 2,3 e m entre 0,4 e 4,4: vitrine GLASS, rodapé DARKG até 0,3 e divisória DARKG entre 2,3 e 2,5. No estilo 12 o vidro é WARM, com WARM2 em m < 1 ou y > 1,9; rodapé e divisória ficam. O estilo 7 não usa esta regra. No estilo 11, acima de 2,8 m: YEL até 2,9, RED até 3,7, depois branco. O que sobrar é C.
- **FAC-31** Demais andares:

| Estilo | Receita |
|---|---|
| 0, 11 e outros sem linha própria | m = u%2,6. Janela em y 0,9–2,3 e m 0,5–1,9: GLASS2 se y > 1,9 ou m < 0,75, senão GLASS |
| 1 | janela em fita em y 1–2,2: GLASS2 acima de 1,9, senão GLASS |
| 2 | m = u%3,4. y < 0,25: escuro(C; 0,75). Janela em y 0,8–2,4, m 0,4–2,8: escuro(C; 0,6) até y 1,35; depois GLASS2 se y > 2 ou m < 0,7, senão GLASS |
| 3 | vidro: escuro(C; 0,55) em u%1,8 < 0,1 ou y < 0,1; GLASS4 acima de y 2,1; senão C |
| 4 | m = u%4,2. Em m < 1,8: DARKG se m < 0,1 ou y < 0,1; GLASS4 se y > 2; senão GLASS3 |
| 5 | m = u%3. Janela em y 0,9–2,2, m 0,7–2,3: moldura WOOD fora de 0,95–2,05; GLASS2 se y > 1,9, senão GLASS. y < 0,15: escuro(C; 0,8) |
| 6 | m = u%30. m < 3,2: PIRR (0,8 em y < 0,2). m > 17: DARKG se (m−17)%1,6 < 0,08 ou y < 0,1; GLASS3 acima de 2,2; senão PIRG. Resto: janela em y 1–2,25 com GLASS2 acima de 2, senão PIRW |
| 7 (obra) | térreo (sempre, com ou sem loja): até 2,4 m tapume HOARD com preto em h < 0,15 ou u%2,4 < 0,05; acima, pilar CONC2 em u%4 < 0,45, senão DARK2. Andares: CONC em y < 0,35; CONC2 em u%4 < 0,45; WOODF em u%1,1 < 0,07 com y > 1,6; senão DARK2 |
| 8 | m = u%3. y < 0,3: CREAM. Janela em y 1–2,3, m 0,6–2,4: GLASS2 acima de 2, senão DARKG. Fora disso, ORNG em u%24 < 0,5 |
| 9 | Hospital Bruno Born, ver FAC-40 |
| 10 | m = u%40. m > 27: DARKG se (m−27)%1,5 < 0,07 ou y < 0,1; GLASS4 acima de 2,1; senão GLASS3 |
| 12 | riscos escuro(C; 0,75) em u%1,3 < 0,04 ou y%0,75 < 0,04. Janela WARM em y 1–2,2, u%3,2 entre 0,6 e 2,6 |

Os estilos 9, 13 a 30 e 40 a 47 estão em `05b-fachadas-especiais.md`. O estilo 24 e o 43 não existem.

## Regras de cenário (para mudanças)
- **FAC-50** Nenhum prédio, pessoa, árvore ou placa pode ficar sobre o asfalto. Ao criar cenário novo, remova paredes com base até 2 m que invadem mais de 0,3 m do asfalto, pessoas a menos de 0,6 m e árvores a menos de 1,2 m dele.
- **FAC-51** Não há placas flutuantes: um letreiro fica sempre colado em uma parede. Sem parede perto, o lugar aparece só no aviso amarelo do HUD.
- **FAC-52** Letreiro comum: fundo na cor da loja, contorno preto de 1 ponto, faixa clara de 4 pontos em cima, letra do jogo com 16 pontos, sombra leve. Altura de 1,15 m a partir de 2,95 m do chão, reduzida para caber na parede; não pode cobrir outro.
- **FAC-53** Cada circuito guarda a origem dos dados em `fontes-do-cenario.json`: `SV` = trechos de fachada [s0, s1, lado (−1 esquerda, 1 direita), altura, cor, estilo, corAux, 1 = sem vitrine]; `SPEC` = prédio por nome [altura, cor, estilo, corAux]; `SIGNS` = letreiros [texto, s, lado, fundo, letra, z, altura, alcance]; `LM2` = lugares [nome, s, lado]; `PROPS` = objetos [desenho, s, d, largura] ou [desenho, x, y, largura, "xy"]. Mudou uma tabela? Mude também a cena pronta.
