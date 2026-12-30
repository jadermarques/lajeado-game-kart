# Desenhos em texto

Todos os desenhos são grades de pontos coloridos escritas em texto. **Não abra os arquivos inteiros**: carregue-os no jogo.

## Formato
`{"w": largura, "h": altura, "cores": ["#rrggbb", ...], "linhas": [...]}`

- Cada linha da lista é uma linha do desenho, de cima para baixo, feita de trechos separados por espaço: `quantos.cor`. Exemplo: `3.- 6.0 3.-` = 3 pontos vazios, 6 pontos da cor 0 e 3 vazios.
- `-` é vazio (transparente). O número é a posição na lista `cores`, a partir de 0.
- `5x ` no começo repete a linha 5 vezes.
- Cor com `*` no fim (`#ffffff*`) é ponto **aceso**: não escurece à noite.
- `faixa-largada.json` é mais simples: `#` é letra, `.` é fundo.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| cenario.json | árvores, postes, semáforos, carros, igrejas, totens e outros (lista em SPR-13) |
| torcida.json | 32 pessoas da torcida e o frentista, 2 quadros cada |
| estudantes.json | 8 estudantes e 6 pessoas em cadeiras, 2 quadros |
| itens.json | caixas, casca, pinhão, respingos |
| icones.json | ícones do item no painel: item1 chimarrão, item2 bergamota, item3 pinhão |
| paineis.json | anúncios de LED; `media` é a cor que ilumina a pista |
| pinturas-centro.json | fachadas pintadas do centro |
| ceu-512.json | faixa do céu, com morros e prédios ao longe, para largura 512 (em outras larguras e qualidades, amplie na proporção) |
| karts/N-nome.json | 16 ângulos e o retrato de cada piloto |
| podio/ | pilotos em pé, pódio e troféus |
