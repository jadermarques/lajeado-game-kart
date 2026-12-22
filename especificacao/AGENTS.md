# Lajeado Bit Kart: comece por aqui

Você vai construir um jogo de corrida de kart para navegador, em português do Brasil, igual ao original descrito nesta pasta. Você não vê imagens: tudo o que é visual está em texto, com medidas e cores, e os testes respondem em texto.

## Regras de trabalho
1. **Uma etapa por conversa.** Abra `PROGRESSO.md` na pasta do jogo (se existir), veja a última etapa pronta e faça a próxima de `etapas/`. Leia só o que ela manda.
2. **Não abra arquivos `.json` inteiros.** Eles são para o programa carregar. Para olhar, use um comando que mostre poucos campos.
3. **Não invente.** Números, cores, textos e nomes vêm da especificação. Se faltar algo, escolha o mais simples, avise o dono e anote em `PROGRESSO.md`.
4. **Teste antes de dizer que está pronto.** Nunca mude os valores esperados para o teste passar.
5. Textos do jogo exatamente como estão aqui, com acentos. Uma regra tem um código (FIS-20); cite-o nos comentários do programa e nas conversas.
6. O dono não é programador. Fale com ele em português simples, diga o que mudou e o que ele deve olhar.

## Quando houver conflito
Valores medidos em `testes/valores/` > `dados/` > `spec/` > `circuitos/` e `referencia/`. Avise o dono do conflito.

## Onde está cada assunto

| Preciso de | Arquivo | Códigos |
|---|---|---|
| ideia geral, vocabulário, pilotos | `spec/01-visao-geral.md` | GER, PIL |
| tecnologia, página, laço, estados, o que salvar | `spec/02-arquitetura.md` | ARQ |
| pista, posição, grid, configuração do circuito | `spec/03-pista.md` | PIS |
| câmera, chão, céu | `spec/04-camera-chao.md` | CAM-01 a 11, CHA, CEU |
| prédios, letreiros, fachadas comuns | `spec/05-predios-fachadas.md` | FAC-01 a 31, 50 a 53 |
| fachadas de lugares conhecidos e prédios modernos | `spec/05b-fachadas-especiais.md` | FAC-32 a 44 |
| karts, pessoas, objetos | `spec/06-karts-pessoas-objetos.md` | SPR, KAR |
| noite, chuva, inverno, sol, poças | `spec/07-clima-efeitos.md` | CLI |
| velocidade, curva, derrapagem, batida | `spec/08-fisica.md` | FIS |
| rivais e dificuldade | `spec/09-adversarios.md` | IA |
| largada, voltas, itens, vácuo na tela, recordes | `spec/10-corrida.md` | COR, ITE, VAC, REC, RES |
| campeonato, clipe do campeão, pódio | `spec/11-campeonato-final.md` | CAM-20 a 26, CLP, POD |
| telas e menus | `spec/12-telas-menus.md` | TEL |
| painel da corrida | `spec/13-hud.md` | HUD |
| teclado, toque, controle, TV, qualidade | `spec/14-controles-qualidade.md` | CTL |
| som e música | `spec/15-som-musica.md` | SOM, MUS |
| online e publicação | `spec/16-online-publicacao.md` | NET, PUB |
| ruas, curvas e paisagem de cada circuito | `circuitos/` | CIR |
| cada tela, texto por texto | `referencia/telas-*.md` | |
| o que se vê em cada ponto da pista | `referencia/cenas-circuito-*.md` | |
| dados prontos e desenhos | `dados/`, `arte/` (ver `arte/LEIA-ME.md`) | |
| como testar | `testes/LEIA-ME.md` | TST |
| pedir uma alteração | `MUDANCAS.md` | |

## Etapas
1 base · 2 pista · 3 kart · 4 prédios · 5 objetos · 6 corrida · 7 menus · 8 circuitos · 9 som · 10 campeonato · 11 aparelhos · 12 online

## Para alterar o jogo depois de pronto
Ache a regra pelo código ou pela tabela acima, mude a especificação, depois o jogo, rode os testes do assunto e registre em `MUDANCAS.md`.
