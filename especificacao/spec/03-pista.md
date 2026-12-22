# 03 · Mapas e pista

## Arquivos de cada circuito (`dados/circuito-N/`)
- **PIS-01** Use os arquivos prontos; não é preciso refazer as contas que os geraram.

| Arquivo | Uso |
|---|---|
| config.json | opções do circuito (voltas, largada, clima, faixas especiais) |
| pista.json | o eixo já amostrado e tudo que depende dele |
| cena-paredes.json, cena-letreiros.json, cena-objetos.json | cenário pronto (ver 05 e 06) |
| mapa.json | ruas, contornos de prédios e água, para pintar o chão |
| fontes-do-cenario.json | tabelas de origem do cenário, só para mudanças |

## pista.json
- **PIS-02** `N` amostras, uma a cada `passo` = 2 m; `L` = 2·N. Cada lista tem N valores:
  - `x`, `y`: eixo. `tx`, `ty`: direção (vetor de tamanho 1), por diferença entre a amostra anterior e a seguinte.
  - `meiaLargura`: do eixo à borda do asfalto. `paredeEsq`, `paredeDir`: do eixo ao limite de cada lado (positivas).
  - `tipoEsq`, `tipoDir`: 0 prédio, 1 muro, 2 rua fechada, 3 guard-rail, 4 mato ou talude.
  - `curvatura` (1/m, positiva para a direita): variação do rumo entre 4 amostras antes e 4 depois, dividida por 16.
  - `tracadoLateral`, `tracadoCurvatura`: linha ideal (d e curvatura), usada pela IA.
  - `altura` (m) e `inclinacao` (subida positiva, m por m).
  - `tabuleiroEsq`, `tabuleiroDir`, `perto_ponte`: só nos circuitos com ponte; largura do tabuleiro e se o trecho está no preparo ou em cima da ponte.
  - `calcadaLivre`: 2 valores por amostra (esquerda, direita); 1 = um pedestre pode andar ali.
- **PIS-03** `ruas`: lista [amostra, NOME]; o nome vale até a próxima entrada. `caixas`: x e y de cada caixa de item. `largada` = S0. `voltas`.

## Contas básicas
- **PIS-10** **Ponto da pista** (s, d) → (x, y, ângulo): s dá a volta (resto por L). Com i = parte inteira de s/2 e f = fração, interpole x e y entre i e i+1. A normal é n = (−ty, tx), interpolada e com tamanho 1; o ponto é eixo + n·d. O ângulo é o da direção perpendicular à normal.
- **PIS-11** **Projeção** (x, y) → (s, d, amostra): entre os segmentos i→i+1, ache o mais perto do ponto. Com a posição anterior do kart conhecida, procure só de 14 amostras antes até 13 depois; sem ela, procure em todos. s = 2·(i + fração); d = distância com sinal, positiva à direita.
- **PIS-12** **Altura em s**: interpolação entre amostras. **Altura de um ponto qualquer**: a da projeção; mas, onde há ponte e a altura passa de 0,03 m, um ponto fora do tabuleiro (com 0,4 m de folga) tem altura 0.
- **PIS-13** Onde a pista passa por cima de si mesma (retornos), a busca curta da PIS-11 é o que impede o kart de "pular" de um trecho para o outro.

## Grid de largada
- **PIS-20** Vaga g (0 a 7) fica em s = S0 − 6 − 7·g. Lado: vagas ímpares à direita, pares à esquerda, com d = menor valor entre 2,6 e (meia largura − 1,6).
- **PIS-21** Na corrida avulsa o jogador larga na 5ª vaga (g = 4); os rivais ocupam as outras na ordem dos números. No campeonato vale o grid da etapa. Na qualificação ele larga sozinho na vaga 0.

## Caixas de item
- **PIS-25** Cada fileira tem 4 caixas em d = −0,62, −0,21, +0,21 e +0,62 da meia largura. As fileiras ficam em S0 mais os valores de `boxs` do config. Centro 12 caixas, BR 40, Taquari 44, Univates 36.

## config.json, campo a campo
| Campo | Significado |
|---|---|
| n, sub, km | textos do circuito na tela de escolha |
| laps | voltas |
| sz | S0 |
| boxs | distâncias das fileiras de caixas depois da largada |
| res, tex | pontos do chão por metro (na NORMAL) e raio em metros do chão desenhado em volta da pista |
| vmul | multiplicador de velocidade por cilindrada |
| hw2 | rodovia: faixas duplas; pistas com meia largura > 6,5 dão +6% de velocidade |
| hill | relevo do centro |
| hump | pontes: [início da subida, topo, fim do topo, fim da descida, altura] |
| bump | lombada: [início, fim, altura] |
| vac, draft | vácuo ligado; `draft` também usa o elástico de pistas longas |
| sk, dmax | força da subida (padrão 1,7) e limite de ganho na descida (padrão 1,16) |
| dusk, winter, wx | anoitece; inverno; sol forte com chuva |
| rain | chance de chuva |
| pud | ligado = há poças quando chove |
| cobble | trechos de paralelepípedo [s0, s1] |
| zebra | s das faixas de pedestres |
| party | festa e bandeiradas na chegada |
| fans, crowd, stu, chairs | densidade e trechos de torcida, estudantes e cadeiras |
| wide, flatX, openX, patio, tl, xcars, cut, logo, drop, church2, xsigns, banner, ceatsign, centro | detalhes já aplicados na cena pronta |

## Como a linha ideal foi obtida (só para circuito novo)
- **PIS-30** Limite lateral = meia largura − 1. Comece em d = 0. Com passos de 24, 12, 6 e 3 amostras (60, 120, 160 e 200 repetições), mova cada ponto 70% em direção ao ponto médio dos dois vizinhos a essa distância, dentro do limite.
- **PIS-31** Depois, com passos 8 e 4 e deslocamentos de 0,6, 0,25 e 0,1 m (10 repetições cada), troque d por d ± deslocamento se diminuir a soma dos quadrados das curvaturas dos três círculos que passam pelo ponto e seus vizinhos. No fim, 6 médias móveis de 7 amostras.
- **PIS-32** Curvatura da linha: rumo medido entre 2 amostras antes e 2 depois; diferença de rumo entre 4 antes e 4 depois, dividida pelo comprimento percorrido.

## Relevo do centro
- **PIS-35** Inclinação = 0,125 entre s 860 e 922, com transição suave de 836 a 860 e de 922 a 946; menos 0,03 entre 110 e 470 (transições 70–110 e 470–510). A altura é a soma, com a sobra distribuída para fechar a volta. Lombada elevada de 0,6 m entre s 664 e 684 em forma de seno ao quadrado. Transição suave é t²(3 − 2t).
- **PIS-36** Pontes: a altura sobe com transição suave do 1º ao 2º valor de `hump` e desce do 3º ao 4º, até 8 m.
