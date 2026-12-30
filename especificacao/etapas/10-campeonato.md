# Etapa 10 · Campeonato, clipe e pódio

## Leia, nesta ordem

- `spec/11-campeonato-final.md`
- `spec/12-telas-menus.md`
- `spec/15-som-musica.md`
- `referencia/telas-campeonato.md`
- `arte/podio/`

Arquivos `.json`: carregue no programa, não abra inteiros.

## Entregue

1. Quatro etapas, qualificação, pontos, desempate e salvar (CAM-20 a CAM-26).
2. Gravação dos lances e clipe de 20 s (CLP-01 a CLP-15).
3. Pódio e festa (POD-01 a POD-07), com torcida e as duas músicas do final (SOM-20, MUS-13, MUS-14).
4. Deixe um atalho de teste, só com `?teste=1`, para abrir o clipe e o pódio sem correr tudo.

## Confira

```
node especificacao/testes/rodar.mjs <pasta do jogo> telas musica
```

Corrija até passar. Se uma falha for de uma etapa que ainda não chegou, diga qual é e siga.

Rode também, uma vez, os grupos das etapas anteriores: nada pode ter quebrado.

## O que mostrar ao dono

Jogue um campeonato em 50cc. A qualificação só existe na 1ª etapa, a última vale o dobro, e no fim há pódio na largada do centro. Se for campeão, vem antes o clipe.

## Ao terminar

Escreva em `PROGRESSO.md`, em até 10 linhas: o que ficou pronto, em quais arquivos, o resultado dos testes e o que ficou pendente. Depois pare e espere o dono pedir a próxima etapa.
