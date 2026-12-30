# Circuito 3 · Circuito do Taquari

Volta única no inverno: céu cinza, árvores sem folhas, 9 °C no painel e chuva em um trecho na maioria das corridas.

O que torna este circuito único:
- **CIR-301** Inverno sempre (CLI-10) e 85% de chance de chuva (CLI-20).
- **CIR-302** Trecho da beira do Rio Taquari (cerca de 2380 a 3050): pista mais larga, rio e moinhos de Estrela do lado direito, ponte ao fundo.
- **CIR-303** Praça da Matriz (1915, esquerda) com a Igreja Matriz de vitrais em frente (1925, direita).
- **CIR-304** Duas passagens de ponte: 3392 a 3852 e 4720 a 5180, com 8 m.

Dados prontos em `dados/circuito-3/`. s = metros ao longo da pista; a largada fica em s = 640, e a volta tem 7.776 m. Esquerda e direita são de quem dirige.

## Ruas

| de | até | rua | largura do asfalto | altura do chão |
|---|---|---|---|---|
| 0 | 738 | Av. Sen. Alberto Pasqualini | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 738 | 1680 | Av. Benjamin Constant | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 1680 | 1914 | Rua Marechal Deodoro | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 1914 | 2010 | Rua Bento Gonçalves | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 2010 | 2094 | Rua Borges de Medeiros | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 2094 | 2484 | Rua Júlio de Castilhos | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 2484 | 2700 | Rua Osvaldo Aranha | 10,0 a 10,0 m | 0,0 a 0,0 m |
| 2700 | 3342 | Rua Italo Reali | 7,6 a 10,0 m | 0,0 a 0,0 m |
| 3342 | 7410 | Rodovia BR-386 | 7,6 a 15,6 m | 0,0 a 8,0 m |
| 7410 | 7776 | Av. Sen. Alberto Pasqualini | 7,6 a 10,0 m | 0,0 a 0,0 m |

Trechos de menos de 28 m, que são cruzamentos, estão só em `pista.json`.

## Curvas

Raio menor que 60 m. Velocidade = o máximo que a aderência permite pela linha ideal no seco (FIS-24).

| de | até | lado | menor raio | giro | velocidade |
|---|---|---|---|---|---|
| 644 | 660 | direita | 42 m | 19° | 152 km/h |
| 722 | 742 | esquerda | 40 m | 25° | 135 km/h |
| 1662 | 1688 | esquerda | 13 m | 81° | 73 km/h |
| 1902 | 1928 | esquerda | 12 m | 83° | 72 km/h |
| 1998 | 2024 | esquerda | 12 m | 83° | 72 km/h |
| 2082 | 2112 | esquerda | 15 m | 81° | 81 km/h |
| 2420 | 2432 | direita | 30 m | 19° | 119 km/h |
| 2438 | 2450 | esquerda | 30 m | 19° | 112 km/h |
| 2468 | 2494 | esquerda | 15 m | 70° | 78 km/h |
| 2690 | 2710 | esquerda | 37 m | 26° | 134 km/h |
| 2820 | 2834 | direita | 46 m | 16° | 182 km/h |
| 2844 | 2866 | esquerda | 23 m | 41° | 125 km/h |
| 2878 | 2890 | direita | 50 m | 13° | 178 km/h |
| 3260 | 3286 | direita | 15 m | 69° | 81 km/h |
| 3920 | 4018 | direita | 20 m | 172° | 91 km/h |
| 4168 | 4202 | direita | 25 m | 61° | 109 km/h |
| 4232 | 4276 | direita | 24 m | 79° | 104 km/h |
| 4494 | 4586 | direita | 20 m | 176° | 88 km/h |
| 7380 | 7436 | esquerda | 27 m | 92° | 98 km/h |

## Caixas de item

Fileiras de 4 em s = 300, 1100, 1700, 2300, 2900, 3450, 4200, 5000, 5800, 6600, 7300.

## Lugares anunciados no painel

- 71: DESCO (esquerda)
- 616: BENOIT (direita)
- 672: POSTO FALEIRO (direita)
- 948: SAÚDE 60+ (esquerda)
- 958: DIAMOND TOWER (direita)
- 1915: PRAÇA DA MATRIZ (esquerda)
- 1925: IGREJA MATRIZ (direita)
- 2500: RIO TAQUARI (direita)
- 2560: MOINHOS DE ESTRELA (direita)
- 2700: PONTE DO TAQUARI (direita)
- 3330: HAVAN (direita)
- 4284: PONTE DO RIO TAQUARI (esquerda)
- 5190: HAVAN · VOLTA (esquerda)
- 6610: FRUKI BEBIDAS (esquerda)
- 6621: FRUKI (esquerda)
- 7701: GALO PNEUS (direita)
- 7757: McDONALD'S (esquerda)

## Letreiros, na ordem da pista

Número = s. Os que ficam a mais de 60 m da pista estão só nos dados.

**Esquerda:** 618 ATACADÃO DOS MÓVEIS; 862 BAH CELULARES; 870 MAIA ÓTICA; 942 SAÚDE 60+ RS; 969 HEMOVALE; 1018 HOSPITAL BRUNO BORN · ATENDIMENTO 24H; 1190 LEBES; 1332 IPIRANGA; 1530 ESCOLA MADRE BÁRBARA; 1659 NEURI VEÍCULOS; 1801 COMETA; 1806 POLLY DOG; 2497 BRAHMA; 2511 SORVETERIA; 4282 PONTE DO RIO TAQUARI; 7036 REDE FOLO.

**Direita:** 72 HONDA; 113 BOMBRICK; 168 POSTO CHARRUA; 232 HOTEL MARIANI; 249 PIRELLI; 274 SUPRI; 302 SENAYR; 322 LOJA PARATI; 354 CORAL; 363 CVC; 408 SICOOB; 506 RACON CONSÓRCIOS; 586 CAMPESTRE; 612 SÓ DE ROÇA; 616 BENOIT; 666 FALEIRO; 731 DA JOLANDA; 826 ZEISS; 842 SORVEBOM; 884 UNIMED; 897 A HORA; 919 PERSONALLIS; 949 STAR MODAS; 959 DIAMOND TOWER; 1035 ESSÊNCIA; 1065 CENTRAL OFFICE; 1077 AGAFARMA; 1110 UNICRED; 1137 TUDO EM GRÃOS; 1184 PURA; 2064 DOM GRILL; 2104 CASA DE CULTURA; 5553 APOMEDIL VEÍCULOS; 5578 MERCEDES-BENZ; 5767 WEICOLO; 5894 INJETO DIESEL; 5948 ABC ATACADO; 6089 POSTO FÓRMULA; 6204 BOI E BRASA; 6317 GARDEN FESTAS; 6733 HYUNDAI; 6832 RENAULT; 6883 CHEVROLET; 7040 SLC MÁQUINAS; 7644 VALECROSS; 7669 GT PNEUS; 7703 GALO PNEUS; 7713 SOS BEBIDAS; 7742 ARTE EM TRANÇA.

## O que se vê de cada lado, a cada 400 m

Resumo do que a cena pronta já traz, para conferir em texto: tipos de prédio mais presentes a até 28 m da pista (receitas em `spec/05-predios-fachadas.md`), altura média, gente, árvores e objetos marcantes.

| s | lado | prédios | altura | pessoas | árvores | marcantes |
|---|---|---|---|---|---|---|
| 0 | E | sacadas, creme; janelas em grade, cinza; janelas em grade, amarelo | 22 m | 32 | 0 | — |
| 0 | D | janelas em grade, branco; Lojas Becker, branco; vidro, cinza-escuro | 9 m | 26 | 0 | — |
| 400 | E | janelas em grade, azul; janelas em grade, cinza-claro; janelas em grade, amarelo | 10 m | 80 | 0 | — |
| 400 | D | janelas em grade, cinza-claro; janelas em grade, branco; vidro largo, vermelho | 14 m | 70 | 0 | painel de LED do Posto Faleiro, bomba de combustível |
| 800 | E | prédio com faixa (estilo Saúde 60+), branco; prédio com faixa (estilo Saúde 60+), amarelo-claro; prédio com faixa (estilo Saúde 60+), creme | 13 m | 31 | 0 | — |
| 800 | D | torre de vidro, azul; janelas em grade, branco; janelas em grade, creme | 22 m | 26 | 0 | totem da Unimed |
| 1200 | E | sacadas, creme; galpão, amarelo; janelas em grade, cinza-claro | 11 m | 27 | 0 | — |
| 1200 | D | janelas em grade, creme; janelas em grade, branco; janelas em grade, laranja-claro | 8 m | 29 | 0 | — |
| 1600 | E | janelas em grade, cinza; galpão, vermelho; vidro, branco | 7 m | 37 | 10 | — |
| 1600 | D | janelas em grade, amarelo-claro; janelas em grade, creme; janelas em grade, branco | 7 m | 31 | 0 | torre de igreja |
| 2000 | E | vidro, branco; vidro, cinza; janelas em grade, verde-escuro | 7 m | 22 | 12 | — |
| 2000 | D | janelas em grade, branco; janelas em grade, vermelho-claro; janelas em grade, azul | 8 m | 22 | 0 | — |
| 2400 | E | janelas em grade, vermelho-claro; janelas em grade, cinza-claro; galpão, amarelo | 8 m | 27 | 0 | — |
| 2400 | D | janelas em grade, creme; janelas em grade, amarelo-claro; janelas em grade, vermelho | 7 m | 25 | 0 | — |
| 2800 | E | nenhum | — | 27 | 0 | — |
| 2800 | D | nenhum | — | 32 | 0 | — |
| 3200 | E | nenhum | — | 5 | 0 | — |
| 3200 | D | vidro, cinza-escuro | 7 m | 7 | 3 | réplica da Estátua da Liberdade |
| 3600 | E | nenhum | — | 0 | 0 | — |
| 3600 | D | nenhum | — | 0 | 1 | — |
| 4000 | E | galpão, amarelo | 7 m | 1 | 0 | — |
| 4000 | D | nenhum | — | 0 | 3 | — |
| 4400 | E | nenhum | — | 0 | 0 | — |
| 4400 | D | nenhum | — | 0 | 8 | — |
| 4800 | E | nenhum | — | 0 | 0 | — |
| 4800 | D | nenhum | — | 0 | 4 | — |
| 5200 | E | nenhum | — | 0 | 0 | — |
| 5200 | D | nenhum | — | 0 | 15 | — |
| 5600 | E | nenhum | — | 0 | 0 | — |
| 5600 | D | janelas em grade, cinza-claro; janelas em grade, amarelo-claro | 7 m | 0 | 8 | — |
| 6000 | E | nenhum | — | 0 | 0 | — |
| 6000 | D | galpão, cinza-claro; galpão, cinza-escuro | 8 m | 0 | 10 | — |
| 6400 | E | nenhum | — | 0 | 0 | — |
| 6400 | D | vidro, azul-claro; galpão, cinza-claro | 8 m | 0 | 6 | — |
| 6800 | E | nenhum | — | 0 | 0 | — |
| 6800 | D | galpão, branco; vidro, cinza-escuro; galpão, cinza-escuro | 7 m | 0 | 8 | — |
| 7200 | E | nenhum | — | 11 | 0 | — |
| 7200 | D | galpão, vermelho | 6 m | 11 | 4 | — |
| 7600 | E | vidro, cinza-escuro | 7 m | 19 | 0 | — |
| 7600 | D | janelas em grade, branco; janelas em grade, vermelho; janelas em grade, laranja-claro | 10 m | 10 | 0 | — |
