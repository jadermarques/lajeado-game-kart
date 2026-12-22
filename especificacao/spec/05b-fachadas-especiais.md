# 05b · Fachadas especiais: lugares conhecidos, prédios modernos e hospital

Continuação de `05-predios-fachadas.md`: leia antes as regras FAC-20 a FAC-26. `%` é resto da divisão; `escuro(X; k)` = cor × k; C = cor da parede; A = corAux; T = topo.

## Estilos de lugares conhecidos
"Base" = DARKG até a altura dada.
- **FAC-32**

| Estilo | Lugar | Receita |
|---|---|---|
| 13 | cobertura de posto | faixa de 4,5 a T: branco nos 0,1 m de cima, YEL nos 0,1 m de baixo, senão C |
| 14 | Pão Quente | h < 3,1: base 0,3; m = u%4; DARKG em m < 0,18 ou h > 2,75; COFFEE em h 0,6–1,7 e m 0,9–3,2; WARM2 em m < 1,2 ou h > 2,2; senão WARM. h < 6,3: tábuas de 0,32 m, tábua n = parte inteira de h/0,32 (ímpar WOODF, par WOODM); fresta WOODD nos 0,04 de baixo e onde (u + 1,1·n)%2,4 < 0,03. Acima: janelas em h 6,9–8,7, u%3 entre 0,5 e 2,5 (borda branca de 0,1 dos lados, dentro GLASS2) |
| 15 | galpão | faixa A nos 1,6 m de cima; DARK2 até 0,5; se loja, em h < 2,8 e u%7 de 1,2 a 5,8: DARKG até 0,3, senão GLASS; riscos escuro(C; 0,8) em u%1,6 < 0,08 |
| 16 | Havan | últimos 2,4 m: faixa A com 0,6 m branco em cima e 0,3 m branco embaixo. m = u%5,5: coluna em m < 0,9 (CONC2 em m < 0,25, senão branca). h < 4,6: base 0,3, senão GLASS3. h < 5: branco. Janelas HAVB em m 2–4,4, h de 7 a T − 3,5 |
| 17 | Saúde 60+ | h < 3,3: base 0,25; pilar C em u%4,5 < 0,5; DARKG acima de 2,9; senão GLASS. Faixa A até 3,95. Depois andares de 3 m, janela em y 0,8–2,2, u%2,6 de 0,35 a 2,25: moldura escuro(C; 0,7) de 0,1 nos lados e embaixo, dentro GLASS3 |
| 18 | IMEC | branco nos 0,8 m de cima, em h 2,85–3,3 e nos brises de h 3,3–3,9 (u%0,7 < 0,18). h < 2,85: base 0,25; em u%5 de 0,45 a 4,55, DARKG acima de 2,5, senão GLASS. Janelas em h 4,2–5,9, u%5 de 0,6 a 4,4: GLASS2, com branco em m%1,3 < 0,06 |
| 19 | Lojas Becker | h 3–4,85: A, com 0,18 m de YEL embaixo. h < 3: base 0,25; janela em u%4 de 0,8 a 3,2, h 0,5–2,6: GLASS, com branco em m%1,2 < 0,06. Acima: janela em h 5,6–7,1, u%3,4 de 1 a 2,2: BKB nos 0,1 de cada lado, dentro GLASS2 |
| 20 | Galo Pneus | h < 2,95, m = u%4,6: RED em m < 0,45; CONC2 em m < 0,85 ou h < 0,15; pneus TIRE em h 0,25–2,3 quando (3,2h)%1 < 0,55 e m%0,5 > 0,08; senão DARK2. h < 5,5: DARK2. Acima, andares de 2,8 m: GLASS em y 0,7–2,1 e u%3,2 de 0,5 a 2,6; CONC2 em y < 0,2 |
| 21 | Fruki | acima de 62% de T: A, com riscos escuro(A; 0,8) em u%0,8 < 0,08. CONC2 até 0,3. h 2,6–3,6: GLASS em u%6 < 5,2. Se loja, GLASS em h < 2,4 e u%9 < 3 |
| 22 | igreja matriz | CONC2 até 0,5; branco nos 0,5 de cima. m = u%4,2: vitral centrado em m = 2,1, meia largura 0,6, de h 1,7 até 0,74·T, com o topo em meio círculo de raio 0,6 (centro 0,55 abaixo do topo): DARK2 em |m − 2,1| < 0,05 ou h%1,2 < 0,1; senão RED quando (inteiro de 1,7·h + inteiro de 4·m) é múltiplo de 3, e GLASS nos demais. Branco em m < 0,3 ou > 3,9 |
| 23 | torre de vidro | h < 3,6: base 0,25; A em u%3,2 < 0,32 ou h > 3,15; DARKG acima de 2,8; branco em (u%3,2)%1,6 < 0,05; senão GLASS2. A em u%22 < 0,7. Andares de 3,4 m: A em y < 0,78 (0,7 nos primeiros 0,07). Montante escuro(C; 0,55) em u%1,6 < 0,07. Reflexo R1 |
| 25 | Unimed | h < 3,2: base 0,25; branco em u%3,5 < 0,35; DARKG acima de 2,8; senão GLASS. Depois células de 1,25 × 1,6 m com moldura branca (0,17 e 0,22). Número da célula = (coluna·7 + linha·13)%29: 3 = UNIRED; múltiplo de 5 = GLASS4; senão GLASS2 acima de 1,1 e UNIGL abaixo |
| 26 | CEAT | últimos 3,4 m: A, com branco nos 0,35 de cima e 0,2 de baixo. h < 3,4: base 0,3; branco em u%3 < 0,2, senão GLASS3, tudo × 0,85. Andares de 3,3 m: janela em y 0,9–2,5, u%3,4 de 0,5 a 2,9: branco à esquerda (até 0,62) e em y > 2,4; DARKG até y 1,3; senão GLASS2. Tijolo: escuro(C; 0,86) quando (inteiro de 3·h + inteiro de 2·u) é múltiplo de 4, senão C |
| 27 | Albert Sabin | h < 3,8: base 0,3; A em u%2,4 < 0,2 ou h > 3,4; senão GLASS. Andares de 3,4 m: A em y < 0,32, u%2,4 < 0,22 ou u%9,6 < 0,5. Reflexo R1 |
| 28 | grade da igreja | CREAM até 0,45; A acima de 1,15 ou em u%0,3 < 0,07; senão C quando o inteiro de 7·u é ímpar e escuro(C; 0,9) quando é par |
| 29 | loja moderna | base 0,3. h < 3,4: DARKG em u%2,6 < 0,12 ou h > 3,25; GLASS2 quando (0,7u + 0,5h)%5 < 1; escuro(GLASS; 0,8) até 0,9; senão GLASS. h < 5,3: A (escuro 0,8 nas bordas de 0,15). Depois andares de 3,2 m: fita GLASS × 0,95 em y 1–2,3 com branco em u%1,5 < 0,08 |
| 30 | estacionamento em andares | h < 3: DARKG se h < 2,6 e u%7 > 0,5, senão C. y = h%3: C em y < 0,7 ou u%7,5 < 0,45. Carros em y < 1,5 e u%5 < 3,6: (inteiro de u/5 + inteiro de h/3) resto 4 → UNIRED, branco, GLASS3, DARKG; tudo × 0,8. Resto HEX2C |

- **FAC-33** Reflexo R1: r = (0,55u + 0,45h)%11; GLASS2 se r < 1,4; GLASS4 se r < 2,2; senão C. Tudo × (0,8 + 0,35·h/T).

## Prédios modernos do centro (estilos 40 a 47)
v = u − u0; W = largura da parede. "canto(k)" = caixaNova e v < k ou v > W − k. sorteio(a, b) = número fixo por célula, em inteiros de 32 bits sem sinal, com a e b truncados: x = (a · 73856093) XOU (b · 19349663); x = (x XOU (x >> 13)) · 1274126177; resultado = x XOU (x >> 16).
- **FAC-35** Topo: os últimos 0,5 m são M_DK (40 e 47) ou branco. Com telhado inclinado S: o corte vai de T a T − S ao longo de v (ao contrário se `inclinacaoInvertida`); acima dele, vazio; 1,1 m abaixo dele, M_DK.
- **FAC-36** Térreo (h < 4,2, menos no 44): base M_DK 0,3; faixa A acima de 3,5; montante M_DK em u%4,8 < 0,28 ou de 2,4 a 2,47. Cada vitrine de 4,8 m é uma de três, por sorteio(u/4,8; 7) resto 3: 0 = WARM2 com expositores A (h 1,2–2,4, u%0,8 < 0,5); 1 = GLASS2; 2 = M_SKY com faixas brancas em (u + h)%3 < 0,8. Acima do térreo, H = h − 4,2.
- **FAC-37**

| Estilo | Receita acima do térreo |
|---|---|
| 40 e 47 | torre escura. M_DK em canto(1,1). Só no 40 e com caixaNova, até h 13: M_DK em h > 11,8, h < 5 ou v < 2,6. Grade M_DK: u%1,5 < 0,1 ou H%1,75 < 0,12. r = (0,5u + 0,42h)%17: r < 2,6 é GLASS2 (40) ou HEX2C2 (47); r < 3,4 é a 4ª cor da paleta; senão a cor número sorteio(u/1,5; H/1,75) resto 5 de M_TEAL (40), ou resto 12 de M_NIGHT (47; acima de 4, use a 1ª). × (0,85 + 0,3·h/T) |
| 41 | A em v < 0,9, com caixaNova. Andares de 3,6: A em y < 0,85 (CONC2 em 0,1). escuro(C; 0,5) em u%1,6 < 0,09 ou y 2,2–2,28. r = (0,5u + 0,4h)%12: GLASS2 < 1,8, GLASS4 < 2,5, senão C. × (0,85 + 0,35·h/T) |
| 42 | andares de 3,1, m = u%7,6. Prumada A de 1,7 m, que começa em v = 0,46·W (ou em m = 3,7 se não for caixaNova). m < 3,6 sacada: branco em y < 0,3; laterais escuro(C; 0,85) de 0,12; guarda-corpo GLASS2 até 1,3, com branco em m%1,15 < 0,05; acima, WARM2 se sorteio(u/7,6; H/3,1) é múltiplo de 5, branco em m%1,7 < 0,08, senão DARKG. Janela em y 0,9–2,35, m 4,6–6,9: branco em m 5,7–5,78, GLASS2 acima de 1,8, senão GLASS. Resto C, com escuro(C; 0,8) em y < 0,08 |
| 45 | aletas A em u%1,25 < 0,26. Andares de 3,5: M_DK em y < 0,22. GLASS2 em (0,45u + 0,5h)%14 < 2; GLASS4 se sorteio(u/1,25; H/3,5) é múltiplo de 9; senão C. × (0,85 + 0,3·h/T) |
| 46 | andares de 3,4, m = u%6. A em y < 0,55; até 1,15, planta se sorteio(u/1,1; H/3,4) resto 5 < 2, na cor sorteio(2u; 3h) resto 3 de M_PLANT; até 1,3, GLASS2 com branco em u%1,4 < 0,05; em m < 1,5, WOODF com WOODD em u%0,4 < 0,06; branco em m%1,5 < 0,08; WARM2 se sorteio(u/6; H/3,4) é múltiplo de 6; senão C |
| 44 | pilotis até 5,2 m: M_GREY acima de 4,4; pilar M_GREY × 0,9 em u%6 < 0,6; CONC até 0,25. Carro: c = u%3 entre 0,35 e 2,7 e h < 1,5: acima de 0,95, M_DK nas pontas (c < 0,8 ou > 2,3); GLASS em h 1–1,4; roda preta em h < 0,45 e c 0,6–1,1 ou 1,9–2,4; senão a cor sorteio(u/3; 3) resto 5 de M_CAR. Fundo HEX2C, e WARM2 em h > 4. Acima: A em canto(1); andares de 3,5 a partir de 5,2 com faixa C em y < 1,45 (CONC2 em 0,12); montante M_DK em u%1,7 < 0,09; GLASS4 em (0,6u + 0,5h)%13 < 2; senão a cor sorteio(u/1,7; andar) resto 3 de M_NIGHT; vidros × 1,15 |

## Hospital Bruno Born (estilo 9)
- **FAC-40** m = u%16, y no andar de 3 m. m < 6: pastilhas de 0,5 m: NAVY quando (inteiro de 2·m + inteiro de 2·y) é ímpar, senão NAVY2.
- **FAC-41** m ≥ 10: janelas de 1,6 m (número wi = 2 em diante). DARKG nos 0,08 da esquerda e em y < 0,12; em y < 0,35 ou > 2,75, GLASS4 acima de 2,1 e GLASS3 abaixo. Dentro: px = (posição − 0,08)/1,52; py = (y − 0,35)/2,4.
- **FAC-42** m entre 6 e 10: branco, com duas janelas (wi 0 e 1) de 1,7 m a cada 1,9, a partir de m = 6,2, em y 0,7–2,5. px e py = posição na janela, de 0 a 1.
- **FAC-43** Fundo da janela: GLASS2 em py > 0,85; senão GLASS3 (m ≥ 10) ou GLASS.
- **FAC-44** Pessoas: número n = ((andar·73 + wi·31 + (inteiro de u/16)·17) · 2654435761, em 32 bits sem sinal) resto 100. Há alguém se n < 38 e o andar vai de 1 a 11. cx = 0,5 + 0,3·sen(7·tempo + n). Na ordem: pano branco em |px − cx| < 0,16 e |py − 0,84| < 0,12; braço na cor da pele de py 0,4 a 0,78, em volta (±0,06) da linha de px 0,5 até cx; cabeça: círculo em (0,5; 0,52) com raio² 0,016, olhos pretos entre 0,01 e 0,05 abaixo do centro e a menos de 0,06 dele; corpo em py < 0,42 e |px − 0,5| < 0,2, cor SHIRT número n resto 5. Pele: SKIN número n resto 4.
