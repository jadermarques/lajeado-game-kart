# Circuito 1 · Circuito do Centro

Volta curta e urbana, a mais detalhada: ruas do centro com prédios dos dois lados, torcida, semáforos e painel de LED. Três voltas. É o circuito do teste rápido e o cenário do pódio.

O que torna este circuito único:
- **CIR-101** Paralelepípedo na Alberto Torres (530 a 772): imagem e som tremem (CLI-61, SOM-04).
- **CIR-102** Lombada no cruzamento da Alberto Torres com a Júlio (664 a 684, 0,6 m): acima de 17 m/s o kart salta (FIS-17). Ali há semáforos nos quatro cantos, zebras em 666,5 e 681,5 e três carros parados na rua lateral direita.
- **CIR-103** Ladeira da Bento: sobe de 860 a 922, com inclinação de 12,5%.
- **CIR-104** CEAT (Colégio Evangélico Alberto Torres), de tijolo vermelho com faixa cinza, à direita de 772 a 870, com pátio aberto de 836 a 868. Pão Quente fica no topo da Bento (1014, direita).
- **CIR-105** Fim da Júlio, no fundo da reta: MEGA COMPRA, LEBES, STYLLO CASA e ORTHODONTIC, da direita para a esquerda (pinturas `mega`, `lebes`, `styllo`, `ortho`).
- **CIR-106** Lado direito da Benjamin, 242 a 258: Unimed, com totem. 271 a 285: Rádio A Hora, com fachada que alterna dois quadros. Em 199, à esquerda, outdoor com painel de LED de quatro anúncios. Antena da rádio que pisca, e a pirâmide de vidro do Edifício Pirâmide.
- **CIR-107** Bento, 950 a 981: à esquerda, o prédio alto com carros embaixo e COPYGREEN; à direita, Beef House.
- **CIR-108** Na frente do CEAT, placa com o nome e faixa azul vertical "130 ANOS".
- **CIR-109** Festa da chegada para os três primeiros (SPR-16, HUD-29).

Dados prontos em `dados/circuito-1/`. s = metros ao longo da pista; a largada fica em s = 150, e a volta tem 1.490 m. Esquerda e direita são de quem dirige.

## Ruas

| de | até | rua | largura do asfalto | altura do chão |
|---|---|---|---|---|
| 0 | 6 | Rua Júlio de Castilhos | 10,2 a 10,6 m | 0,0 a 0,0 m |
| 6 | 528 | Av. Benjamin Constant | 8,4 a 15,0 m | -11,6 a 0,1 m |
| 528 | 774 | Rua Alberto Torres | 8,4 a 10,4 m | -11,6 a -10,8 m |
| 774 | 1026 | Rua Bento Gonçalves | 8,4 a 9,5 m | -11,4 a -0,4 m |
| 1026 | 1122 | Rua Saldanha Marinho | 8,4 a 8,4 m | -0,4 a -0,3 m |
| 1122 | 1490 | Rua Júlio de Castilhos | 8,4 a 14,2 m | -0,3 a -0,0 m |

Trechos de menos de 28 m, que são cruzamentos, estão só em `pista.json`.

## Curvas

Raio menor que 60 m. Velocidade = o máximo que a aderência permite pela linha ideal no seco (FIS-24).

| de | até | lado | menor raio | giro | velocidade |
|---|---|---|---|---|---|
| 0 | 14 | esquerda | 20 m | 28° | 92 km/h |
| 512 | 542 | esquerda | 13 m | 83° | 75 km/h |
| 758 | 786 | esquerda | 14 m | 80° | 77 km/h |
| 1012 | 1036 | esquerda | 10 m | 87° | 66 km/h |
| 1110 | 1134 | direita | 10 m | 87° | 66 km/h |
| 1462 | 1490 | esquerda | 12 m | 102° | 74 km/h |

## Caixas de item

Fileiras de 4 em s = 300, 760, 1150.

## Lugares anunciados no painel

- 47: POSTO FALEIRO (esquerda)
- 320: SAÚDE 60+ (esquerda)
- 330: DIAMOND TOWER (direita)
- 508: CENTRO PROFISSIONAL (direita)
- 533: LEBES (direita)
- 542: ED. PIRÂMIDE (direita)
- 580: BIFÃO II (direita)
- 686: O BOTICÁRIO (esquerda)
- 844: CEAT (direita)
- 1014: PÃO QUENTE (direita)
- 1036: VOVÓ FAZ BOLO (direita)
- 1103: CAIXA (esquerda)
- 1116: HOSPITAL BRUNO BORN (esquerda)
- 1132: PANVEL (esquerda)
- 1218: LOJAS BECKER (direita)
- 1243: IMEC (direita)
- 1365: SEBRAE (direita)
- 1368: SUBWAY (direita)
- 1409: BENOIT (direita)

## Letreiros, na ordem da pista

Número = s. Os que ficam a mais de 60 m da pista estão só nos dados.

**Esquerda:** 4 COMPASSO; 30 NORMA; 43 POSTO FALEIRO; 43 FALEIRO; 98 TRIAUTO; 177 pintura kiosk; 177 pintura out-quadro2; 234 BAH CELULARES; 242 MAIA ÓTICA; 279 pintura garcez; 314 SAÚDE 60+ RS; 341 HEMOVALE; 389 HOSPITAL BRUNO BORN · ATENDIMENTO 24H; 611 LIGA FEMININA; 641 BANCO DO BRASIL; 661 MENTA DOCE; 685 O BOTICÁRIO; 701 LUANA ROSA; 866 CASA DIAS; 876 NOZ; 913 FRATELLI; 922 CONFORTE; 950 pintura copyg; 965 pintura copyg; 1103 CAIXA; 1130 PANVEL; 1162 FLAVIA ELIEL; 1223 MONJUÁ; 1245 LOJAS BENOIT; 1273 FARMÁCIA; 1344 UNIFIQUE; 1349 TOTAL CELL; 1403 FALEIRO; 1420 FALEIRO; 1432 BOTOCLINIC; 1445 AVATIM; 1455 OUTLET; 1462 COMPASSO.

**Direita:** 2 pintura styllo; 8 pintura ortho; 92 INSTITUTO MIX; 216 SORVEBOM; 243 pintura unitop; 250 pintura unient; 265 pintura stop; 271 pintura stopside; 279 pintura radio; 317 SAPATO.COM; 330 DIAMOND TOWER; 407 ESSÊNCIA; 436 CENTRAL OFFICE; 449 AGAFARMA; 478 UNICRED; 485 FERE ART; 509 TUDO EM GRÃOS; 521 DALCELIS; 537 LEBES; 546 ED. PIRÂMIDE; 580 BIFÃO II; 597 CARLOTA; 651 EMPÓRIO; 772 ALBERT SABIN; 781 CEAT; 801 CEAT; 832 CEAT; 852 COLÉGIO EVANGÉLICO; 881 SOFIA E CIA; 969 pintura beef; 1011 PÃO QUENTE; 1011 PADARIA · CONFEITARIA · CAFÉ; 1040 VOVÓ FAZ BOLO; 1135 GOLD PHONE; 1146 LOJA PARISE; 1157 PONTO ECONÔMICO; 1177 MANU CELULARES; 1195 TIM; 1289 ROMA; 1300 VIDA FARMÁCIAS; 1353 SUBWAY; 1359 SEBRAE; 1366 DOCE AMORA+; 1413 BENOIT; 1452 SORRIFÁCIL; 1463 ICELL; 1474 pintura mega; 1484 pintura lebes.

## O que se vê de cada lado, a cada 100 m

Resumo do que a cena pronta já traz, para conferir em texto: tipos de prédio mais presentes a até 28 m da pista (receitas em `spec/05-predios-fachadas.md`), altura média, gente, árvores e objetos marcantes.

| s | lado | prédios | altura | pessoas | árvores | marcantes |
|---|---|---|---|---|---|---|
| 0 | E | vidro, cinza-claro; janelas em grade, branco; janelas em grade, azul | 7 m | 73 | 0 | bomba de combustível |
| 0 | D | janelas em grade, branco; janelas em grade, vermelho; janelas em grade, creme | 9 m | 73 | 0 | — |
| 100 | E | janelas em grade, azul; janelas em grade, amarelo; loja moderna, cinza-escuro | 5 m | 66 | 0 | outdoor com LED |
| 100 | D | torre com moldura, azul; torre escura, azul-petróleo; torre de vidro, azul | 34 m | 69 | 0 | — |
| 200 | E | torre com sacadas, creme; janelas em grade, amarelo; janelas em grade, creme | 22 m | 24 | 7 | — |
| 200 | D | janelas em grade, branco; Unimed, branco; torre com sacadas, branco | 31 m | 26 | 0 | totem da Unimed, antena da rádio |
| 300 | E | prédio com faixa (estilo Saúde 60+), branco; prédio com faixa (estilo Saúde 60+), amarelo-claro; prédio com faixa (estilo Saúde 60+), creme | 11 m | 24 | 0 | — |
| 300 | D | torre de vidro, azul; torre com moldura, azul; torre com aletas, azul-petróleo | 43 m | 28 | 0 | — |
| 400 | E | prédio com faixa (estilo Saúde 60+), branco; janelas em grade, cinza; prédio com faixa (estilo Saúde 60+), amarelo-claro | 11 m | 22 | 0 | — |
| 400 | D | torre com jardins, azul-escuro; torre escura, azul-petróleo; torre com aletas, azul | 39 m | 23 | 0 | — |
| 500 | E | janelas de madeira, vermelho-claro; janelas em grade, rosa-claro; janelas em grade, creme | 6 m | 24 | 0 | — |
| 500 | D | pirâmide, azul-escuro; torre com sacadas, creme; pedra, cinza | 28 m | 19 | 6 | pirâmide de vidro |
| 600 | E | janelas em grade, branco; janelas em grade, vermelho; janelas em grade, rosa-claro | 7 m | 24 | 0 | semáforo |
| 600 | D | janelas em grade, vermelho-claro; janelas em grade, branco; grade, verde | 7 m | 23 | 0 | semáforo, igreja |
| 700 | E | janelas de madeira, creme; janelas de madeira, vermelho-claro; janelas em fita, amarelo-claro | 7 m | 30 | 0 | — |
| 700 | D | janelas em grade, branco; grade, verde; janelas em grade, verde | 3 m | 27 | 0 | placa do CEAT, faixa 130 ANOS |
| 800 | E | janelas em grade, creme; janelas em fita, creme; janelas de madeira, vermelho-claro | 4 m | 23 | 0 | — |
| 800 | D | CEAT, vermelho; creme com janelas, vermelho; sacadas, cinza-escuro | 16 m | 26 | 6 | — |
| 900 | E | janelas em grade, cinza; torre sobre pilotis, cinza-claro; janelas em grade, creme | 16 m | 22 | 0 | — |
| 900 | D | sacadas, cinza-escuro; janelas em grade, vermelho-claro | 11 m | 20 | 0 | — |
| 1000 | E | janelas em grade, cinza; janelas em fita, azul-claro | 10 m | 22 | 0 | — |
| 1000 | D | janelas em grade, branco; janelas em fita, cinza-claro; janelas em grade, cinza-claro | 14 m | 20 | 6 | — |
| 1100 | E | loja moderna, branco; loja moderna, creme; janelas em fita, azul-claro | 11 m | 28 | 0 | — |
| 1100 | D | janelas em grade, branco; janelas em grade, cinza-escuro; janelas em grade, creme | 8 m | 24 | 0 | — |
| 1200 | E | loja moderna, branco | 8 m | 18 | 0 | — |
| 1200 | D | janelas em grade, amarelo-claro | 8 m | 23 | 0 | — |
| 1300 | E | loja moderna, cinza-escuro | 9 m | 22 | 0 | painel de LED do Posto Faleiro |
| 1300 | D | janelas em grade, cinza; janelas em grade, amarelo-claro | 9 m | 26 | 0 | — |
| 1400 | E | loja moderna, branco; janelas em grade, branco | 7 m | 73 | 0 | bomba de combustível |
| 1400 | D | janelas em grade, vermelho; vidro largo, vermelho; janelas em grade, verde | 11 m | 60 | 0 | antena da rádio |
