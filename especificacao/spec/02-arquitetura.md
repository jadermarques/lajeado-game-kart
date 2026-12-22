# 02 · Arquitetura, estados e laço

## Tecnologia
- **ARQ-01** HTML, CSS e JavaScript puro, sem biblioteca de jogo e sem etapa de compilação obrigatória. Uma tela `canvas` com desenho 2D. A única biblioteca externa é PeerJS 1.5.5, só para o modo online.
- **ARQ-02** A cena da corrida é calculada **ponto a ponto por programa** em uma memória de cores (32 bits por ponto) com uma memória de profundidade do mesmo tamanho. Depois essa memória é copiada para o canvas e ampliada sem suavização. Placar e menus são desenhados por cima com as funções normais do canvas. Usar WebGL é permitido só se todos os testes de cena passarem.
- **ARQ-03** Módulos sugeridos: `dados` (carregar JSON), `pista`, `chao`, `fachadas`, `sprites`, `karts`, `clima`, `render`, `fisica`, `ia`, `corrida`, `campeonato`, `clipe`, `podio`, `telas`, `hud`, `entrada`, `som`, `musica`, `online`, `principal`. Um módulo de regras nunca chama um módulo de desenho.
- **ARQ-04** Números, tabelas e desenhos vêm de `dados/` e `arte/`. Não copie valores grandes para dentro do código.

## Página
- **ARQ-10** Fundo #16143a com um clarão roxo #3b2f8f no alto. De cima para baixo: título "LAJEADO BIT KART" (16 px, #ffd23f, sombra dura #e8433a 3 px), subtítulo "Corrida pelas ruas de Lajeado · 4 circuitos" (9 px, #b9b3ff), a moldura da tela, os botões de toque, a barra de botões e a ajuda do teclado.
- **ARQ-11** Moldura: largura até 768 px, fundo #2a2a33, 12 px de borda interna, cantos de 14 px, contorno #0c0b20. O canvas tem proporção 512:448 (1,142857) e ampliação "pixelated".
- **ARQ-12** Barra: ↺ REINICIAR (#c33a32), ⛶ TELA CHEIA e 🎮 CONTROLES (#4b4796), com sombra dura de 4 px embaixo.
- **ARQ-13** Botões de toque, redondos, 64 px: à esquerda ◀ e ▶; à direita ITEM (#d9a81e), PULO (#3a7bd5), FREIO (#c33a32), ACEL (#2fa84f). Aparecem em tela de toque ou no modo CELULAR. Na tela cheia e no celular deitado ficam sobre a imagem, embaixo, com 60% de opacidade.
- **ARQ-14** Durante a carga aparece embaixo: "Carregando o centro de Lajeado...", depois "Montando as ruas e os prédios..." e "Pintando os karts...".

## Tamanho da imagem
- **ARQ-20** A altura lógica é sempre 448. A largura lógica (WL) vai de 512 a 800, em passos de 4. Em PC dentro da janela é 512. Em TV, celular deitado ou tela cheia: WL = proporção da tela × 448, limitada a 512 e 800.
- **ARQ-21** Menus usam coordenadas de 512 × 448 centralizadas: some OX = (WL − 512)/2 ao x. No HUD, o que fica na borda esquerda usa −OX e o que fica na borda direita usa +OX (ver `13-hud.md`).
- **ARQ-22** RS é a escala da cena: LEVE 0,5, NORMAL 1, ALTA 2. A memória da cena tem WL·RS × 448·RS pontos. O canvas tem WL·CS × 448·CS, com CS = maior entre 1 e RS, para o texto ficar nítido na LEVE. Física e jogo não mudam com a qualidade.

## Estados
- **ARQ-30** O jogo está sempre em um estado:

| Estado | O que é | Sai para |
|---|---|---|
| load | abrindo | title |
| title | abertura com menu | ccsel, cmenu, net, recs, pad |
| ccsel | escolha da cilindrada | circ ou select; Esc volta a title |
| circ | escolha do circuito | loading/select; Esc volta a ccsel |
| select | escolha do piloto | count; Esc volta a circ (ou title no campeonato) |
| loading | montando um circuito | o estado que pediu |
| count | contagem da largada | race |
| race | corrida | done |
| done | jogador chegou ou saiu | result (5 s) ou camp/qres (3 s na qualificação) |
| result | resultado | count, select ou camp |
| cmenu | há campeonato salvo | camp ou ccsel; Esc volta a title |
| camp | telas do campeonato: intro, qres, table, end | count, loading, title |
| clip | clipe do campeão, 20 s | podio |
| podio | cerimônia | camp (end) |
| net | telas do modo online | select, title |
| recs | recordes | title |
| pad | controles | o estado de onde veio |

## Laço
- **ARQ-40** Um quadro por atualização da tela do navegador. dt é o tempo desde o quadro anterior, no máximo 0,1 s.
- **ARQ-41** Ordem do quadro: ler controle; despachar o estado; limpar a lista de teclas "recém-apertadas".
- **ARQ-42** Em `count`, `race` e `done`, o tempo acumula e a simulação anda em **passos fixos de 1/60 s**. Depois a cena é desenhada uma vez, e o HUD por cima.
- **ARQ-43** Ordem de um passo da corrida: respingos e pedestres; contagem (se `count`, para aqui); se em pausa, para; relógio; elástico; qualificação simulada; para cada kart: comandos, física, roleta, voltas, regra do parado; colisões; caixas; cascas; pinhões; parciais; colocação; gravação do clipe; contramão; nome da rua; fim da corrida; paralelepípedo; câmera; som do motor.
- **ARQ-44** Na abertura, em `circ` e em `ccsel`, a cena de fundo é o circuito carregado, sem karts, com a câmera no eixo andando a 14 m/s a partir da largada, coberta por um véu rgba(15,12,50,.55).

## Sorteio
- **ARQ-50** Há um sorteio com semente para tudo que é da pista e da IA: semente nova = (semente × 16807) resto 2147483647; valor = semente / 2147483647. A semente volta a 12345 ao carregar um circuito. Clima, poças, voz da torcida e ordem dos comerciais usam o sorteio comum do navegador.

## Uma janela por vez
- **ARQ-60** Ao abrir ou reiniciar, o jogo avisa as outras abas (BroadcastChannel `lajeado-bit-kart` e, como reserva, localStorage `lbk-last` = identificador:hora). Quem recebe o aviso de outro identificador para o laço e o som e mostra "JOGO ENCERRADO NESTA JANELA". Clicar na tela retoma na abertura e encerra as outras.
- **ARQ-61** Aba escondida suspende o som; ao voltar, retoma.

## O que fica guardado no navegador (localStorage)
| Chave | Conteúdo |
|---|---|
| lbk-cfg | modo de tela, se foi escolhido à mão, qualidade, qualidade automática, botões do controle |
| lbk-rec | recordes por "circuito-cilindrada" (0 a 3 e 0 a 2) |
| lbk-camp | campeonato em andamento |
| lbk-nome | nome do jogador |
| lbk-last | última janela aberta |

## Reiniciar
- **ARQ-70** Tecla R ou botão ↺: volta à abertura de qualquer estado, menos durante a carga. Sai da sala online, esquece a corrida e o clipe em memória. O campeonato salvo continua salvo.
