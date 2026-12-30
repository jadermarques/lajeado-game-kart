# Telas do online

Cada bloco descreve uma tela pronta, tirada do jogo original. Coordenadas em 512 × 448, origem no canto de cima à esquerda (x, y).

- `T "texto" x,y tamanho cor lado`: texto; `lado` diz a que ponto do texto o x se refere (esq, meio, dir). Tem sombra preta 2 pontos à direita e abaixo, salvo com `sem-sombra`.
- `R x,y LxA cor`: retângulo cheio. `B x,y LxA cor linha N`: só a borda. `F`: fundo na tela inteira. `I desenho em x,y,l,a`: retrato ou ícone. `TAÇA no canto x,y escala N`: taça (TEL-06). `opacidade`: transparência no momento da medida.

Os nomes, tempos e números são exemplos. As regras estão em `spec/16-online-publicacao.md`.

## Digitar o nome

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "DIGITE SEU NOME" 256,140 12 #ffffff meio
R 126,170 260x40 #0d0b2a
B 126,170 260x40 #ffd23f linha 3
T "PILOTO 16" 256,182 14 #6f6aa8 meio
T "ENTER CONFIRMA · ESC VOLTA" 256,240 8 #b9b3ff meio
T "O nome aparece para os amigos na sala" 256,262 7 #9fe8a8 meio
T "Sem teclado? Aperte ENTER e você vira PILOTO 16" 256,280 7 #b9b3ff meio
```

## Lista de salas

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "OLÁ, CAPI" 256,76 10 #9fe8a8 meio
T "SALAS ABERTAS" 256,98 8 #ffffff meio
R 56,113 400x20 #3a35a0
T "▶ SALA 1 · TCHÊ" 64,118 8 #ffd23f esq
T "BR-386 · 1/2 · ENTRE!" 448,118 7 #9fe8a8 dir
R 56,135 400x20 #24206a
T "SALA 3 · DUDA" 64,140 8 #8f8cc8 esq
T "CENTRO · 2/2 · CORRENDO" 448,140 7 #ff9a8a dir
T "  CRIAR SALA" 256,300 10 #ffffff meio
T "  ENTRAR COM CÓDIGO" 256,320 10 #ffffff meio
T "  TROCAR MEU NOME" 256,340 10 #ffffff meio
T "  VOLTAR" 256,360 10 #ffffff meio
T "↑ ↓ ESCOLHE · ENTER CONFIRMA · ESC VOLTA" 256,410 7 #b9b3ff meio
T "Até 2 jogadores por sala" 256,426 6 #8f8cc8 meio
```

## Lista vazia

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "OLÁ, CAPI" 256,76 10 #9fe8a8 meio
T "SALAS ABERTAS" 256,98 8 #ffffff meio
T "Nenhuma sala aberta agora" 256,150 9 #b9b3ff meio
T "▶ CRIAR SALA" 256,300 10 #ffd23f meio
T "  ENTRAR COM CÓDIGO" 256,320 10 #ffffff meio
T "  TROCAR MEU NOME" 256,340 10 #ffffff meio
T "  VOLTAR" 256,360 10 #ffffff meio
T "↑ ↓ ESCOLHE · ENTER CONFIRMA · ESC VOLTA" 256,410 7 #b9b3ff meio
T "Até 2 jogadores por sala" 256,426 6 #8f8cc8 meio
```

## Criar sala

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "CRIAR SALA" 256,84 14 #ffffff meio
T "CIRCUITO" 256,118 7 #b9b3ff meio
T "◀ CIRCUITO DO CENTRO ▶" 256,134 11 #ffffff meio
T "CILINDRADA (VALE PARA TODOS DA SALA)" 256,168 7 #b9b3ff meio
T "◀ 100cc · MÉDIO ▶" 256,184 11 #ffffff meio
T "SALA" 256,218 7 #b9b3ff meio
T "◀ ABERTA ▶" 256,234 11 #ffffff meio
T "Aparece na lista para quem abrir o jogo" 256,254 6 #9fe8a8 meio
R 76,284 360x24 #3a35a0
T "▶ CRIAR SALA" 256,290 11 #ffd23f meio
T "VOLTAR" 256,318 11 #ffffff meio
T "Depois, na escolha dos pilotos, só você (dono da sala) pode trocar a cilindrada" 256,352 6 #b9b3ff meio
T "↑ ↓ ESCOLHE · ← → TROCA · ENTER CONFIRMA · ESC VOLTA" 256,410 7 #b9b3ff meio
```

## Entrar com código

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "CÓDIGO DA SALA (4 NÚMEROS)" 256,140 11 #ffffff meio
R 176,170 160x44 #0d0b2a
B 176,170 160x44 #ffd23f linha 3
T "12" 256,184 16 #ffd23f meio
T "ENTER ENTRA · ESC VOLTA" 256,240 8 #b9b3ff meio
```

## Entrando na sala

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "CIRCUITO DO CENTRO · 100cc" 256,54 8 #b9b3ff meio
T "ENTRANDO NA SALA 1234..." 256,190 12 #ffd23f meio
T "ESC CANCELA" 256,240 8 #b9b3ff meio
```

## Sala de espera, sala aberta, dono

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "CIRCUITO DO CENTRO · 100cc" 256,54 8 #b9b3ff meio
T "SALA ABERTA" 256,84 10 #ffffff meio
T "2" 256,100 32 #ffd23f meio
T "Aparece na lista de salas de quem abrir o jogo" 256,146 7 #b9b3ff meio
T "L COPIA O LINK" 256,162 8 #8fe0ff meio
T "JOGADORES 2/2" 256,196 9 #ffffff meio
R 116,213 280x20 #3a35a0
R 124,218 10x10 #2f9a4a
T "CAPI (SALA)" 142,218 8 #ffd23f esq
T "CAPI" 388,218 7 #9fe8a8 dir
R 116,235 280x20 #24206a
R 124,240 10x10 #7a3e14
T "TCHÊ" 142,240 8 #ffffff esq
T "carregando..." 388,240 7 #ff9a8a dir
T "ESPERANDO O AMIGO ENTRAR..." 256,396 9 #ffffff meio
T "ESC SAI DA SALA" 256,424 7 #b9b3ff meio
```

## Sala de espera, sala privada, convidado

```
F fundo de listras de 16 de altura, cores alternadas #1e1a5c e #18144a
T "CORRIDA ONLINE" 256,22 20 #ffd23f meio
T "CIRCUITO DO CENTRO · 100cc" 256,54 8 #b9b3ff meio
T "SALA" 256,84 10 #ffffff meio
T "4821" 256,100 32 #ffd23f meio
T "JOGADORES 2/2" 256,196 9 #ffffff meio
R 116,213 280x20 #24206a
R 124,218 10x10 #2f9a4a
T "CAPI (SALA)" 142,218 8 #ffd23f esq
T "CAPI" 388,218 7 #9fe8a8 dir
R 116,235 280x20 #3a35a0
R 124,240 10x10 #7a3e14
T "TCHÊ" 142,240 8 #ffffff esq
T "TCHÊ" 388,240 7 #9fe8a8 dir
T "ESPERANDO CAPI COMEÇAR" 256,396 9 #ffffff meio
T "ESC SAI DA SALA" 256,424 7 #b9b3ff meio
```

## Escolha do piloto na sala (dono)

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
T "CILINDRADA:  ◀ 100cc ▶  MÉDIO" 256,362 12 #ffffff meio
T "↑ ↓ troca a cilindrada da sala (você é o dono)" 256,384 8 #bfc4ff meio
T "Melhor volta: 0'52"30" 256,404 8 #9fe8a8 meio
T "ENTER para correr" 256,424 10 #ffffff meio
F tela inteira de y 394 até 448 #14123e
T "CAPI (CAPI)   ·   TCHÊ (TCHÊ)" 256,398 7 #ffffff meio
T "ENTER LARGA PARA TODOS · ESC SAI DA SALA" 256,416 8 #ffffff meio
T "38 ms" 500,436 6 #b9b3ff dir
```
