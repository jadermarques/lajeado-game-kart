# Telas de menu

Cada bloco descreve uma tela pronta, tirada do jogo original. Coordenadas em 512 × 448, origem no canto de cima à esquerda (x, y).

- `T "texto" x,y tamanho cor lado`: texto; `lado` diz a que ponto do texto o x se refere (esq, meio, dir). Tem sombra preta 2 pontos à direita e abaixo, salvo com `sem-sombra`.
- `R x,y LxA cor`: retângulo cheio. `B x,y LxA cor linha N`: só a borda. `F`: fundo na tela inteira. `I desenho em x,y,l,a`: retrato ou ícone. `TAÇA no canto x,y escala N`: taça (TEL-06). `opacidade`: transparência no momento da medida.

Os nomes, tempos e números são exemplos. As regras estão em `spec/12-telas-menus.md`.

## Abertura (CORRIDA AVULSA escolhida)

```
F tela inteira de y 0 até 448 #1d1b4a
I desenho em 0,0,512,448
F tela inteira de y 0 até 448 rgba(15,12,50,0.55)
T "LAJEADO BIT" 256,40 26 #ffd23f meio
T "KART" 256,76 38 #ff5a4a meio
R 86,164 340x176 rgba(13,11,42,0.92)
B 86,164 340x176 #ffd23f linha 3
T "COMO VOCÊ QUER JOGAR?" 256,174 10 #ffd23f meio
R 96,192 320x30 #3a35a0
T "▶ CORRIDA AVULSA" 256,198 11 #ffd23f meio
T "Você escolhe o circuito e corre contra o computador" 256,212 6 #cfe0ff meio
T "CAMPEONATO" 256,232 11 #ffffff meio
T "Os 4 circuitos em ordem, com qualificação e pontos" 256,246 6 #8f8cc8 meio
T "ONLINE" 256,266 11 #ffffff meio
T "Corra com um amigo pela internet" 256,280 6 #8f8cc8 meio
T "TELA:" 150,304 9 #cfe0ff meio
T "PC" 232,304 9 #ffd23f meio
T "TV" 302,304 9 #7a78b8 meio
T "CELULAR" 372,304 9 #7a78b8 meio
T "↑ ↓ ESCOLHE · ENTER CONFIRMA" 256,348 7 #cfe0ff meio
T "T RECORDES · F TELA CHEIA · C CONTROLES · Q QUALIDADE ALTA (AUTO)" 256,416 6 #b9b3ff meio
T "v0.24.0" 504,434 6 rgba(207,224,255,0.55) dir sem-sombra
```

## Abertura (TELA escolhida)

```
F tela inteira de y 0 até 448 #1d1b4a
I desenho em 0,0,512,448
F tela inteira de y 0 até 448 rgba(15,12,50,0.55)
T "LAJEADO BIT" 256,40 26 #ffd23f meio
T "KART" 256,76 38 #ff5a4a meio
R 86,164 340x176 rgba(13,11,42,0.92)
B 86,164 340x176 #ffd23f linha 3
T "COMO VOCÊ QUER JOGAR?" 256,174 10 #ffd23f meio
T "CORRIDA AVULSA" 256,198 11 #ffffff meio
T "Você escolhe o circuito e corre contra o computador" 256,212 6 #8f8cc8 meio
T "CAMPEONATO" 256,232 11 #ffffff meio
T "Os 4 circuitos em ordem, com qualificação e pontos" 256,246 6 #8f8cc8 meio
T "ONLINE" 256,266 11 #ffffff meio
T "Corra com um amigo pela internet" 256,280 6 #8f8cc8 meio
R 96,294 320x30 #3a35a0
T "▶ TELA:" 150,304 9 #ffd23f meio
T "PC" 232,304 9 #ffd23f meio
T "TV" 302,304 9 #7a78b8 meio
T "CELULAR" 372,304 9 #7a78b8 meio
T "← → troca" 256,316 6 #cfe0ff meio
T "↑ ↓ ESCOLHE · ENTER CONFIRMA" 256,348 7 #cfe0ff meio
T "T RECORDES · F TELA CHEIA · C CONTROLES · Q QUALIDADE ALTA (AUTO)" 256,416 6 #b9b3ff meio
T "v0.24.0" 504,434 6 rgba(207,224,255,0.55) dir sem-sombra
```

## Cilindrada (corrida avulsa)

```
F tela inteira de y 0 até 448 #1d1b4a
I desenho em 0,0,512,448
F tela inteira de y 0 até 448 rgba(15,12,50,0.55)
T "LAJEADO BIT" 256,40 26 #ffd23f meio
T "KART" 256,76 38 #ff5a4a meio
R 86,150 340x170 rgba(13,11,42,0.92)
B 86,150 340x170 #ffd23f linha 3
T "CORRIDA AVULSA · CILINDRADA" 256,162 10 #ffd23f meio
T "50cc · FÁCIL" 256,190 12 #ffffff meio
T "até ~79 km/h no centro, mais nas avenidas" 256,205 6 #8f8cc8 meio
R 96,222 320x32 #3a35a0
T "▶ 100cc · MÉDIO" 256,228 12 #ffd23f meio
T "até ~114 km/h no centro, mais nas avenidas" 256,243 6 #cfe0ff meio
T "150cc · DIFÍCIL" 256,266 12 #ffffff meio
T "até ~137 km/h no centro, mais nas avenidas" 256,281 6 #8f8cc8 meio
T "↑ ↓ ESCOLHE · ENTER CONFIRMA · ESC VOLTA" 256,334 7 #cfe0ff meio
T "v0.24.0" 504,434 6 rgba(207,224,255,0.55) dir sem-sombra
```

## Circuito (1º)

```
F tela inteira de y 0 até 448 #1d1b4a
I desenho em 0,0,512,448
F tela inteira de y 0 até 448 rgba(15,12,50,0.55)
T "LAJEADO BIT" 256,40 26 #ffd23f meio
T "KART" 256,76 38 #ff5a4a meio
R 40,150 432x120 rgba(10,8,40,0.8)
B 40,150 432x120 #ffd23f linha 3
T "CORRIDA AVULSA · ESCOLHA O CIRCUITO  1/4" 256,162 8 #ffd23f meio
T "◀ CIRCUITO DO CENTRO ▶" 256,186 13 #ffffff meio
T "Benjamin · Alberto Torres · Bento · Saldanha · Júlio" 256,214 7 #cfe0ff meio
T "1,5 km por volta · 3 voltas" 256,238 8 #9fe8a8 meio
T "ENTER PARA ESCOLHER O PILOTO" 256,300 12 #ffffff meio
T "100cc · MÉDIO · ← → troca o circuito · Esc volta" 256,340 8 #cfe0ff meio
T "v0.24.0" 504,434 6 rgba(207,224,255,0.55) dir sem-sombra
```

## Escolha do piloto (corrida avulsa)

```
F fundo de listras de 16 de altura, cores alternadas #27237a e #211d62
T "ESCOLHA O PILOTO" 256,16 16 #ffd23f meio
R 20,50 112x138 #ffd23f
R 24,54 104x130 #3a35a0
I desenho em 28,58,96,80
T "CAPI" 76,144 8 #ffd23f meio
T "Capivara do" 76,160 6 #bfc4ff meio sem-sombra
T "Taquari" 76,170 6 #bfc4ff meio sem-sombra
R 140,50 112x138 #0f0d33
R 144,54 104x130 #181550
I desenho em 148,58,96,80
T "SEU ARNO" 196,144 8 #ffffff meio
T "Colono do" 196,160 6 #bfc4ff meio sem-sombra
T "interior" 196,170 6 #bfc4ff meio sem-sombra
R 260,50 112x138 #0f0d33
R 264,54 104x130 #181550
I desenho em 268,58,96,80
T "VÓ LURDES" 316,144 8 #ffffff meio
T "Vó da cuca" 316,160 6 #bfc4ff meio sem-sombra
T "" 316,170 6 #bfc4ff meio sem-sombra
R 380,50 112x138 #0f0d33
R 384,54 104x130 #181550
I desenho em 388,58,96,80
T "DUDA" 436,144 8 #ffffff meio
T "Bombeira" 436,160 6 #bfc4ff meio sem-sombra
T "voluntária" 436,170 6 #bfc4ff meio sem-sombra
R 20,200 112x138 #0f0d33
R 24,204 104x130 #181550
I desenho em 28,208,96,80
T "PROF. LIA" 76,294 8 #ffffff meio
T "Professora da" 76,310 6 #bfc4ff meio sem-sombra
T "universidade" 76,320 6 #bfc4ff meio sem-sombra
R 140,200 112x138 #0f0d33
R 144,204 104x130 #181550
I desenho em 148,208,96,80
T "JONAS" 196,294 8 #ffffff meio
T "Padeiro do" 196,310 6 #bfc4ff meio sem-sombra
T "centro" 196,320 6 #bfc4ff meio sem-sombra
R 260,200 112x138 #0f0d33
R 264,204 104x130 #181550
I desenho em 268,208,96,80
T "TCHÊ" 316,294 8 #ffffff meio
T "Gaúcho de" 316,310 6 #bfc4ff meio sem-sombra
T "bombacha" 316,320 6 #bfc4ff meio sem-sombra
R 380,200 112x138 #0f0d33
R 384,204 104x130 #181550
I desenho em 388,208,96,80
T "ROBÔ RIO" 436,294 8 #ffffff meio
T "Robô medidor do" 436,310 6 #bfc4ff meio sem-sombra
T "rio" 436,320 6 #bfc4ff meio sem-sombra
T "CILINDRADA: 100cc · MÉDIO" 256,362 12 #ffffff meio
T "Escolhida antes · Esc volta para trocar" 256,384 8 #bfc4ff meio
T "Melhor volta: --" 256,404 8 #9fe8a8 meio
T "ENTER para correr · Esc volta" 256,424 10 #ffd23f meio
```

## Controles

```
F tela inteira de y 0 até 448 #16143a
T "CONTROLES" 256,26 22 #ffd23f meio
T "CONTROLE: CONTROLE SEM FIO" 256,66 7 #9fe8a8 meio
R 56,96 400x30 rgba(10,8,40,0.6)
T "ACELERAR" 70,104 9 #ffffff esq
T "X" 442,104 9 #8fe0ff dir
R 56,136 400x30 rgba(255,210,63,0.18)
B 56,136 400x30 #ffd23f linha 2
T "FREAR" 70,144 9 #ffffff esq
T "QUADRADO" 442,144 9 #8fe0ff dir
R 56,176 400x30 rgba(10,8,40,0.6)
T "PULO / DERRAPAGEM" 70,184 9 #ffffff esq
T "R1" 442,184 9 #8fe0ff dir
R 56,216 400x30 rgba(10,8,40,0.6)
T "USAR ITEM" 70,224 9 #ffffff esq
T "BOLINHA" 442,224 9 #8fe0ff dir
R 56,256 400x30 rgba(10,8,40,0.6)
T "PAUSA" 70,264 9 #ffffff esq
T "OPTIONS" 442,264 9 #8fe0ff dir
T "DIREÇÃO: SETAS OU ANALÓGICO ESQUERDO · R2 ACELERA · L2 FREIA" 256,318 6 #cfe0ff meio
T "↑ ↓ ESCOLHE · ENTER TROCA O BOTÃO · D VOLTA AO PADRÃO" 256,350 7 #ffffff meio
T "ESC OU C PARA VOLTAR" 256,376 8 #ffd23f meio
T "TECLADO: ↑ ACELERA · ↓ FREIA · ESPAÇO PULA · X ITEM · P PAUSA" 256,410 6 #b9b3ff meio
```

## Recordes

```
F tela inteira de y 0 até 448 #16143a
TAÇA no canto 118,16 escala 2
T "RECORDES" 256,20 20 #ffd23f meio
TAÇA no canto 370,16 escala 2
T "CORRIDA (VOLTA) · NÚMERO DE CORRIDAS" 256,52 7 #b9b3ff meio
T "50cc" 214,74 8 #ffd23f meio
T "100cc" 318,74 8 #ffd23f meio
T "150cc" 422,74 8 #ffd23f meio
R 16,90 480x56 rgba(255,255,255,0.08)
T "DO CENTRO" 24,110 8 #ffffff esq
T "—" 214,110 9 #6a6696 meio
T "2'42"90" 318,98 9 #ffffff meio
T "(0'52"30)" 318,114 7 #9fe8a8 meio
T "2 corridas" 318,130 6 #b9b3ff meio
T "—" 422,110 9 #6a6696 meio
R 16,152 480x56 rgba(255,255,255,0.04)
T "BR-386" 24,172 8 #ffffff esq
T "—" 214,172 9 #6a6696 meio
T "—" 318,172 9 #6a6696 meio
T "—" 422,172 9 #6a6696 meio
R 16,214 480x56 rgba(255,255,255,0.08)
T "DO TAQUARI" 24,234 8 #ffffff esq
T "—" 214,234 9 #6a6696 meio
T "—" 318,234 9 #6a6696 meio
T "—" 422,234 9 #6a6696 meio
R 16,276 480x56 rgba(255,255,255,0.04)
T "DA UNIVATES" 24,296 8 #ffffff esq
T "—" 214,296 9 #6a6696 meio
T "—" 318,296 9 #6a6696 meio
T "—" 422,296 9 #6a6696 meio
T "ÚLTIMAS CORRIDAS · DO CENTRO 100cc" 256,352 7 #ffd23f meio
T "2027-01-05 20:10  CAPI  2º  2'42"90 ★" 256,368 7 #ffffff meio
T "2027-01-04 19:02  DUDA  4º  2'45"20" 256,382 7 #ffffff meio
T "ESC OU T VOLTA" 256,424 7 #b9b3ff meio
```

## Jogo aberto em outra janela

```
F tela inteira de y 0 até 448 rgba(16,14,48,0.92)
T "JOGO ENCERRADO NESTA JANELA" 256,190 12 #ffd23f meio
T "O KART FOI ABERTO OU REINICIADO EM OUTRA" 256,226 7 #ffffff meio
T "CLIQUE AQUI PARA JOGAR NESTA JANELA" 256,262 8 #8fe0ff meio
```

## Montando o circuito

```
F tela inteira de y 0 até 448 #1d1b4a
T "MONTANDO O CIRCUITO..." 256,200 14 #ffd23f meio
T "CIRCUITO DO CENTRO" 256,240 10 #ffffff meio
```
