# Telas do campeonato

Cada bloco descreve uma tela pronta, tirada do jogo original. Coordenadas em 512 × 448, origem no canto de cima à esquerda (x, y).

- `T "texto" x,y tamanho cor lado`: texto; `lado` diz a que ponto do texto o x se refere (esq, meio, dir). Tem sombra preta 2 pontos à direita e abaixo, salvo com `sem-sombra`.
- `R x,y LxA cor`: retângulo cheio. `B x,y LxA cor linha N`: só a borda. `F`: fundo na tela inteira. `I desenho em x,y,l,a`: retrato ou ícone. `TAÇA no canto x,y escala N`: taça (TEL-06). `opacidade`: transparência no momento da medida.

Os nomes, tempos e números são exemplos. As regras estão em `spec/11-campeonato-final.md`.

## Menu do campeonato salvo

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO" 256,40 20 #ffd23f meio
TAÇA no canto 232,80 escala 4
T "Campeonato salvo: CAPI · 100cc" 256,150 8 #ffffff meio
T "Próxima: etapa 3 de 4 · CIRCUITO DO TAQUARI" 256,168 7 #cfe0ff meio
T "Você está em 2º com 14 pts" 256,186 7 #9fe8a8 meio
T "▶ CONTINUAR" 256,240 12 #ffd23f meio
T "  NOVO CAMPEONATO" 256,266 12 #ffffff meio
T "  VOLTAR" 256,292 12 #ffffff meio
T "O novo campeonato apaga o salvo" 256,330 7 #b9b3ff meio
```

## Etapa 1, antes da qualificação

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
T "ETAPA 1 DE 4" 256,40 10 #9fe8a8 meio
T "CIRCUITO DO CENTRO" 256,60 13 #ffffff meio
T "Benjamin · Alberto Torres · Bento · Saldanha · Júlio" 256,82 7 #cfe0ff meio
T "PRIMEIRO A QUALIFICAÇÃO: 2 VOLTAS SOZINHO," 256,104 7 #ffffff meio
T "SEM ITENS. ELA SÓ EXISTE NESTA 1ª ETAPA." 256,116 7 #ffffff meio
T "CLASSIFICAÇÃO" 256,148 9 #ffd23f meio
R 86,161 340x20 #3a35a0
R 96,165 10x10 #2f9a4a
T "1º" 118,166 9 #ffd23f esq
T "CAPI (VOCÊ)" 150,166 9 #ffd23f esq
T "0 pts" 420,166 9 #ffffff dir
R 96,187 10x10 #d8402f
T "2º" 118,188 9 #ffffff esq
T "SEU ARNO" 150,188 9 #ffffff esq
T "0 pts" 420,188 9 #ffffff dir
R 96,209 10x10 #e25fa8
T "3º" 118,210 9 #ffffff esq
T "VÓ LURDES" 150,210 9 #ffffff esq
T "0 pts" 420,210 9 #ffffff dir
R 96,231 10x10 #f0c419
T "4º" 118,232 9 #ffffff esq
T "DUDA" 150,232 9 #ffffff esq
T "0 pts" 420,232 9 #ffffff dir
R 96,253 10x10 #2c78d8
T "5º" 118,254 9 #ffffff esq
T "PROF. LIA" 150,254 9 #ffffff esq
T "0 pts" 420,254 9 #ffffff dir
R 96,275 10x10 #f08a12
T "6º" 118,276 9 #ffffff esq
T "JONAS" 150,276 9 #ffffff esq
T "0 pts" 420,276 9 #ffffff dir
R 96,297 10x10 #7a3e14
T "7º" 118,298 9 #ffffff esq
T "TCHÊ" 150,298 9 #ffffff esq
T "0 pts" 420,298 9 #ffffff dir
R 96,319 10x10 #6d7680
T "8º" 118,320 9 #ffffff esq
T "ROBÔ RIO" 150,320 9 #ffffff esq
T "0 pts" 420,320 9 #ffffff dir
T "1º 10 · 2º 7 · 3º 5 · 4º 3 · 5º 2 · 6º 1 · ÚLTIMA ETAPA VALE O DOBRO" 256,350 6 #b9b3ff meio
T "▶ IR PARA A QUALIFICAÇÃO" 256,374 10 #ffd23f meio
T "  SAIR (FICA SALVO)" 256,396 10 #ffffff meio
```

## Etapa 3, grid pela chegada anterior

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
T "ETAPA 3 DE 4" 256,40 10 #9fe8a8 meio
T "CIRCUITO DO TAQUARI" 256,60 13 #ffffff meio
T "Faleiro · Praça da Matriz · Beira do Taquari · Havan · Ponte" 256,82 7 #cfe0ff meio
T "VOCÊ LARGA EM 2º" 256,102 11 #ffd23f meio
T "O GRID É A ORDEM DE CHEGADA DA ETAPA 2" 256,122 7 #ffffff meio
T "CLASSIFICAÇÃO" 256,148 9 #ffd23f meio
R 96,165 10x10 #d8402f
T "1º" 118,166 9 #ffd23f esq
T "SEU ARNO" 150,166 9 #ffffff esq
T "17 pts" 420,166 9 #ffffff dir
R 86,183 340x20 #3a35a0
R 96,187 10x10 #2f9a4a
T "2º" 118,188 9 #ffffff esq
T "CAPI (VOCÊ)" 150,188 9 #ffd23f esq
T "14 pts" 420,188 9 #ffffff dir
R 96,209 10x10 #f0c419
T "3º" 118,210 9 #ffffff esq
T "DUDA" 150,210 9 #ffffff esq
T "10 pts" 420,210 9 #ffffff dir
R 96,231 10x10 #e25fa8
T "4º" 118,232 9 #ffffff esq
T "VÓ LURDES" 150,232 9 #ffffff esq
T "5 pts" 420,232 9 #ffffff dir
R 96,253 10x10 #f08a12
T "5º" 118,254 9 #ffffff esq
T "JONAS" 150,254 9 #ffffff esq
T "4 pts" 420,254 9 #ffffff dir
R 96,275 10x10 #2c78d8
T "6º" 118,276 9 #ffffff esq
T "PROF. LIA" 150,276 9 #ffffff esq
T "3 pts" 420,276 9 #ffffff dir
R 96,297 10x10 #7a3e14
T "7º" 118,298 9 #ffffff esq
T "TCHÊ" 150,298 9 #ffffff esq
T "2 pts" 420,298 9 #ffffff dir
R 96,319 10x10 #6d7680
T "8º" 118,320 9 #ffffff esq
T "ROBÔ RIO" 150,320 9 #ffffff esq
T "0 pts" 420,320 9 #ffffff dir
T "1º 10 · 2º 7 · 3º 5 · 4º 3 · 5º 2 · 6º 1 · ÚLTIMA ETAPA VALE O DOBRO" 256,350 6 #b9b3ff meio
T "▶ LARGAR" 256,374 10 #ffd23f meio
T "  SAIR (FICA SALVO)" 256,396 10 #ffffff meio
```

## Resultado da qualificação

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
T "QUALIFICAÇÃO · CIRCUITO DO CENTRO" 256,38 10 #ffffff meio
T "GRID DE LARGADA" 256,58 9 #9fe8a8 meio
R 66,76 380x24 #3a35a0
R 76,82 12x12 #2f9a4a
T "1º" 98,82 10 #ffd23f esq
T "CAPI (VOCÊ)" 140,82 10 #ffd23f esq
T "0'51"90" 436,82 9 #cfe0ff dir
R 76,110 12x12 #d8402f
T "2º" 98,110 10 #ffffff esq
T "SEU ARNO" 140,110 10 #ffffff esq
T "+0,410" 436,110 9 #cfe0ff dir
R 76,138 12x12 #f0c419
T "3º" 98,138 10 #ffffff esq
T "DUDA" 140,138 10 #ffffff esq
T "+0,502" 436,138 9 #cfe0ff dir
R 76,166 12x12 #e25fa8
T "4º" 98,166 10 #ffffff esq
T "VÓ LURDES" 140,166 10 #ffffff esq
T "+0,800" 436,166 9 #cfe0ff dir
R 76,194 12x12 #2c78d8
T "5º" 98,194 10 #ffffff esq
T "PROF. LIA" 140,194 10 #ffffff esq
T "+1,000" 436,194 9 #cfe0ff dir
R 76,222 12x12 #f08a12
T "6º" 98,222 10 #ffffff esq
T "JONAS" 140,222 10 #ffffff esq
T "+1,110" 436,222 9 #cfe0ff dir
R 76,250 12x12 #7a3e14
T "7º" 98,250 10 #ffffff esq
T "TCHÊ" 140,250 10 #ffffff esq
T "+1,300" 436,250 9 #cfe0ff dir
R 76,278 12x12 #6d7680
T "8º" 98,278 10 #ffffff esq
T "ROBÔ RIO" 140,278 10 #ffffff esq
T "+1,540" 436,278 9 #cfe0ff dir
T "POLE POSITION!" 256,316 12 #ffd23f meio
T "▶ LARGAR" 256,374 10 #ffd23f meio
T "  SAIR (FICA SALVO)" 256,396 10 #ffffff meio
```

## Classificação depois da etapa 2

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
T "CLASSIFICAÇÃO APÓS A ETAPA 2 DE 4" 256,40 9 #ffffff meio
R 96,69 10x10 #d8402f
T "1º" 118,70 9 #ffd23f esq
T "SEU ARNO" 150,70 9 #ffffff esq
T "+10" 360,70 8 #9fe8a8 dir
T "17 pts" 420,70 9 #ffffff dir
R 86,87 340x20 #3a35a0
R 96,91 10x10 #2f9a4a
T "2º" 118,92 9 #ffffff esq
T "CAPI (VOCÊ)" 150,92 9 #ffd23f esq
T "+7" 360,92 8 #9fe8a8 dir
T "14 pts" 420,92 9 #ffffff dir
R 96,113 10x10 #f0c419
T "3º" 118,114 9 #ffffff esq
T "DUDA" 150,114 9 #ffffff esq
T "+5" 360,114 8 #9fe8a8 dir
T "10 pts" 420,114 9 #ffffff dir
R 96,135 10x10 #e25fa8
T "4º" 118,136 9 #ffffff esq
T "VÓ LURDES" 150,136 9 #ffffff esq
T "+2" 360,136 8 #9fe8a8 dir
T "5 pts" 420,136 9 #ffffff dir
R 96,157 10x10 #f08a12
T "5º" 118,158 9 #ffffff esq
T "JONAS" 150,158 9 #ffffff esq
T "+3" 360,158 8 #9fe8a8 dir
T "4 pts" 420,158 9 #ffffff dir
R 96,179 10x10 #2c78d8
T "6º" 118,180 9 #ffffff esq
T "PROF. LIA" 150,180 9 #ffffff esq
T "+1" 360,180 8 #9fe8a8 dir
T "3 pts" 420,180 9 #ffffff dir
R 96,201 10x10 #7a3e14
T "7º" 118,202 9 #ffffff esq
T "TCHÊ" 150,202 9 #ffffff esq
T "2 pts" 420,202 9 #ffffff dir
R 96,223 10x10 #6d7680
T "8º" 118,224 9 #ffffff esq
T "ROBÔ RIO" 150,224 9 #ffffff esq
T "0 pts" 420,224 9 #ffffff dir
T "▶ PRÓXIMA ETAPA" 256,374 10 #ffd23f meio
T "  SAIR (FICA SALVO)" 256,396 10 #ffffff meio
```

## Final: jogador não é o campeão

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
TAÇA no canto 232,40 escala 4
T "CAMPEÃO: SEU ARNO" 256,104 13 #ffd23f meio
T "Você terminou em 2º lugar" 256,128 8 #ffffff meio
R 96,149 10x10 #d8402f
T "1º" 118,150 9 #ffd23f esq
T "SEU ARNO" 150,150 9 #ffffff esq
T "17 pts" 420,150 9 #ffffff dir
R 86,167 340x20 #3a35a0
R 96,171 10x10 #2f9a4a
T "2º" 118,172 9 #ffffff esq
T "CAPI (VOCÊ)" 150,172 9 #ffd23f esq
T "14 pts" 420,172 9 #ffffff dir
R 96,193 10x10 #f0c419
T "3º" 118,194 9 #ffffff esq
T "DUDA" 150,194 9 #ffffff esq
T "10 pts" 420,194 9 #ffffff dir
R 96,215 10x10 #e25fa8
T "4º" 118,216 9 #ffffff esq
T "VÓ LURDES" 150,216 9 #ffffff esq
T "5 pts" 420,216 9 #ffffff dir
R 96,237 10x10 #f08a12
T "5º" 118,238 9 #ffffff esq
T "JONAS" 150,238 9 #ffffff esq
T "4 pts" 420,238 9 #ffffff dir
R 96,259 10x10 #2c78d8
T "6º" 118,260 9 #ffffff esq
T "PROF. LIA" 150,260 9 #ffffff esq
T "3 pts" 420,260 9 #ffffff dir
R 96,281 10x10 #7a3e14
T "7º" 118,282 9 #ffffff esq
T "TCHÊ" 150,282 9 #ffffff esq
T "2 pts" 420,282 9 #ffffff dir
R 96,303 10x10 #6d7680
T "8º" 118,304 9 #ffffff esq
T "ROBÔ RIO" 150,304 9 #ffffff esq
T "0 pts" 420,304 9 #ffffff dir
T "▶ VOLTAR AO INÍCIO" 256,374 10 #ffd23f meio
T "  VER A FESTA DE NOVO" 256,396 10 #ffffff meio
```

## Final: jogador campeão (sem os papéis picados)

```
F fundo de listras de 16 de altura, cores alternadas #1c1a52 e #18164a
T "CAMPEONATO · 100cc" 256,14 12 #ffd23f meio
TAÇA no canto 232,40 escala 4
T "VOCÊ É O CAMPEÃO!" 256,104 16 #ffd23f meio
R 86,145 340x20 #3a35a0
R 96,149 10x10 #2f9a4a
T "1º" 118,150 9 #ffd23f esq
T "CAPI (VOCÊ)" 150,150 9 #ffd23f esq
T "30 pts" 420,150 9 #ffffff dir
R 96,171 10x10 #d8402f
T "2º" 118,172 9 #ffffff esq
T "SEU ARNO" 150,172 9 #ffffff esq
T "17 pts" 420,172 9 #ffffff dir
R 96,193 10x10 #f0c419
T "3º" 118,194 9 #ffffff esq
T "DUDA" 150,194 9 #ffffff esq
T "10 pts" 420,194 9 #ffffff dir
R 96,215 10x10 #e25fa8
T "4º" 118,216 9 #ffffff esq
T "VÓ LURDES" 150,216 9 #ffffff esq
T "5 pts" 420,216 9 #ffffff dir
R 96,237 10x10 #f08a12
T "5º" 118,238 9 #ffffff esq
T "JONAS" 150,238 9 #ffffff esq
T "4 pts" 420,238 9 #ffffff dir
R 96,259 10x10 #2c78d8
T "6º" 118,260 9 #ffffff esq
T "PROF. LIA" 150,260 9 #ffffff esq
T "3 pts" 420,260 9 #ffffff dir
R 96,281 10x10 #7a3e14
T "7º" 118,282 9 #ffffff esq
T "TCHÊ" 150,282 9 #ffffff esq
T "2 pts" 420,282 9 #ffffff dir
R 96,303 10x10 #6d7680
T "8º" 118,304 9 #ffffff esq
T "ROBÔ RIO" 150,304 9 #ffffff esq
T "0 pts" 420,304 9 #ffffff dir
T "▶ VOLTAR AO INÍCIO" 256,374 10 #ffd23f meio
T "  VER A FESTA DE NOVO" 256,396 10 #ffffff meio
R 13,142 4x4 #ff3b30
R 389.1,120.5 4x4 #ffd23f
R 250.8,206.9 4x4 #34c759
R 121.8,293.4 4x4 #1f8fff
R 5.3,379.8 4x4 #ff7ad9
R 405,358.3 4x4 #ff3b30
R 284.7,444.7 4x4 #ffd23f
R 151.6,61.2 4x4 #34c759
R 12.6,147.6 4x4 #1f8fff
R 392.1,126.1 4x4 #ff7ad9
R 272.5,212.5 4x4 #ff3b30
R 160.3,299 4x4 #ffd23f
R 43.2,385.4 4x4 #34c759
R 425.6,363.9 4x4 #1f8fff
R 287,450.4 4x4 #ff7ad9
R 151.6,66.8 4x4 #ff3b30
R 28.4,153.3 4x4 #ffd23f
R 427.2,131.7 4x4 #34c759
R 312.7,218.2 4x4 #1f8fff
R 186.8,304.6 4x4 #ff7ad9
R 49.7,391.1 4x4 #ff3b30
R 424.1,369.5 4x4 #ffd23f
R 297.1,456 4x4 #34c759
R 182,72.4 4x4 #1f8fff
R 69.2,158.9 4x4 #ff7ad9
R 459,137.3 4x4 #ff3b30
R 324.4,223.8 4x4 #ffd23f
R 185.6,310.2 4x4 #34c759
R 54.9,396.7 4x4 #1f8fff
R 449,375.2 4x4 #ff7ad9
R 336.9,-8.4 4x4 #ff3b30
R 218.2,78.1 4x4 #ffd23f
R 86.6,164.5 4x4 #34c759
R 459.7,143 4x4 #1f8fff
R 325.8,229.4 4x4 #ff7ad9
R 204.5,315.9 4x4 #ff3b30
R 92,402.3 4x4 #ffd23f
R 488.2,380.8 4x4 #34c759
R 360.3,-2.8 4x4 #1f8fff
R 222.3,83.7 4x4 #ff7ad9
R 85.8,170.1 4x4 #ff3b30
R 472.7,148.6 4x4 #ffd23f
R 358.8,235.1 4x4 #34c759
R 245.2,321.5 4x4 #1f8fff
R 121,408 4x4 #ff7ad9
R 497,386.4 4x4 #ff3b30
R 358.8,2.9 4x4 #ffd23f
R 230,89.3 4x4 #34c759
R 113.6,175.8 4x4 #1f8fff
R 1.3,154.2 4x4 #ff7ad9
R 392.8,240.7 4x4 #ff3b30
R 259.5,327.1 4x4 #ffd23f
R 120.6,413.6 4x4 #34c759
R -11.7,30 4x4 #1f8fff
R 380.8,8.5 4x4 #ff7ad9
R 268.6,94.9 4x4 #ff3b30
R 151.4,181.4 4x4 #ffd23f
R 21.5,267.9 4x4 #34c759
R 394.9,246.3 4x4 #1f8fff
R 259.7,332.8 4x4 #ff7ad9
R 136.7,419.2 4x4 #ff3b30
R 23.6,35.7 4x4 #ffd23f
R 421,14.1 4x4 #34c759
R 294.8,100.6 4x4 #1f8fff
R 157.6,187 4x4 #ff7ad9
R 20.1,273.5 4x4 #ff3b30
R 405.3,251.9 4x4 #ffd23f
R 290.4,338.4 4x4 #34c759
R 177.5,424.8 4x4 #1f8fff
R 55.1,41.3 4x4 #ff7ad9
R 432.3,19.8 4x4 #ff3b30
R 293.5,106.2 4x4 #ffd23f
R 163.1,192.7 4x4 #34c759
R 45.3,279.1 4x4 #1f8fff
R 445.2,257.6 4x4 #ff7ad9
R 326.3,344 4x4 #ff3b30
R 194.6,430.5 4x4 #ffd23f
R 55.6,46.9 4x4 #34c759
R 433.9,25.4 4x4 #1f8fff
R 312.8,111.8 4x4 #ff7ad9
R 200.3,198.3 4x4 #ff3b30
R 84.4,284.7 4x4 #ffd23f
R 468.2,263.2 4x4 #34c759
R 330.2,349.6 4x4 #1f8fff
R 193.8,436.1 4x4 #ff7ad9
R 69,52.6 4x4 #ff3b30
R 467.2,31 4x4 #ffd23f
R 353.5,117.5 4x4 #34c759
R 229.1,203.9 4x4 #1f8fff
R 92.9,290.4 4x4 #ff7ad9
R 466.7,268.8 4x4 #ff3b30
R 338.2,355.3 4x4 #ffd23f
R 222,441.7 4x4 #34c759
R 109.6,58.2 4x4 #1f8fff
R 500.9,36.6 4x4 #ff7ad9
R 367.4,123.1 4x4 #ff3b30
R 228.5,209.5 4x4 #ffd23f
R 96.4,296 4x4 #34c759
R 489.2,274.5 4x4 #1f8fff
R 377,360.9 4x4 #ff7ad9
R 259.6,447.4 4x4 #ff3b30
R 129.5,63.8 4x4 #ffd23f
R 502.8,42.3 4x4 #34c759
R 367.7,128.7 4x4 #1f8fff
R 244.9,215.2 4x4 #ff7ad9
R 132,301.6 4x4 #ff3b30
R 17.2,388.1 4x4 #ffd23f
R 402.8,366.5 4x4 #34c759
R 265.5,453 4x4 #1f8fff
R 128.1,69.4 4x4 #ff7ad9
R 1.6,155.9 4x4 #ff3b30
R 398.7,134.3 4x4 #ffd23f
R 285.8,220.8 4x4 #34c759
R 163.2,307.3 4x4 #1f8fff
R 28.1,393.7 4x4 #ff7ad9
R 401.5,372.2 4x4 #ff3b30
R 271.2,-11.4 4x4 #ffd23f
R 153.7,75.1 4x4 #34c759
R 41.6,161.5 4x4 #1f8fff
R 434.5,140 4x4 #ff7ad9
```

## Aviso de espera do clipe (metade)

```
F tela inteira de y 0 até 448 #16143a
TAÇA no canto 232,120 escala 4
T "MONTANDO O SEU CLIPE..." 256,220 12 #ffd23f meio
R 136,252 240x10 #2a2766
R 136,252 120x10 #ffd23f
```
