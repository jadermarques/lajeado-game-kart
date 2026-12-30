# Lajeado Bit Kart

Corrida de kart pseudo-3D (estilo 16 bits) pelas ruas reais de Lajeado (RS), com prédios do Overture Maps, fachadas conferidas no Street View, relevo real, torcida, clima e pódio. Versão atual: **0.14.0** (18 dez 2026).

**Jogar no navegador:** https://jadermarques.github.io/lajeado-game-kart/

## Circuitos

1. **Centro** (`data.json`, 1,56 km, 3 voltas): Benjamin Constant, Alberto Torres, Bento Gonçalves, Fialho de Vargas e Júlio de Castilhos até o posto Faleiro.
2. **BR-386** (`data2.json`, 8,2 km): da Fruki pela Pasqualini até o Faleiro, depois a BR até o retorno sob a ponte do Taquari. Fim de tarde até o anoitecer.
3. **Taquari** (`data3.json`, 7,8 km): centro, Praça da Matriz, beira do rio, Havan, ponte e BR. Inverno com chuva.
4. **Univates** (`data4.json`, 7,2 km): Pasqualini, campus da Univates e Av. Piraí. Sol ou chuva, com poças.
5. **Ponte de Ferro** (`data5.json`, 7,6 km, só largada e chegada): Av. ACVAT, viaduto da BR-386, Parque do Imigrante, Alberto Müller, Univates, Rua Sabiá, Pasqualini e Ponte de Ferro. É aberto (`p2p:1`): a prova vai de `s0` a `fin`.
6. **Jardim Botânico** (`data6.json`, 7,8 km, só largada e chegada): larga no mesmo ponto do centro, Prefeitura, volta na Praça da Matriz, Júlio de Castilhos, Av. Benjamin Constant, 7 de Setembro, Carlos Spohr Filho, retorno embaixo da RS-130 e chegada dentro do Jardim Botânico. `D.bx` = prédios feitos à mão do centro que cabem ao lado; `over` = viaduto com trânsito em cima.
7. **Lajeado by Night** (`data7.json`, 8,4 km, só largada e chegada, noturno): centro, Parque dos Dick, beira do Taquari, Parque Ney Santos Arruda, Prefeitura, Júlio, Triângulo da Faleiro, por dentro do Lajeado Shopping (`D.mall`), torre da Lyall e chegada no Parque Histórico. `night` liga `nightPost` (luzes em `NLT`); cenas em `night7()`; para regerar: `scripts/circuito7/circ7.py` (`fill7.py` preenche o centro).

## Como jogar

Os arquivos `game.js` e `data*.json` são carregados pelo `index.html`, então ele precisa ser servido por um servidor web (abrir o arquivo direto não carrega os JSON). Por exemplo, nesta pasta:

```
python3 -m http.server 8000
```

e abra http://localhost:8000.

Versão online (GitHub Pages): https://jadermarques.github.io/lajeado-game-kart/

A tela inicial pergunta como jogar (↑ ↓ e ENTER): CORRIDA AVULSA (depois escolhe o circuito com ← →), CAMPEONATO (os 7 circuitos em ordem; qualificação de 2 voltas só no primeiro, depois o grid é a ordem de chegada da etapa anterior; pontos 10-7-5-3-2-1, última etapa em dobro; no fim, clipe do campeão e pódio; salvo no navegador) ou ONLINE. A linha TELA troca o modo de tela com ← → (PC, TV ou CELULAR), F liga a tela cheia, O abre a corrida online, T mostra os recordes, Q troca a qualidade (LEVE = metade da resolução, padrão na TV e no celular; NORMAL; ALTA = dobro, padrão no PC; AUTO = o jogo baixa sozinho se pesar). O modo de tela é escolhido sozinho (TV pelo navegador, celular pela tela de toque) até alguém trocar com ↑ ↓. Para medir o desempenho num aparelho, abra o endereço com `?perf` e veja `lbkPerf` no console (tempo de desenho) e C abre a configuração do controle (padrão PS4: X acelera, quadrado freia, R1 pula, bolinha usa o item, OPTIONS pausa).

## Pastas

| Caminho | O que é |
|---|---|
| `index.html`, `game.js` | Página e código do jogo. A versão fica na const `VERSION`. |
| `data.json` ... `data6.json` | Pista, prédios, relevo e locais de cada circuito. |
| `scripts/circuito2..6/` | Scripts que montaram cada circuito (traçado, alargamento, Street View). |
| `scripts/benjamin/`, `scripts/alberto-torres/` | Ajustes das fachadas pelas fotos. |
| `scripts/sv-centro-notas.md` | Notas do Street View do centro. |
| `imagens/` | Capturas de cada versão. |
| `HISTORICO.md` | Histórico de versões. |

Personagens, itens e nomes são originais: pilotos Capi (capivara), Seu Arno, Vó Lurdes, Duda, Prof. Lia, Jonas, Tchê e Robô Rio; itens chimarrão (turbo), casca de bergamota e pinhão.

## Numeração

MAIOR.MENOR.CORREÇÃO: circuito ou grande novidade sobe o MENOR; ajuste ou correção sobe a CORREÇÃO.

## Corrida online

ENTER na tela inicial abre o menu (CORRIDA AVULSA ou ONLINE); a tecla **O** vai direto ao online. Cada jogador digita o nome (sem teclado, ENTER usa um nome pronto) e vê a lista de salas abertas, que se atualiza sozinha. Quem cria a sala escolhe o circuito e se ela é ABERTA (aparece na lista; usa os códigos fixos 0001 a 0008, que o jogo sonda para montar a lista, porque o servidor do PeerJS não lista as salas) ou PRIVADA (código sorteado de 4 números, fora da lista). O código e o link (`?sala=1234`) continuam valendo para os dois tipos. Os navegadores se ligam direto (WebRTC). O servidor público gratuito do PeerJS só serve para os dois se acharem; o arquivo `peerjs.min.js` (PeerJS 1.5.5) vai junto no site. Quem cria a sala escolhe circuito e cilindrada e roda os karts do computador; o kart de cada amigo chega pela rede. A sala aceita até `NETMAX` jogadores (hoje 2; o código já suporta 8). Para testar sem internet: `?ps=127.0.0.1:9000` usa um PeerServer local.

## Especificação do jogo
A pasta [`especificacao/`](especificacao/LEIA-ME.md) descreve o jogo inteiro em texto (regras, telas, circuitos, desenhos e testes), para refazê-lo ou alterá-lo em outra ferramenta. Ela é atualizada quando pedido; a versão que ela descreve está em [`especificacao/MUDANCAS.md`](especificacao/MUDANCAS.md). Não vai para o site.
