# 13 · Painel da corrida (HUD)

Posições de base em `referencia/telas-corrida.md`, para 512 de largura. Em imagem mais larga, **E** = encostado na borda esquerda, **D** = na direita (some metade da largura extra), **C** = no centro.

- **HUD-01** Ordem de desenho: imagem da corrida, efeitos de velocidade, painel, avisos, pausa.

| Regra | Elemento | Lado | Detalhe |
|---|---|---|---|
| **HUD-10** | VOLTA n/total | E | na qualificação, "QUALI · VOLTA" em tamanho 12 |
| **HUD-11** | tempo da corrida | E | 1'23"45 |
| **HUD-12** | REC e o recorde | E | só se há recorde; taça ao bater, com a frase piscando |
| **HUD-13** | caixa do item | D | 72 × 72, borda amarela; ícone de 48 × 48; na roleta, troca 14 vezes por segundo |
| **HUD-14** | colocação | E | tamanho 52: 1º #ffd23f, 2º e 3º #ff9a3c, demais #7fd6ff; "DESQ." ou "ABANDONO" em #ff7a6a |
| **HUD-15** | velocidade | E | v × 3,6 arredondado, nunca negativo |
| **HUD-16** | barra da derrapagem | E | cheia com carga 2; #888 até 1, #5fd2ff até 2, #ff9a1f depois |
| **HUD-17** | placa da rua | C | verde #14713a com borda branca; pisca a borda em amarelo ao entrar em uma rua; letra de 10, reduz até 7 para caber em 214 |
| **HUD-18** | clima | C | azul #1f4fb8 "CHUVA · PISTA MOLHADA" ou cinza #5a6a78 "INVERNO · 9°C", só no circuito 3 |
| **HUD-19** | aviso de lugar | C | amarelo com borda preta; o lugar mais perto entre 4 e 70 m adiante, com ◀ à esquerda ou ▶ à direita; não aparece na contagem |
| **HUD-20** | mensagem | C | tamanho 24, #ffd23f, y 150; dura cerca de 2 s |
| **HUD-21** | minimapa | D | ver abaixo |
| **HUD-22** | parciais | E | ver COR-20; aparece e some suave |
| **HUD-23** | vácuo | C | ver VAC-01 e abaixo |
| **HUD-24** | campeonato | D | "CAMPEONATO · ETAPA n/4", tamanho 6 |
| **HUD-25** | online | D | "ONLINE 38 ms", tamanho 6 |
| **HUD-26** | contagem | C | 3, 2, 1, tamanho 40 |
| **HUD-27** | contramão | C | "CONTRAMÃO!" #ff4a3a, piscando |
| **HUD-28** | kart parado | C | faixa vermelha e contagem para a desclassificação |
| **HUD-29** | papel picado | tela toda | 230 pedaços em 7 cores, depois da chegada entre os 3 primeiros, no centro |

## Minimapa
- **HUD-40** Canto em (400, 300), lado D. Escala: a maior que faz a pista caber em 80 × 110; norte para cima.
- **HUD-41** Contorno da pista: linha preta de 9 com 60% e, por cima, #d9d4c8 de 5. Largada: traço branco de 8 × 3.
- **HUD-42** Karts: quadrado preto de 8 com miolo de 6 na cor do kart, do último para o primeiro. O jogador tem moldura branca de 10.

## Quadro do vácuo
- **HUD-50** Quadro de 140 × 40 em (262, 402), borda na cor do estado. À esquerda, um radar de 30 × 32: a pista de cima, 40 m à frente e 4,5 m de cada lado; você é o quadradinho branco embaixo, o rival é da cor do kart dele, e a faixa do vácuo (3 a 24 m, 1,7 m de lado) fica destacada.
- **HUD-51** À direita, o texto do estado. Fora do vácuo, "12 m · LADO 2,1"; dentro, a barra de 90 × 8. Na defesa, você fica em cima no radar e uma seta mostra para onde desviar.

## Medidas em texto
- **HUD-60** O teste `textosDaTela` devolve o que foi escrito no último quadro: texto, x, y, tamanho, cor e alinhamento.
