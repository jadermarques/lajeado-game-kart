# 07 · Clima, hora do dia e efeitos

Os efeitos de cor são aplicados à imagem pronta, antes do HUD. "Céu" é todo ponto sem nada desenhado, acima da linha onde o chão começa.

## Anoitecer (circuito 2)
- **CLI-01** A hora t vai de 0 a 1 com o progresso do jogador na volta (prog/L). Na abertura t = 0,15; na contagem t = 0.
- **CLI-02** Luz sobre as cores (vermelho, verde, azul), interpolada: t 0: 1,05/0,93/0,80; 0,45: 0,95/0,70/0,62; 0,72: 0,58/0,52/0,68; 1: 0,34/0,37/0,56.
- **CLI-03** Céu: mistura com um degradê de cima até o horizonte, com força 0,5 + 0,45·t (até 0,9). Cores de cima e do horizonte: t 0: (58,95,168) e (255,179,90); 0,45: (52,58,120) e (240,120,120); 0,72: (22,26,70) e (110,70,110); 1: (6,10,30) e (28,36,80).
- **CLI-04** Sol na direção 2,705 rad até t = 0,5: disco de 13 de raio (255,222,150), halo de 70, descendo de 70 acima do horizonte até o horizonte em t = 0,42. Depois de t = 0,6 aparecem estrelas (cerca de 2 a cada 1.000 pontos, acima de 20 do horizonte).
- **CLI-05** Janelas acendem de t = 0,42 a 0,82 (FAC-15). Janelas acesas e painel de LED não escurecem.

## Inverno (circuito 3)
- **CLI-10** Sempre: céu cinza-claro (perto de 190 em cima e 230 no horizonte, 3/4 da mistura), cores do mundo 3/8 mais próximas do cinza, neblina mais perto (CHA-03), árvores secas. O HUD mostra "INVERNO · 9°C" e, na chuva, "CHUVA · PISTA MOLHADA".

## Chuva
- **CLI-20** Sorteada na largada: 85% no Taquari, 70% na Univates. Cai em **um trecho** da pista, de 1.700 a 3.200 m, que começa pelo menos 500 m depois da largada e termina pelo menos 200 m antes da chegada.
- **CLI-21** "Molhado" (0 a 1) em um ponto: 0 fora do trecho; dentro, cresce de 0 a 1 em 70 m e cai igual na saída.
- **CLI-22** Imagem: a força da chuva persegue o molhado do jogador (8% por quadro). Tudo escurece até 22%; o asfalto ganha brilho azulado; até 170 riscos claros inclinados de 7 a 14 de altura.
- **CLI-23** Na Univates a chuva também traz o tom de inverno, na mesma força; sem chuva há sol forte.
- **CLI-24** Efeitos na direção: ver 08. Mensagens: "CHUVA! PISTA MOLHADA" ao passar de 0,5; "PISTA SECA" abaixo de 0,05.
- **CLI-25** No campeonato, a chuva da qualificação é a mesma da corrida daquela etapa.

## Poças (só circuito 4, quando chove)
- **CLI-30** Quantidade: 50cc 2, 100cc 5, 150cc 8. Raio de 1 a 1,8 m, alongadas 1,4 vez no sentido leste-oeste do mapa.
- **CLI-31** Ficam no trecho molhado (80 m longe das pontas), encostadas em um dos lados, com pelo menos 3,4 m livres do outro; a 150 m umas das outras; nunca nos 70 m depois de uma curva com raio menor que 45 m; nem onde a meia largura é menor que 3,2 m.
- **CLI-32** Pintadas no mapa do chão: borda #3d4148, água #58789a e #6f8fae no meio, ondinhas #b8cfe0.
- **CLI-33** Ao passar em uma: 22 gotas (`drop`) e 4 ondas (`wave`) para o lado; gravidade 14; vida de 0,9 a 1,7 s. Só aparecem de 6,5 a 38 m da câmera.

## Sol forte (circuito 4, sem chuva)
- **CLI-40** Cores do mundo mais quentes: vermelho +16% +10, verde +8% +5, azul −6%. Céu mais fundo: vermelho −25%, verde −12%. Sol na direção −0,75 rad, 120 acima do horizonte: disco de 16 (255,250,225) e halo de 120. Some aos poucos quando começa a chover.

## Painel de LED do Posto Faleiro
- **CLI-50** Está em x −271, y −228, com 8,6 m de largura. Os 5 comerciais inventados têm 2 quadros cada: CUCA DA VÓ / QUENTINHA!; CHIMARRÃO / BOM DIA, LAJEADO!; LAJEADO BIT KART / CAMPEONATO 2027; SORVETERIA / 2 BOLAS R$ 9,90; DIRIJA COM CUIDADO / BOA CORRIDA!
- **CLI-51** No escuro (anoitecer, inverno ou chuva) ele ilumina: halo com a cor média do anúncio (`media` no desenho) e reflexo na pista, uma faixa que desce do poste até a câmera, mais comprida e forte no molhado. Escuridão = maior entre (t − 0,25)/0,45, 0,55 no inverno e 0,7 × chuva.

## Sensação de velocidade
- **CLI-60** Nos circuitos 2 a 4, acima de 28 m/s, 10 a 24 riscos brancos em leque ao redor do centro (256, 200), a partir de 170 de distância, com opacidade de 0,18 a 0,58 até 42 m/s.
- **CLI-61** Paralelepípedo (Alberto Torres, s 530 a 772): a imagem treme até ±1,6 ponto na vertical, conforme a velocidade (máximo em 16 m/s), e há um ronco grave. Entra e sai em cerca de 1/6 s.
