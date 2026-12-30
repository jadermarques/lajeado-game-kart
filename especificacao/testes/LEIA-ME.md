# Testes: comparar o jogo novo com o original, em texto

`rodar.mjs` abre o jogo em um navegador sem janela, chama funções de teste e compara com os valores medidos no jogo original (`valores/`). A resposta é só texto: o que passou, o que falhou, quanto era esperado e quanto veio.

```
npm i -D playwright && npx playwright install chromium     # uma vez
node testes/rodar.mjs <pasta do jogo>                      # tudo (cerca de 2 minutos)
node testes/rodar.mjs <pasta do jogo> pista fisica         # só alguns grupos
node testes/rodar.mjs <pasta do jogo> cenas --tudo         # mostra todas as falhas
```

Grupos: `pista chao fachadas fisica voltas itens musica telas cenas`. Rode só os grupos da etapa. **Nunca abra os arquivos de `valores/` inteiros**; são grandes. O programa mostra o que importa.

## O que o jogo precisa oferecer
Quando o endereço tem `?teste=1`, o jogo cria `window.kartTeste`, com as funções abaixo. Elas usam **o mesmo código** do jogo, não uma cópia, e podem ser assíncronas. `pronto` vira verdadeiro quando a página terminou de carregar. Nesse modo o laço normal fica parado.

| Regra | Função | O que faz e devolve |
|---|---|---|
| **TST-01** | `carregar(n)` | monta o circuito n (1 a 4), em qualidade NORMAL e largura 512 |
| | `comprimento()` | L do circuito, em metros |
| **TST-02** | `ponto(s, d)` | [x, y, rumo, altura] |
| | `projetar(x, y)` | [s, d], sem posição anterior |
| **TST-03** | `corFachada(parede, pontos)` | para cada [u, h], "#rrggbb" ou `null` (vazio). `parede` tem: estilo, tipo, cor, corAux, luz, loja, zBase, zTopo, u0, u1, caixaNova. Tempo 0, de dia, sem letreiros |
| **TST-04** | `simular(cenario)` | um kart sozinho, no seco. `cenario`: cilindrada (0 a 2), s, d, v, duracao, às vezes `turbo` e `rodopio` em segundos, e `comandos` = [instante, acelera, freia, direção −1 a 1, pulo], cada um valendo até o próximo. O pulo conta como recém-apertado no primeiro passo em que vira 1. Devolve uma linha a cada 0,25 s, a partir de 0: [t, x, y, rumo, v, altura do pulo, progresso desde o início, d, turbo restante] |
| **TST-05** | `voltaIA(cilindrada)` | um rival sozinho (h = 0,97, sem elástico, no seco) parte da vaga 0; {melhorVolta em s, picoKmh}. Mede de passagem a passagem na largada; no centro, a melhor de 2; nos outros, 1 volta lançada |
| **TST-06** | `itemSorteado(colocacao, r)` | 1, 2 ou 3, com r de 0 a 1 no lugar do sorteio |
| **TST-07** | `notasDaMusica(nome)` | {semicolcheias, eventos}: a trilha uma vez, sem pressão. Evento: [segundos, "nota", nota MIDI, duração, onda, volume], [segundos, "bumbo" ou "caixa", volume] ou [segundos, "prato", volume, filtro em Hz]. Nomes: CENTRO, BR-386, TAQUARI, UNIVATES, VINHETA ALEGRE (centro), LAMENTO (centro) |
| | `corDoChao(x, y)` | [r, g, b]: média de 25 pontos do mapa do chão, em 5 × 5 com passo de 0,2 m, em volta de x, y |
| **TST-08** | `cena(s)` | ImageData de 512 × 448 com a imagem da corrida, **sem HUD**: CAPI em 100cc parado no eixo da pista em s, olhando para a frente; câmera já assentada 8 m atrás; altura e inclinação da câmera já nos valores finais; tempo 0; luzes da largada verdes; sem rivais, itens, chuva nem poças; progresso (s − largada) na volta 1; LED no primeiro anúncio |
| **TST-09** | `textosDaTela(nome)` | monta a tela com esse nome e devolve [texto, x, y, tamanho, cor "#rrggbb", "esq"/"meio"/"dir"] de cada texto. Os nomes são os títulos dos blocos em `referencia/telas-*.md`, e os dados de exemplo são os que aparecem lá |

## Tolerâncias
Pista 5 cm. Física: posição 0,6 m e velocidade 0,4 m/s, crescendo com o tempo. Voltas 2%. Fachadas: 1 ponto em 40 (5 nos estilos 40 a 47). Chão: 88% dos pontos. Cenas: 85% dos quadros de 16 × 16 com diferença de cor até 28, fora a área do kart. Telas: 3 pontos.

## Como usar as falhas
1. Corrija na ordem: pista, física, chão, fachadas, cenas. Uma cena falha se a base estiver errada.
2. Em `cenas`, a mensagem diz a região e se ficou mais claro ou mais escuro. Compare com `referencia/cenas-circuito-N.md`, que descreve o que deveria estar ali.
3. **Nunca** mude um valor de `valores/` para o teste passar. Só mude quando o dono pedir uma alteração do jogo; aí anote em `MUDANCAS.md`.
