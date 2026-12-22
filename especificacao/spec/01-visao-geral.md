# 01 · Visão geral, vocabulário e pilotos

## O que é o jogo
- **GER-01** Lajeado Bit Kart é um jogo de corrida de kart visto por trás, no estilo dos consoles de 16 bits, pelas ruas reais de Lajeado (RS, Brasil). Roda no navegador, sem servidor próprio e sem instalação.
- **GER-02** Versão descrita aqui: **0.24.0**. O número segue MAIOR.MENOR.CORREÇÃO: circuito ou grande novidade, recurso novo, ajuste. Ele aparece no canto inferior direito da abertura.
- **GER-03** Todo texto do jogo é em português do Brasil, quase sempre em maiúsculas, na fonte de pixels "Press Start 2P" (licença livre OFL). Se a fonte não carregar em 2,5 s, o jogo abre com uma fonte de largura fixa.
- **GER-04** São 8 karts por corrida: o jogador e 7 rivais controlados pelo computador (ou amigos, no modo online).
- **GER-05** Quatro circuitos:

| Nº | Nome | Volta | Voltas | Marca |
|---|---|---|---|---|
| 1 | CIRCUITO DO CENTRO | 1.490 m | 3 | dia claro, prédios do centro, lomba na Bento, paralelepípedo |
| 2 | CIRCUITO BR-386 | 8.196 m | 1 | rodovia larga, ponte, anoitece durante a corrida |
| 3 | CIRCUITO DO TAQUARI | 7.776 m | 1 | inverno cinzento, chuva em 85% das corridas |
| 4 | CIRCUITO DA UNIVATES | 7.212 m | 1 | sobe e desce, sol forte, chuva com poças em 70% |

- **GER-06** Três jeitos de jogar: CORRIDA AVULSA, CAMPEONATO (os 4 circuitos em ordem) e ONLINE (2 pessoas por sala).
- **GER-07** Três cilindradas, que também são a dificuldade: 50cc FÁCIL, 100cc MÉDIO, 150cc DIFÍCIL. A inicial é 100cc.

## Sensação que o jogo deve dar
- **GER-10** Direção fácil de aprender e com técnica: quem freia antes, abre a curva e passa por dentro anda mais rápido. Derrapar segurando o pulo carrega um turbo.
- **GER-11** Os rivais ficam perto do jogador (há um "elástico" fraco), mas erram e usam itens.
- **GER-12** O visual é de pixels grandes e cores chapadas: nada de borrado, nada de foto. A imagem é ampliada sem suavização.
- **GER-13** Humor local e leve: itens são chimarrão, bergamota e pinhão; os pilotos são tipos da região.

## Vocabulário
| Termo | Significado |
|---|---|
| s | distância em metros ao longo do eixo da pista, de 0 até L, dando a volta |
| d | distância lateral ao eixo, em metros; **positiva para a direita** de quem corre |
| L | comprimento da volta em metros |
| amostra | ponto do eixo a cada 2 m; a amostra i fica em s = 2·i |
| S0 | s da linha de largada e chegada |
| prog | progresso do kart em metros desde a largada; começa negativo no grid |
| cilindrada | 0 = 50cc, 1 = 100cc, 2 = 150cc nas tabelas |
| avulsa | corrida fora do campeonato |
| poça, vácuo, turbo, rodopio | ver `08-fisica.md` |
| parede | retângulo vertical do cenário, com base e topo em metros |
| letreiro | desenho colado em uma parede |

- **GER-20** Unidades do mundo: metros, segundos e radianos. x cresce para o leste e y cresce para o **sul**. Ângulo 0 aponta para o leste e cresce no sentido horário visto de cima.

## Pilotos
- **PIL-01** São 8, sempre nesta ordem (número 0 a 7). O piloto só muda a aparência do jogador. Entre os rivais, cada um tem uma habilidade fixa.

| Nº | Nome | Descrição na tela | Kart | Camisa | Habilidade |
|---|---|---|---|---|---|
| 0 | CAPI | Capivara do Taquari | #2f9a4a | #e8a23a | 0,94 |
| 1 | SEU ARNO | Colono do interior | #d8402f | #3d6fd6 | 0,96 |
| 2 | VÓ LURDES | Vó da cuca | #e25fa8 | #8f5fd0 | 0,98 |
| 3 | DUDA | Bombeira voluntária | #f0c419 | #c22e25 | 1,00 |
| 4 | PROF. LIA | Professora da universidade | #2c78d8 | #f2f2f2 | 0,95 |
| 5 | JONAS | Padeiro do centro | #f08a12 | #f6f6f6 | 0,97 |
| 6 | TCHÊ | Gaúcho de bombacha | #7a3e14 | #e9e2cf | 0,99 |
| 7 | ROBÔ RIO | Robô medidor do rio | #6d7680 | #3fc6d8 | 0,94 |

- **PIL-02** Aparência em palavras: CAPI tem focinho marrom comprido e orelhas pequenas; SEU ARNO usa chapéu de palha com fita avermelhada; VÓ LURDES tem cabelo grisalho com coque e óculos; DUDA usa capacete vermelho de bombeira com distintivo amarelo; PROF. LIA usa boné azul e rabo de cavalo castanho; JONAS usa chapéu branco de cozinheiro e bigode; TCHÊ usa chapéu preto de aba larga, lenço vermelho e bigode; ROBÔ RIO tem cabeça quadrada cinza, visor azul-claro e antena com bolinha vermelha.
- **PIL-03** As formas exatas (caixas e esferas) e os desenhos prontos estão em `dados/pilotos.json` e `arte/karts/`. Ver `06-karts-pessoas-objetos.md`.
