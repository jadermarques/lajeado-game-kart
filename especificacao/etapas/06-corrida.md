# Etapa 6 · Rivais, itens, voltas e painel

## Leia, nesta ordem

- `spec/09-adversarios.md`
- `spec/10-corrida.md`
- `spec/13-hud.md`
- `spec/08-fisica.md`
- `referencia/telas-corrida.md`
- `arte/itens.json`
- `arte/icones.json`

Arquivos `.json`: carregue no programa, não abra inteiros.

## Entregue

1. Sete rivais com a direção e a dificuldade (IA-01 a IA-40).
2. Contagem, voltas, colocação e chegada (COR-01 a COR-11).
3. Caixas e itens (ITE-01 a ITE-06), batidas entre karts (FIS-40 a FIS-42) e vácuo (FIS-20, VAC-01).
4. Painel completo e parciais (HUD-10 a HUD-51, COR-20).
5. Funções `voltaIA`, `itemSorteado` e as telas da corrida em `textosDaTela`.

## Confira

```
node especificacao/testes/rodar.mjs <pasta do jogo> fisica voltas itens telas
```

Corrija até passar. Se uma falha for de uma etapa que ainda não chegou, diga qual é e siga.

Rode também, uma vez, os grupos das etapas anteriores: nada pode ter quebrado.

## O que mostrar ao dono

Uma corrida inteira de 3 voltas no centro contra 7 rivais. Pegue caixas com ?, use os três itens e veja a colocação e o mapa. O grupo `telas` ainda acusa as telas das próximas etapas; aqui valem as da corrida.

## Ao terminar

Escreva em `PROGRESSO.md`, em até 10 linhas: o que ficou pronto, em quais arquivos, o resultado dos testes e o que ficou pendente. Depois pare e espere o dono pedir a próxima etapa.
