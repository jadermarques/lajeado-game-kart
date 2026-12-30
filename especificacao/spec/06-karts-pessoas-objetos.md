# 06 · Karts, pessoas e objetos

## Desenhos na cena
- **SPR-01** Um desenho (sprite) é uma grade de pontos que fica sempre de frente para a câmera. Largura em metros dada pelo objeto; altura na proporção da grade. A base fica no chão do ponto + z.
- **SPR-02** Escala = 360/p (p = profundidade). Pule se p < 0,8, se p passa do alcance (300 m; 230 no CELULAR) ou se cai a mais de 240 pontos fora da imagem. Desenhe do mais longe para o mais perto, sem suavização. Um ponto só é coberto se a profundidade guardada for menor que p − 0,3. Neblina como na CHA-03.
- **SPR-03** Grades em `arte/`; formato em `arte/LEIA-ME.md`. Ponto vazio não pinta.

## Objetos fixos (`cena-objetos.json`)
- **SPR-10** Cada objeto: [desenho, x, y, z, largura, faseAnimacao, especial, elevacao]. Com faseAnimacao, o nome recebe no fim o quadro 0 ou 1: parte inteira de (tempo·v + fase) resto 2, com v = 5 na corrida e 2,5 fora dela. Ex.: `fan12` vira `fan120` ou `fan121`.
- **SPR-11** Especiais:

| especial | Desenho mostrado |
|---|---|
| semaforoLargada | `light0` a `light4`, conforme as luzes da largada (COR-02) |
| semaforoRua | `tl2` (verde) por 8 s, `tl1` por 2 s, `tl0` por 4 s |
| led | painel do Posto Faleiro: anúncio troca a cada 4,5 s; `led` + (2·anúncio + quadro), com 1,4 quadro por segundo; ordem sorteada ao carregar |
| outdoor | `duo` + (2·anúncio + quadro): 4 anúncios de 4 s, 1,4 quadro por segundo |
| antena | `antena0` e `antena1`, 1,5 troca por segundo |

- **SPR-12** No inverno, `tree` vira `treew` (árvore quase sem folhas).
- **SPR-13** O que é cada desenho:

| Desenho | O que mostra |
|---|---|
| tree, treew | árvore de copa redonda em 3 verdes; árvore de inverno |
| fan0–fan31 | torcida: homem, mulher, loira de salto, criança, idoso, terno; acenam, aplaudem, usam bandeira, celular ou bengala |
| fren | frentista do posto, uniforme vermelho e amarelo, bandeira branca |
| stu0–stu7 | estudante com mochila, andando |
| chair0–chair5 | pessoa sentada em cadeira de praia |
| cav | cavalete listrado de vermelho e branco, fecha rua |
| pole, light | poste e semáforo da largada |
| stop | ponto de ônibus de telhado azul, "ÔNIBUS" |
| pillar, pump | pilar e bomba do posto |
| flag0, flag1 | pessoa com bandeira quadriculada |
| church, church2 | torre da igreja; frente da igreja |
| statue | réplica verde da Estátua da Liberdade, com tocha, em pedestal de pedra (Havan) |
| box0–box7 | cubo com "?" branco; 8 cores do arco-íris |
| tl0–2, jcar0–2 | semáforo de rua; carro parado de lado |
| ceatsign, b130 | placa CEAT; faixa azul "130 ANOS" |
| umtotem, utotem, uboard, ubld, ccult, sicr | totem verde da Unimed; totem azul, painel e prédio da Univates; Centro Cultural; Sicredi |
| truss | ponte de treliça vermelha |
| wtower, chimney, silo, mcm | caixa d'água da Desco em torre de treliça, chaminé de tijolo, silo da Fruki, totem de lanchonete |
| duo, antena, piram | outdoor com painel de LED; antena da rádio; pirâmide de vidro |

- **SPR-14** Pedestres (`pedestres`, só na Univates): andam entre a e b com velocidade v (sinal = sentido), a 0,5 m da parede, com o desenho `stu` + tipo, 6 quadros por segundo. Ao chegar ao fim, voltam. Com `afasta` = 1 saem da calçada para longe da pista a 80% da velocidade e, depois de 9 m, reaparecem em ponto sorteado do trecho. Não aparecem onde `calcadaLivre` é 0.
- **SPR-15** Na corrida: caixas de item (`box0` a `box7`, 10 quadros por segundo, 1,3 m, flutuando entre 0,25 e 0,55 m), casca `peel` (1 m), `pinhao` (0,7 m, a 0,2 m do chão).
- **SPR-16** Festa no circuito 1: com o jogador entre os 3 primeiros, a menos de 160 m da chegada na última volta ou depois de chegar, duas pessoas com bandeira quadriculada (2,1 m) nas bordas da largada, 7 quadros por segundo. Depois da chegada entre os 3, 14 torcedores correm atrás do kart, pulando até 0,22 m.

## Karts
- **KAR-01** Cada kart é um conjunto de caixas e esferas (`pecasKart` em `dados/pilotos.json`): caixa = [x0, x1, y0, y1, z0, z1, cor]; esfera = [x, y, z, raio, escala x, escala y, escala z, cor]. x para a frente, y para a direita, z para cima, em metros; o kart mede cerca de 1,95 m por 1,5 m.
- **KAR-02** Há 16 desenhos prontos por piloto (`angulo0` a `angulo15`, 96 × 80). `angulo0` mostra as costas do kart. Escolha: r = rumo do kart − rumo da câmera ao kart (no jogador em derrapagem some 0,35 rad para o lado dela); número = arredondar(r/(2π)·16) resto 16.
- **KAR-03** Largura na cena 3,2 m. A linha do chão fica a 72% da altura da grade.
- **KAR-04** Para refazer um desenho a partir das peças: 30 pontos por metro, câmera 0,42 rad acima do horizonte (retrato: ângulo 0,82π e 0,30 rad), centro em 50% da largura e 72% da altura. Luz por face = 0,55 + 0,6·(normal · (lado −0,45; cima 0,75; profundidade −0,5)), de 0,35 a 1,25. No fim, contorno #141414 de 1 ponto.
- **KAR-05** Sombra: elipse no chão, 42% da largura do kart de cada lado e altura 22% disso; escurece o que está embaixo para 55%. Fica no chão mesmo durante o pulo.
- **KAR-06** Faíscas na derrapagem com carga > 0,9: 10 pontinhos por quadro atrás das rodas, #5fd2ff; com carga > 2, #ff9a1f; todos com um ponto branco ao lado.
- **KAR-07** Kart desclassificado some da pista.
