# 04 · Câmera, chão em perspectiva e relevo

Medidas em pontos lógicos (NORMAL). Na ALTA e na LEVE multiplique horizonte, altura e distância focal por RS.

## Câmera
- **CAM-01** Distância focal F = 360 pontos. Horizonte base H0 = 156. Altura da câmera 3 m acima do chão. Ela fica 8 m atrás do kart, no eixo do rumo da câmera. Centro da imagem CX = metade da largura.
- **CAM-02** O rumo da câmera persegue o rumo do kart: anda 7·dt da diferença por passo (3·dt durante um rodopio, seguindo a direção do movimento). Em derrapagem o alvo é o rumo do kart menos 0,18 rad para o lado da derrapagem.
- **CAM-03** Ponto do mundo (x, y, altura z) na tela: com dx, dy da câmera ao ponto e a o rumo da câmera, profundidade p = dx·cos a + dy·sen a; lado l = −dx·sen a + dy·cos a. X = CX + l·F/p. Y = Y0 + (altura da câmera − z − (altura do chão no ponto − altura do chão na câmera))·F/p.

## Relevo
- **CAM-10** A inclinação da imagem segue 60% da inclinação da pista sob a câmera, com suavização de 3 por segundo. Horizonte Y0 = 156 + 360 × inclinação suavizada − elevação da câmera × 360/8.
- **CAM-11** Nos circuitos com ponte, sobre a ponte a câmera sobe até 2,2 m a mais (transição suave entre 1 e 7 m de altura do chão), com suavização de 2,5 por segundo.

## Chão
- **CHA-01** Pinte de perto para longe. d começa em 1 m e cresce a cada passo para d·1,01 + 0,03 até 720 m. Para cada d, a linha da tela é y = Y0 + 360·(altura da câmera − (altura em s_câmera + d − altura na câmera))/d. Pinte as linhas entre y e a última linha já pintada; se y ficou abaixo dela, o trecho está escondido atrás de uma lomba.
- **CHA-02** Na linha pintada, o ponto do mundo sob a coluna X é câmera + d na direção do rumo + (X − CX)·d/360 para o lado. A cor vem do mapa do chão, sem suavização. Fora do mapa: grama #5f8f45.
- **CHA-03** Neblina do chão: mistura com a cor da neblina em (d − A)/B, de 0 a 0,9. A = 110 e B = 420, cor #cfe9f7. No inverno A = 70, B = 330, cor #c4ccd3.
- **CHA-04** Profundidade gravada para o chão: 1,2·d + 3 (folga para não cortar o que está ao lado da pista e ainda esconder o que está atrás da lomba).
- **CHA-05** Perto da ponte são duas passadas: primeiro o chão de baixo plano (altura 0, profundidade infinita); depois só o tabuleiro, nas colunas entre −tabuleiroEsq e +tabuleiroDir, onde a altura passa de 0,03 m, com profundidade d + 0,6.

## Céu
- **CEU-01** Faixa panorâmica que gira com a câmera. Largura total = largura da imagem × 2π / (2·arctan(metade da largura / 360)); altura 156. Coluna = rumo/(2π) × largura total. Sobe e desce junto com o horizonte; acima e abaixo do limite repete a primeira ou a última linha.
- **CEU-02** De cima para baixo: degradê #2f7de0, #8cc8f5 aos 70% e #cfe9f7 embaixo. 16 nuvens em blocos: cada uma com largura de 40 a 120, y de 12 a 72, 5 retângulos de 10 de altura que se sobrepõem, alternando #eef6fd e #ffffff (os brancos 6 mais altos), e uma sombra #d6e6f3 de 3 de altura embaixo.
- **CEU-03** Três cadeias de morros em ondas, de trás para frente: #7d9bb8 (até 44 de altura, base 12 acima do fim), #4f7f5a (32, base 6) e #3c6a42 (18, base 0). Depois 70 prédios em silhueta #6f8aa3, de 8 a 24 de largura e 12 a 56 de altura.
- **CEU-04** Uma versão pronta para largura 512 está em `arte/ceu-512.json`.

## Mapa do chão (textura)
- **CHA-10** Imagem vista de cima com `res` pontos por metro (3 no centro, 2 nos outros; dobro na ALTA, metade na LEVE), cobrindo `box` de mapa.json [xmin, xmax, ymin, ymax]. Só precisa existir a até `tex` metros da pista (520 m perto de pontes). Guarde em blocos de 256 × 256 para economizar memória.
- **CHA-11** Pinte nesta ordem:
  1. Grama #5f8f45 com manchas de 3 a 6 pontos: #55833e, #6a9a4c, #4f7a39, #73a253 (800 por bloco).
  2. Água (`water`): #3f86b8 com riscos claros #9fd0ea de 2 a 5 m × 0,25 m.
  3. Ruas (`roads`: [tipo, nome, pontos]): traço #b9b2a3 com largura da rua + 5 m, depois #4d4f55 com a largura da rua. Larguras em `constantes.json` (motorway 16, trunk 14, primary 13, secondary 12, tertiary 10, residential 8, unclassified 8, living_street 7, service 5); outros tipos não são pintados.
  4. Prédios (`blds`: [_, contorno] e `b3`: [altura, _, nome, contorno]): sombra rgba(20,30,20,.45) deslocada 1,6 m para leste e sul; telhado em 8 cores alternadas #b0553a, #c46a45, #8e8e8e, #a3a3a0, #d9d2c2, #9c4a32, #7d7f86, #c9b38a (cor número 7·k resto 8); contorno #3b3631 de 0,5 m. "Posto Faleiro" usa #bdb9b1.
  5. Calçadas: do eixo até a parede de cada lado + 0,3 m. #cfc6b2; no tipo 4 #6f9a52 (mato); no tipo 3 #8a8f86. Nas calçadas, pontinhos #c2b9a5 de 0,12 m a cada 1,2 m.
  6. Asfalto: borda clara #ece7da de 0,25 m além da largura, depois #56585e.
  7. Paralelepípedo nos trechos `cobble`: fundo #6e6a63 e pedras de 0,38 m em #5f5b55, #7d786f, #57534d, #857f75, 26 por amostra.
  8. Faixas de pedestres `zebra`: barras #efefe8 de 0,5 m de largura a cada 0,9 m, com 3,2 m de comprimento no sentido da pista.
  9. Remendos #4a4c51 de 0,4 m, um a cada 8 m, em posição lateral variada.
  10. Linhas (CHA-12), zebras de curva (CHA-13), largada (CHA-14).
- **CHA-12** Linhas do asfalto:
  - Circuito 1: onde a meia largura passa de 5,6 m, duas linhas tracejadas #f2f2f2 em ±1/3 da meia largura (0,18 m, traço 3 m, vão 6 m). Nos outros trechos, uma linha amarela central #f2c230 (traço 3, vão 5). Bordas #f0f0f0 de 0,18 m, a 0,45 m do fim do asfalto.
  - Circuitos 2 a 4: 0,36 m de largura, traço 4 e vão 8. Meia largura > 6,5: duas tracejadas; de 4,4 a 6,5: uma tracejada branca central; menor: nenhuma. Borda esquerda amarela #f2c230 e direita #f0f0f0.
- **CHA-13** Zebra de curva: onde a curvatura passa de 1/45 (raio menor que 45 m), faixa de 1,2 m nas duas bordas, de 0,1 m para dentro a 1,1 m para fora, alternando #e33b2e e #f4f4f4 a cada 2 m.
- **CHA-14** Largada em S0: xadrez de 2 fileiras de 1 m, com quadros de cerca de 1 m, #111111 e #fafafa. Oito marcas de grid brancas (2,4 m × 0,3 m) em S0 − 8 − 7·g, no lado da vaga. Em S0 + 18, "LAJEADO" pintado atravessado, letras de 3 m, rgba(255,210,63,.85), legível para quem chega.
- **CHA-15** Sob as pontes, onde outro trecho da pista fica a menos de 13 m, repinte o tabuleiro liso por cima das linhas do trecho de baixo.
- **CHA-16** Poças são pintadas neste mapa durante a corrida (ver 07) e apagadas depois.
