# 16 · Online e publicação

## Ligação
- **NET-01** Corrida entre navegadores (WebRTC) com a biblioteca PeerJS 1.5.5, que só serve para achar a sala, no servidor público dela. STUN: `stun.l.google.com:19302` e `stun1.l.google.com:19302`. Sem TURN: algumas redes fechadas podem não ligar.
- **NET-02** Até 2 pessoas por sala; as outras vagas são da IA. O desenho aceita até 8; deixe o limite em um só lugar (NETMAX).
- **NET-03** Estrela: quem cria é o **dono**, que conduz a IA e repassa tudo. Cada pessoa calcula a física do próprio kart.
- **NET-04** Nome da sala no servidor: `lbkart-` + 4 algarismos. **Aberta**: 0001 a 0008, a primeira livre. **Privada**: sorteada de 1000 a 9999.
- **NET-05** Lista: o servidor não lista salas, então o jogo pergunta às 8 a cada 10 s; cada uma responde e desliga. Some depois de 25 s sem resposta. Link: `?sala=NNNN` entra direto (pede o nome na primeira vez).
- **NET-06** `?ps=endereço:porta` usa outro servidor PeerJS, para testes.

## Mensagens (JSON, campo `t`)
- **NET-10**

| t | De → para | Conteúdo |
|---|---|---|
| info | dono → quem sonda | nome, circuito, cilindrada, pessoas, máximo, situação (wait, select, race), versão |
| hello | convidado → dono | nome e piloto |
| welcome | dono → convidado | número dele, circuito, cilindrada |
| full | dono → convidado | sala cheia ou já correndo |
| loaded | convidado → dono | terminou de montar o circuito |
| players | dono → todos | lista: número, nome, piloto, pronto |
| sel / cc | quem trocou / dono | piloto / cilindrada |
| toselect | dono → todos | ir para a escolha de piloto |
| start | dono → todos | grid (piloto e pessoa por vaga), chuva, cilindrada, circuito, poças |
| st | todos, a cada 50 ms | estado de cada kart local: vaga, x, y, rumo, movimento, v, altura, progresso, volta, chegada, rodopio, derrapagem, turbo, desclassificação |
| ev | quem fez | casca, pinhão, remoção de um deles, caixa apanhada |
| ping / pong | todos, 1 s | tempo de ida e volta |

- **NET-11** Kart de fora: estime a posição (última + velocidade × idade, até 0,25 s) e aproxime 14 por segundo. Erro maior que 12 m: pule direto.
- **NET-12** Rodopio por casca ou pinhão é decidido por quem conduz o kart atingido.

## Fluxo
- **NET-20** Largada só quando todos estão prontos; o dono aperta. Os pilotos não se repetem: em conflito, pega o próximo livre. As pessoas largam no meio do grid.
- **NET-21** Sem pausa. Esc sai da sala. Só o dono troca a cilindrada, corre de novo ou volta aos pilotos.
- **NET-22** 10 s sem notícia ou aba fechada = saiu: o kart vira IA e aparece "NOME SAIU". Se o dono cai, o convidado vê "CONEXÃO PERDIDA" e termina sozinho.
- **NET-23** Entrar tem limite de 15 s: "SALA N NÃO ENCONTRADA". Outros avisos: SALA CHEIA, JÁ ESTÁ NA CORRIDA, TODAS AS SALAS ABERTAS ESTÃO OCUPADAS, SEM INTERNET PARA O MODO ONLINE, LINK COPIADO.
- **NET-24** O jogo mostra, mas não compara, a versão dos dois lados. Os dois devem recarregar a página depois de uma publicação.
- **NET-25** Trate tudo que chega como dado de fora: confira tipos, corte o nome em 12 letras e nunca o escreva como HTML.

## Publicação
- **PUB-01** Site estático (por exemplo, GitHub Pages), sem servidor próprio. Copie só os arquivos que o jogo usa.
- **PUB-02** Contra versão velha guardada: grave na publicação um `v.txt` com a marca da versão; a página lê esse arquivo sem cache e pede todo o resto com `?v=marca`.
- **PUB-03** Suba o número da versão (GER-02) a cada publicação e anote em um histórico.
- **PUB-04** A fonte vem do Google Fonts; se possível, guarde uma cópia no site.
