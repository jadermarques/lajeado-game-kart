# 12 · Telas e menus

A posição, o tamanho e a cor de cada texto e caixa estão em `referencia/telas-*.md`. Este arquivo diz **como as telas se comportam**. O teste compara os textos com `testes/valores/telas.json`.

## Regras de desenho
- **TEL-01** Coordenadas de 512 × 448, com a origem no canto de cima à esquerda. Numa imagem mais larga, os menus ficam no centro; o fundo vai de borda a borda. O HUD encosta nas bordas (ver 13).
- **TEL-02** Todo texto usa "Press Start 2P", ancorado pelo topo, com uma cópia preta 2 pontos à direita e abaixo. `sem-sombra` na referência = sem a cópia. "esq/meio/dir" diz a que lado do texto o x se refere.
- **TEL-03** Item escolhido: "▶ " na frente e cor #ffd23f; em listas com caixa, fundo #3a35a0. Mexer na escolha e confirmar fazem o som `item`.
- **TEL-04** Confirmar: Enter, Espaço ou X. Voltar: Esc. Mouse e toque: tocar no item confirma; em listas de duas etapas (cilindrada e piloto) o 1º toque escolhe e o 2º confirma.
- **TEL-05** O que pisca: convites para apertar Enter alternam a cada 0,5 s; avisos do HUD, de 0,15 a 0,3 s.
- **TEL-06** Taça: desenho de 14 × 14 células douradas (#ffd23f, sombra #c99a18, brilho #fff3b0), com alças, haste e base. `escala` = tamanho de cada célula em pontos.

## Caminho entre as telas
```
abertura ─ CORRIDA AVULSA → cilindrada → circuito → piloto → corrida → resultado
         ─ CAMPEONATO → (salvo?) → cilindrada → piloto → etapa 1 → qualificação → grid
                        → corrida → resultado → classificação → próxima etapa ... → (clipe) → pódio → final
         ─ ONLINE → nome (1ª vez) → lista de salas → criar / entrar → sala → piloto → corrida
         ─ TELA: PC / TV / CELULAR (← → troca na hora)
qualquer menu: T recordes (só na abertura), C controles, F tela cheia, Q qualidade, M som, R reinicia
```

## Abertura
- **TEL-10** Fundo: a câmera passeia pela pista do circuito carregado a 14 m/s, sem karts, a partir da largada. Por cima, um véu rgba(15,12,50,0.55).
- **TEL-11** Título "LAJEADO BIT" amarelo e "KART" vermelho #ff5a4a. Caixa com 4 linhas: CORRIDA AVULSA, CAMPEONATO, ONLINE e TELA. As três primeiras têm uma explicação embaixo.
- **TEL-12** Rodapé: atalhos e a qualidade atual ("QUALIDADE ALTA (AUTO)"); com controle ligado, soma "CONTROLE LIGADO" em verde. No canto, a versão.
- **TEL-13** ↑ ↓ dão a volta na lista. Na linha TELA, ← → trocam o modo. A letra O abre o online direto.

## Cilindrada, circuito e piloto
- **TEL-20** Cilindrada: três linhas com nome, dificuldade e "até ~N km/h no centro, mais nas avenidas" (N = velocidade base × 3,6). Começa em 100cc e lembra a última.
- **TEL-21** Circuito: nome entre ◀ ▶, ruas e tamanho. Escolher outro que não está montado mostra "MONTANDO O CIRCUITO..." enquanto carrega. A música já é a do circuito escolhido.
- **TEL-22** Piloto: 8 cartões em 2 linhas de 4, com retrato (`retrato` do desenho do kart), nome e descrição em até 2 linhas de 16 letras. ← → andam de um em um e dão a volta. Embaixo, a cilindrada, a melhor volta e o convite.
- **TEL-23** Esc no piloto volta ao circuito (avulsa) ou à abertura (campeonato).

## Outras
- **TEL-30** Recordes: grade de 4 circuitos × 3 cilindradas (melhor corrida, melhor volta, número de corridas) e a lista das últimas corridas do circuito atual. ★ marca a do recorde.
- **TEL-31** Controles: 5 linhas (ACELERAR, FREAR, PULO / DERRAPAGEM, USAR ITEM, PAUSA). Enter espera um botão ("APERTE UM BOTÃO..."), D volta ao padrão, Esc ou C fecha. Aberta na corrida, ela pausa.
- **TEL-32** Resultado, classificação, grid, final e campeonato salvo: ver 10, 11 e a referência.
- **TEL-33** "MONTANDO O CIRCUITO..." em fundo #1d1b4a, com o nome do circuito. Se um arquivo falhar, avise em português e ofereça tentar de novo.
