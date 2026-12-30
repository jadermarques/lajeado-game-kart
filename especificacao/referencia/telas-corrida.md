# Telas da corrida

Cada bloco descreve uma tela pronta, tirada do jogo original. Coordenadas em 512 × 448, origem no canto de cima à esquerda (x, y).

- `T "texto" x,y tamanho cor lado`: texto; `lado` diz a que ponto do texto o x se refere (esq, meio, dir). Tem sombra preta 2 pontos à direita e abaixo, salvo com `sem-sombra`.
- `R x,y LxA cor`: retângulo cheio. `B x,y LxA cor linha N`: só a borda. `F`: fundo na tela inteira. `I desenho em x,y,l,a`: retrato ou ícone. `TAÇA no canto x,y escala N`: taça (TEL-06). `opacidade`: transparência no momento da medida.

Os nomes, tempos e números são exemplos. As regras estão em `spec/13-hud.md`.

## Corrida: painel normal

```
T "VOLTA 2/3" 14,12 16 #ffd23f esq
T "1'15"40" 14,36 16 #ffffff esq
T "REC 2'42"90" 16,58 8 #ffd23f esq
R 420,10 72x72 rgba(0,0,0,0.55)
B 422,12 68x68 #ffd23f linha 4
T "2º" 18,370 52 #ff9a3c esq
T "108 km/h" 150,416 12 #ffffff esq
R 410.2,324.3 8x3 #ffffff
R 406.1,312.4 8x8 #000000
R 407.1,313.4 6x6 #6d7680
R 407.4,313.2 8x8 #000000
R 408.4,314.2 6x6 #7a3e14
R 407.1,314.7 8x8 #000000
R 408.1,315.7 6x6 #f08a12
R 408.4,315.5 8x8 #000000
R 409.4,316.5 6x6 #2f9a4a
B 407.4,314.5 10x10 #ffffff linha 2
R 408,317 8x8 #000000
R 409,318 6x6 #2c78d8
R 409.3,317.8 8x8 #000000
R 410.3,318.8 6x6 #f0c419
R 408.9,319.3 8x8 #000000
R 409.9,320.3 6x6 #e25fa8
R 410.2,320.1 8x8 #000000
R 411.2,321.1 6x6 #d8402f
R 180,6 232x24 #ffffff
R 183,9 226x18 #14713a
T "AV. BENJAMIN CONSTANT" 296,13 10 #ffffff meio sem-sombra
```

## Corrida: item, derrapagem e mensagem

```
(mais tudo do painel normal, com os valores do momento)
T "VOLTA 3/3" 14,12 16 #ffd23f esq
I desenho em 432,22,48,48
R 150,398 104x12 #000000
R 152,400 70x8 #5fd2ff
T "VOLTA FINAL!" 256,150 24 #ffd23f meio
```

## Corrida: telinha das parciais

```
(mais tudo do painel normal, com os valores do momento)
R 8,120 158x206 rgba(8,10,40,0.42)
B 9,121 156x204 rgba(255,210,63,0.7) linha 2
T "PARCIAL 1/4 · V2" 87,127 7 #ffd23f meio sem-sombra
T "1º ESTÁ 2,8s À FRENTE" 87,142 6 #ffffff meio sem-sombra
R 35,159 5x7 #d8402f
T "1º" 15,158 7 #cfe0ff esq
T "SEU ARNO" 43,158 7 #ffffff esq
T "-2,8s" 160,158 7 #ff9a3c dir
R 35,178 5x7 #e25fa8
T "2º" 15,177 7 #cfe0ff esq
T "VÓ LURDES" 43,177 7 #ffffff esq
T "-2,1s" 160,177 7 #ff9a3c dir
R 35,197 5x7 #f0c419
T "3º" 15,196 7 #cfe0ff esq
T "DUDA" 43,196 7 #ffffff esq
T "-1,4s" 160,196 7 #ff9a3c dir
R 35,216 5x7 #2c78d8
T "4º" 15,215 7 #cfe0ff esq
T "PROF. LIA" 43,215 7 #ffffff esq
T "-0,7s" 160,215 7 #ff9a3c dir
R 11,229 152x19 rgba(255,210,63,0.3)
R 35,235 5x7 #2f9a4a
T "5º" 15,234 7 #ffd23f esq
T "PILOTO 1" 43,234 7 #ffd23f esq
R 35,254 5x7 #f08a12
T "6º" 15,253 7 #cfe0ff esq
T "JONAS" 43,253 7 #ffffff esq
T "+0,7s" 160,253 7 #7ee08a dir
R 35,273 5x7 #7a3e14
T "7º" 15,272 7 #cfe0ff esq
T "TCHÊ" 43,272 7 #ffffff esq
T "+1,4s" 160,272 7 #7ee08a dir
R 35,292 5x7 #6d7680
T "8º" 15,291 7 #cfe0ff esq
T "ROBÔ RIO" 43,291 7 #ffffff esq
T "+2,1s" 160,291 7 #7ee08a dir
T "- à frente  + atrás" 87,313 6 #9a96c6 meio sem-sombra
```

## Corrida: indicador de vácuo, NO VÁCUO

```
(mais tudo do painel normal, com os valores do momento)
R 262,402 140x40 rgba(8,10,40,0.45) opacidade 0.99
B 263,403 138x38 #5fe07a linha 2
R 267,406 30x32 rgba(255,255,255,0.08) opacidade 0.99
R 278,418.8 11.3x16.8 rgba(95,224,122,0.35) opacidade 0.99
R 280,434 4x4 #ffffff opacidade 0.99
R 281.7,426.4 4x4 #2c78d8 opacidade 0.99
T "NO VÁCUO" 304,408 7 #5fe07a esq opacidade 0.99
R 304,427 90x8 rgba(0,0,0,0.5) opacidade 0.99
R 305,428 55x6 #ffd23f opacidade 0.99
```

## Corrida: indicador de vácuo, VÁCUO EM VOCÊ

```
(mais tudo do painel normal, com os valores do momento)
R 262,402 140x40 rgba(8,10,40,0.45) opacidade 0.99
B 263,403 138x38 #ff7a3c linha 2
R 267,406 30x32 rgba(255,255,255,0.08) opacidade 0.99
R 276.3,413.2 11.3x22.4 rgba(255,122,60,0.4) opacidade 0.99
R 280,407 4x4 #ffffff opacidade 0.99
R 278.3,419.8 4x4 #2c78d8 opacidade 0.99
T "VÁCUO EM VOCÊ" 304,408 7 #ff7a3c esq opacidade 0.99
T "DESVIE À DIR." 304,427 6 #ffd0b8 esq sem-sombra opacidade 0.99
```

## Contagem da largada (3)

```
(mais tudo do painel normal, com os valores do momento)
T "3" 256,170 40 #ffffff meio
```

## Qualificação

```
(mais tudo do painel normal, com os valores do momento)
T "QUALI · VOLTA 2/3" 14,12 12 #ffd23f esq
T "MELHOR VOLTA" 18,350 8 #9fe8a8 esq
T "0'52"40" 18,364 14 #ffffff esq
T "VOLTA ATUAL 0'15"40" 18,388 8 #cfe0ff esq
```

## Kart parado (aviso)

```
(mais tudo do painel normal, com os valores do momento)
R 96,206 320x52 rgba(120,0,0,0.78)
T "KART PARADO!" 256,212 14 #ffd23f meio
T "DESCLASSIFICAÇÃO EM 50 s" 256,236 10 #ffffff meio
```

## Pausa na corrida avulsa

```
(mais tudo do painel normal, com os valores do momento)
F tela inteira de y 0 até 448 rgba(0,0,0,0.6)
T "PAUSA" 256,190 28 #ffd23f meio
T "P para voltar · Esc para o menu" 256,240 10 #ffffff meio
T "R volta ao início a corrida" 256,264 10 #ffd23f meio
```

## Contramão

```
(mais tudo do painel normal, com os valores do momento)
T "CONTRAMÃO!" 256,190 22 #ff4a3a meio
```

## Resultado da corrida avulsa

```
R 40,30 432x388 rgba(10,8,40,0.82)
B 40,30 432x388 #ffd23f linha 4
T "RESULTADO · 100cc" 256,46 14 #ffd23f meio
R 66,80 14x14 #f0c419
T "1º" 92,80 12 #ffd23f esq
T "DUDA" 140,80 12 #ffffff esq
T "2'41"22" 440,80 10 #cfe0ff dir
R 56,104 400x26 #3a35a0
R 66,110 14x14 #2f9a4a
T "2º" 92,110 12 #ffffff esq
T "CAPI" 140,110 12 #ffffff esq
T "2'42"90" 440,110 10 #cfe0ff dir
R 66,140 14x14 #d8402f
T "3º" 92,140 12 #ffffff esq
T "SEU ARNO" 140,140 12 #ffffff esq
T "+42 m" 440,140 10 #cfe0ff dir
R 66,170 14x14 #7a3e14
T "4º" 92,170 12 #ffffff esq
T "TCHÊ" 140,170 12 #ffffff esq
T "+55 m" 440,170 10 #cfe0ff dir
R 66,200 14x14 #f08a12
T "5º" 92,200 12 #ffffff esq
T "JONAS" 140,200 12 #ffffff esq
T "+70 m" 440,200 10 #cfe0ff dir
R 66,230 14x14 #2c78d8
T "6º" 92,230 12 #ffffff esq
T "PROF. LIA" 140,230 12 #ffffff esq
T "+88 m" 440,230 10 #cfe0ff dir
R 66,260 14x14 #e25fa8
T "7º" 92,260 12 #ffffff esq
T "VÓ LURDES" 140,260 12 #ffffff esq
T "+103 m" 440,260 10 #cfe0ff dir
R 66,290 14x14 #6d7680
T "--" 92,290 12 #ffffff esq
T "ROBÔ RIO" 140,290 12 #ffffff esq
T "DESCLASSIF." 440,290 10 #ff7a6a dir
T "Suas voltas: 0'55"10  0'53"20  0'54"60" 256,330 8 #ffffff meio
T "Recorde: 2'42"90  ·  volta 0'52"30" 256,348 8 #9fe8a8 meio
T "▶ CORRER DE NOVO" 256,374 10 #ffd23f meio
T "  TROCAR PILOTO" 256,394 10 #ffffff meio
```

## Resultado no campeonato

```
R 40,30 432x388 rgba(10,8,40,0.82)
B 40,30 432x388 #ffd23f linha 4
T "ETAPA 2 · 100cc" 256,46 14 #ffd23f meio
R 66,80 14x14 #f0c419
T "1º" 92,80 12 #ffd23f esq
T "DUDA" 140,80 12 #ffffff esq
T "2'41"22" 380,80 10 #cfe0ff dir
T "+10" 440,80 10 #9fe8a8 dir
R 56,104 400x26 #3a35a0
R 66,110 14x14 #2f9a4a
T "2º" 92,110 12 #ffffff esq
T "CAPI" 140,110 12 #ffffff esq
T "2'42"90" 380,110 10 #cfe0ff dir
T "+7" 440,110 10 #9fe8a8 dir
R 66,140 14x14 #d8402f
T "3º" 92,140 12 #ffffff esq
T "SEU ARNO" 140,140 12 #ffffff esq
T "+42 m" 380,140 10 #cfe0ff dir
T "+5" 440,140 10 #9fe8a8 dir
R 66,170 14x14 #7a3e14
T "4º" 92,170 12 #ffffff esq
T "TCHÊ" 140,170 12 #ffffff esq
T "+55 m" 380,170 10 #cfe0ff dir
T "+3" 440,170 10 #9fe8a8 dir
R 66,200 14x14 #f08a12
T "5º" 92,200 12 #ffffff esq
T "JONAS" 140,200 12 #ffffff esq
T "+70 m" 380,200 10 #cfe0ff dir
T "+2" 440,200 10 #9fe8a8 dir
R 66,230 14x14 #2c78d8
T "6º" 92,230 12 #ffffff esq
T "PROF. LIA" 140,230 12 #ffffff esq
T "+88 m" 380,230 10 #cfe0ff dir
T "+1" 440,230 10 #9fe8a8 dir
R 66,260 14x14 #e25fa8
T "7º" 92,260 12 #ffffff esq
T "VÓ LURDES" 140,260 12 #ffffff esq
T "+103 m" 380,260 10 #cfe0ff dir
T "0" 440,260 10 #6a6696 dir
R 66,290 14x14 #6d7680
T "--" 92,290 12 #ffffff esq
T "ROBÔ RIO" 140,290 12 #ffffff esq
T "DESCLASSIF." 380,290 10 #ff7a6a dir
T "0" 440,290 10 #6a6696 dir
T "Suas voltas: 0'55"10  0'53"20  0'54"60" 256,330 8 #ffffff meio
T "Recorde: 2'42"90  ·  volta 0'52"30" 256,348 8 #9fe8a8 meio
T "▶ VER A CLASSIFICAÇÃO" 256,374 10 #ffd23f meio
```
