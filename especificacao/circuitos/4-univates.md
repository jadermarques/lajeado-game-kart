# Circuito 4 · Circuito da Univates

Volta única de sobe e desce. Em 30% das corridas há sol forte; em 70%, chuva com poças; o trecho da Univates tem muitos estudantes.

O que torna este circuito único:
- **CIR-401** Relevo forte: a rampa pesa mais (`sk` 2,4) e o embalo na descida vai até 1,2 vez (`dmax`).
- **CIR-402** 70% de chance de chuva; com chuva, poças que fazem o kart escorregar (CLI-30, FIS-24). Sem chuva, sol forte (CLI-40).
- **CIR-403** Campus da Univates (5960 a 7212 e 0 a 470): estudantes andando nas calçadas (SPR-14), painel, totem, Centro Cultural de paredes brancas inclinadas, Biblioteca e Prédio 13.
- **CIR-404** Gente em cadeiras de praia nas calçadas da Pasqualini e da Benjamin (4620–5840, 640–1360, 2110–2580, 2620–3500).
- **CIR-405** Praça da ponte, com ponte de treliça vermelha, em frente ao Ed. Lyall (1660 a 1700).

Dados prontos em `dados/circuito-4/`. s = metros ao longo da pista; a largada fica em s = 3654, e a volta tem 7.212 m. Esquerda e direita são de quem dirige.

## Ruas

| de | até | rua | largura do asfalto | altura do chão |
|---|---|---|---|---|
| 0 | 624 | Av. Avelino Talini | 6,8 a 10,0 m | 16,8 a 30,8 m |
| 624 | 1398 | Av. Sen. Alberto Pasqualini | 6,8 a 10,0 m | -18,6 a 27,9 m |
| 1398 | 2088 | Av. Piraí | 6,8 a 9,6 m | -24,6 a -18,7 m |
| 2088 | 5850 | Av. Sen. Alberto Pasqualini | 6,8 a 10,0 m | -29,8 a 28,0 m |
| 5850 | 6786 | Av. Avelino Talini | 6,8 a 10,0 m | 15,7 a 41,2 m |
| 6786 | 6900 | Av. Alberto Müller | 7,6 a 9,6 m | 15,1 a 18,2 m |
| 6900 | 7212 | Av. Avelino Talini | 6,8 a 10,0 m | 18,5 a 42,6 m |

Trechos de menos de 28 m, que são cruzamentos, estão só em `pista.json`.

## Curvas

Raio menor que 60 m. Velocidade = o máximo que a aderência permite pela linha ideal no seco (FIS-24).

| de | até | lado | menor raio | giro | velocidade |
|---|---|---|---|---|---|
| 624 | 658 | esquerda | 16 m | 85° | 85 km/h |
| 1368 | 1424 | direita | 31 m | 87° | 110 km/h |
| 1722 | 1762 | esquerda | 8 m | 193° | 63 km/h |
| 2066 | 2114 | direita | 34 m | 67° | 121 km/h |
| 3510 | 3528 | direita | 33 m | 26° | 129 km/h |
| 3582 | 3612 | esquerda | 6 m | 170° | 55 km/h |
| 5832 | 5860 | direita | 25 m | 48° | 101 km/h |
| 6790 | 6834 | esquerda | 16 m | 102° | 82 km/h |
| 6846 | 6892 | esquerda | 16 m | 99° | 83 km/h |

## Caixas de item

Fileiras de 4 em s = 300, 1100, 1900, 2600, 3200, 4200, 5000, 5900, 6600.

## Lugares anunciados no painel

- 195: MEDICINA UNIVATES (direita)
- 1460: SICREDI (direita)
- 1660: PRAÇA DA PONTE (esquerda)
- 1700: ED. LYALL (direita)
- 2790: GALO PNEUS (direita)
- 3482: BENOIT (direita)
- 3538: POSTO FALEIRO (direita)
- 4258: DESCO (direita)
- 4346: McDONALD'S (direita)
- 4583: FRUKI (direita)
- 6200: UNIVATES (direita)
- 6470: CENTRO CULTURAL UNIVATES (direita)
- 6550: BIBLIOTECA UNIVATES (direita)
- 6740: SICREDI UNIVATES (direita)
- 6840: PRÉDIO 13 UNIVATES (esquerda)

## Letreiros, na ordem da pista

Número = s. Os que ficam a mais de 60 m da pista estão só nos dados.

**Esquerda:** .

**Direita:** 521 WEB; 716 VIVA; 846 ARRUDA & MUNHOZ; 1220 BENLEVE; 1368 PETROBRAS; 1430 DI BENTO; 1465 SICREDI; 1860 MEU ESCRITÓRIO; 2054 DI BENTO; 2066 SICOOB; 2086 SICREDI; 2127 CERTEL; 2150 MÜLLER; 2283 CABELEIREIROS; 2283 IPIRANGA; 2395 CBMY; 2733 VALECROSS; 2758 GT PNEUS; 2792 GALO PNEUS; 2802 SOS BEBIDAS; 2831 ARTE EM TRANÇA; 2937 DESCO; 2937 HONDA; 2978 BOMBRICK; 3033 POSTO CHARRUA; 3097 HOTEL MARIANI; 3113 PIRELLI; 3140 SUPRI; 3169 SENAYR; 3187 LOJA PARATI; 3213 TS BEBIDAS; 3222 CORAL; 3228 CVC; 3272 SICOOB; 3371 RACON CONSÓRCIOS; 3451 CAMPESTRE; 3478 SÓ DE ROÇA; 3481 BENOIT; 3533 FALEIRO; 3539 FALEIRO; 3563 TRIAUTO; 3593 DA JOLANDA; 3605 TRIAUTO; 3669 AFK RACING; 3709 SUBWAY; 3712 ATACADÃO DOS MÓVEIS; 3774 QUIERO CAFÉ; 3821 CASA DO CICLISTA; 3911 BERDIÊ; 3928 URBAN; 3975 QUERO-QUERO; 4002 SENAC; 4014 AMOBÍLIA; 4056 GUTH; 4075 THE BEST; 4104 KIKÃO LANCHES; 4192 BR MANIA; 4206 LAGOINHA; 4310 FARMÁCIAS SÃO JOÃO; 4351 McDONALD'S; 4357 MEGALAÇ; 4903 IPIRANGA; 4911 CABELEIREIROS; 4990 NOVACASA; 5009 TUBÉTIO; 5117 SICREDI; 5127 PETROBRAS; 5152 ASTER; 5203 LAB. HERRMANN; 5214 BARBEARIA; 5248 FOTO VISÃO; 5291 BENLEVE; 5303 ANIMAL CENTER; 5318 LEALLI; 5502 QIZ; 5602 EMPÓRIO GOURMET; 5663 ARRUDA & MUNHOZ; 5940 WEB.

## O que se vê de cada lado, a cada 400 m

Resumo do que a cena pronta já traz, para conferir em texto: tipos de prédio mais presentes a até 28 m da pista (receitas em `spec/05-predios-fachadas.md`), altura média, gente, árvores e objetos marcantes.

| s | lado | prédios | altura | pessoas | árvores | marcantes |
|---|---|---|---|---|---|---|
| 0 | E | nenhum | — | 0 | 0 | — |
| 0 | D | janelas em grade, amarelo; vidro com lajes, azul; sacadas, creme | 11 m | 230 | 10 | ponto de ônibus |
| 400 | E | nenhum | — | 2 | 0 | — |
| 400 | D | janelas em grade, amarelo; sacadas, cinza-claro; vidro com lajes, cinza | 9 m | 103 | 2 | — |
| 800 | E | nenhum | — | 0 | 0 | — |
| 800 | D | sacadas, branco; janelas em grade, branco; vidro, marrom | 8 m | 126 | 0 | — |
| 1200 | E | nenhum | — | 6 | 0 | — |
| 1200 | D | vidro com lajes, verde; janelas em grade, branco; vidro com lajes, azul | 8 m | 103 | 4 | — |
| 1600 | E | nenhum | — | 10 | 0 | — |
| 1600 | D | janelas em grade, verde; janelas de madeira, vermelho-claro; vidro, vermelho | 21 m | 62 | 2 | ponte de treliça vermelha, chaminé de tijolo |
| 2000 | E | nenhum | — | 5 | 0 | — |
| 2000 | D | janelas em grade, branco; vidro, marrom; em obra, marrom | 8 m | 125 | 1 | — |
| 2400 | E | nenhum | — | 0 | 0 | — |
| 2400 | D | vidro, cinza; janelas em grade, vermelho; prédio com faixa (estilo Saúde 60+), cinza-claro | 11 m | 109 | 0 | — |
| 2800 | E | nenhum | — | 0 | 0 | — |
| 2800 | D | janelas em grade, branco; Lojas Becker, branco; janelas de madeira, vermelho-claro | 8 m | 125 | 0 | — |
| 3200 | E | nenhum | — | 17 | 0 | — |
| 3200 | D | janelas em grade, cinza-claro; janelas em grade, branco; vidro largo, vermelho | 10 m | 143 | 0 | painel de LED do Posto Faleiro, bomba de combustível |
| 3600 | E | nenhum | — | 38 | 0 | — |
| 3600 | D | janelas em grade, vermelho-claro; janelas em grade, azul; vidro, azul | 9 m | 192 | 0 | — |
| 4000 | E | nenhum | — | 0 | 0 | — |
| 4000 | D | janelas em grade, branco; galpão, cinza-claro; sacadas, amarelo | 10 m | 77 | 0 | caixa d'água da Desco, chaminé de tijolo, totem do McDonald's |
| 4400 | E | nenhum | — | 0 | 0 | — |
| 4400 | D | janelas em grade, azul; vidro, cinza; sacadas, creme | 8 m | 84 | 0 | — |
| 4800 | E | nenhum | — | 2 | 0 | — |
| 4800 | D | vidro com lajes, cinza-claro; janelas em grade, branco; janelas em grade, azul | 7 m | 130 | 0 | — |
| 5200 | E | nenhum | — | 0 | 0 | — |
| 5200 | D | sacadas, branco; vidro com lajes, azul; vidro, cinza-escuro | 8 m | 130 | 0 | — |
| 5600 | E | nenhum | — | 0 | 0 | — |
| 5600 | D | vidro, cinza-escuro; janelas em grade, cinza-claro; janelas em grade, verde-escuro | 7 m | 120 | 9 | totem da Univates |
| 6000 | E | nenhum | — | 0 | 0 | — |
| 6000 | D | sacadas, laranja; sacadas, branco; janelas de madeira, vermelho-claro | 14 m | 228 | 7 | ponto de ônibus, painel da Univates, prédio da Univates |
| 6400 | E | nenhum | — | 21 | 0 | — |
| 6400 | D | janelas em grade, azul; janelas em grade, verde-escuro; janelas em grade, creme | 7 m | 176 | 11 | ponto de ônibus, Centro Cultural, Sicredi |
| 6800 | E | nenhum | — | 25 | 2 | — |
| 6800 | D | sacadas, branco | 16 m | 159 | 5 | totem da Univates, prédio da Univates, ponto de ônibus |
| 7200 | E | nenhum | — | 0 | 0 | — |
| 7200 | D | nenhum | — | 2 | 1 | — |
