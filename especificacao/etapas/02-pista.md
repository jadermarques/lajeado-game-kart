# Etapa 2 · Pista do centro, câmera, chão e céu

## Leia, nesta ordem

- `spec/03-pista.md`
- `spec/04-camera-chao.md`
- `circuitos/1-centro.md`
- `dados/circuito-1/`
- `arte/ceu-512.json`

Arquivos `.json`: carregue no programa, não abra inteiros.

## Entregue

1. Carregar o circuito 1 e as contas de ponto e projeção (PIS-10 a PIS-12).
2. Mapa do chão pintado em blocos (CHA-10 a CHA-15).
3. Chão em perspectiva com relevo, céu e neblina (CHA-01 a CHA-05, CEU-01 a CEU-04).
4. Câmera que anda sozinha pela pista a 14 m/s.
5. Funções `comprimento`, `ponto`, `projetar`, `corDoChao`.

## Confira

```
node especificacao/testes/rodar.mjs <pasta do jogo> pista chao
```

Corrija até passar.

Rode também, uma vez, os grupos das etapas anteriores: nada pode ter quebrado.

## O que mostrar ao dono

A câmera passeia pelas ruas vazias: asfalto cinza com linhas brancas, calçada clara, ladeira que sobe na Bento Gonçalves e morros no fundo.

## Ao terminar

Escreva em `PROGRESSO.md`, em até 10 linhas: o que ficou pronto, em quais arquivos, o resultado dos testes e o que ficou pendente. Depois pare e espere o dono pedir a próxima etapa.
