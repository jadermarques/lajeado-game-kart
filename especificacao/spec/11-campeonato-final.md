# 11 · Campeonato, clipe do campeão e pódio

## Regras
- **CAM-20** Quatro etapas, na ordem dos circuitos, com o mesmo piloto e a mesma cilindrada.
- **CAM-21** Pontos do 1º ao 6º: 10, 7, 5, 3, 2, 1. **A última etapa vale o dobro.** Abandono e desclassificação: 0.
- **CAM-22** Desempate: mais vitórias; mais 2ºs; mais 3ºs; menor média de chegada; número do piloto.
- **CAM-23** Qualificação **só na 1ª etapa**: o jogador sozinho, sem itens, 2 voltas (1 nos circuitos de volta única); vale a melhor. Tempo de cada rival = volta simulada (IA sozinha, h = 0,97, melhor volta lançada) × fator da cilindrada × (1 + 1,1·(0,97 − h)) × sorteio de ±0,6%. Sem tempo larga em último. A simulação anda 400 passos por passo de jogo, para não travar.
- **CAM-24** Da 2ª etapa em diante o grid é a ordem de chegada da etapa anterior.
- **CAM-25** Salvo no navegador depois de cada etapa. Ao escolher CAMPEONATO com um salvo: CONTINUAR, NOVO CAMPEONATO, VOLTAR. Sair no meio de uma etapa faz refazer aquela etapa.
- **CAM-26** Telas: `intro` (etapa e classificação), `qres` (grid da qualificação), `table` (classificação, com os pontos da etapa), `end` (campeão). Textos e posições em `referencia/telas-campeonato.md`.

## Gravação dos lances
- **CLP-01** Durante as corridas do campeonato (não na qualificação nem no online) guarda, 10 vezes por segundo, os últimos 4,4 s: posição, rumo, pulo, progresso, derrapagem e carga dos karts a menos de 75 m, e cascas e pinhões a menos de 60 m.
- **CLP-02** Lances e notas: ultrapassagem 4 (só depois de 4 s; conta quando o rival passa de 1,5 m à frente para 1,5 m atrás), +3 se assumiu a ponta, +1,5 na parte final, até +2 em curva, +1 com turbo, +1 no molhado; pinhão que acerta 4,5; largada foguete 3; derrapagem com carga > 2 terminada em turbo 2; chegada 8 se venceu, 3 se 2º ou 3º, 1 nos demais. Dois lances juntos viram um: soma 80% da nota do segundo.
- **CLP-03** Salva os 4 s em volta: termina 1,6 s depois do lance (1,9 s na chegada). Guarda os 3 melhores de cada etapa e sempre a chegada.

## Clipe (só para o campeão)
- **CLP-10** 20 s com até 5 lances de duração igual: a melhor chegada fecha; antes, o melhor de cada etapa e depois os de maior nota, a pelo menos 3 s um do outro, em ordem de corrida.
- **CLP-11** Tempo de cada lance: os primeiros 32% da duração mostram 40% da ação; dos 32% aos 72%, câmera lenta (mais 23%); o resto, os 37% finais. "CÂMERA LENTA" pisca no canto.
- **CLP-12** Câmera atrás do kart, girando de um lado ao outro (0,30 a −0,30 rad), a uma distância de 8 m × (1,12 − 0,27·sen(π·u)), sem entrar na parede; o lado alterna entre lances. O clima daquela corrida é refeito.
- **CLP-13** Desenhe os quadros antes, durante as telas de resultado e classificação (20 por segundo no PC, 15 nos outros), e guarde como JPEG. O que faltar é feito com o aviso "MONTANDO O SEU CLIPE..." e uma barra.
- **CLP-14** Tela: tarja preta em cima (40) com "★ MELHORES MOMENTOS ★" e "PILOTO · CAMPEÃO 100cc"; tarja embaixo (48) com a legenda, que entra pela direita em 0,25 s, e "ETAPA n · CIRCUITO". Clarão branco de 0,18 s a cada corte; escurece nos 0,6 s finais. Enter pula.
- **CLP-15** Legendas: "PASSOU X E ASSUMIU A PONTA!", "ULTRAPASSAGEM SOBRE X", "N ULTRAPASSAGENS SEGUIDAS!" (ou "E A LIDERANÇA!"), "PINHÃO NA MOSCA: X", "LARGADA FOGUETE!", "DERRAPAGEM COM TURBO!", "VITÓRIA!", "CHEGADA EM 2º LUGAR".

## Pódio (sempre, para todos)
- **POD-01** Acontece na largada do centro. O centro do pódio está em s = S0 − 5. A câmera fica atrás dele, olhando no sentido da pista, de 9,4 m a 7,9 m em 8 s, balançando 0,1 rad de lado.
- **POD-02** Pódio de 6,2 m: degraus de 1,94 m; 1º no meio (1,15 m), 2º à esquerda, em −1,95 (0,8 m), 3º à direita, em +1,95 (0,5 m); tampos #ffd23f, #d5dbe2, #d98a4a. Desenhos em `arte/podio/` (`dn` braços baixos, `up` e `up2` erguidos, `l0`, `l1` e `r0`, `r1` andando), 1,54 m de largura.
- **POD-03** Entrada: 3º em 1 s, 2º em 3,6 s, campeão em 6,2 s. Cada um entra andando de lado por 1,5 s, pula para o degrau em 0,55 s e comemora.
- **POD-04** Um dirigente de terno atravessa na frente de 8,6 s a 15,2 s e entrega os troféus: 3º em 10 s, 2º em 11,7 s, campeão em 13,4 s. O troféu voa até as mãos em 0,5 s, com 30 fagulhas.
- **POD-05** Festa a partir de 14,6 s: fogos a cada 0,55 s, espumante dos três, papel picado (40 pontos desde os 8 s, 130 na festa), pulos. Torcida: 34 pessoas em 4 filas de cada lado.
- **POD-06** Tarja embaixo: "PÓDIO DO CAMPEONATO · 100cc"; depois "3º LUGAR: NOME" e pontos; no fim "VOCÊ É O CAMPEÃO!" ou "NOME É CAMPEÃO!" e "ENTER: classificação final".
- **POD-07** Enter antes da entrega ao campeão adianta para 12,4 s; depois, vai para a classificação final, que tem VOLTAR AO INÍCIO e VER A FESTA DE NOVO. Se o jogador é o campeão, cai papel picado também ali.
