# Especificação do Lajeado Bit Kart

Esta pasta descreve o jogo inteiro (versão 0.24.0) para outra inteligência artificial refazer o mesmo jogo e, depois, alterá-lo. Ela não leva o código atual. Tudo está em texto, porque a outra IA não vê imagens.

## Como usar
1. Crie um projeto vazio na outra IA, que precisa poder criar arquivos e rodar programas (Node.js).
2. Copie esta pasta inteira para dentro dele, com o nome `especificacao`. Se a ferramenta lê um arquivo de instruções na raiz (como `AGENTS.md`), copie também o `AGENTS.md` para a raiz.
3. Peça: **"Leia especificacao/AGENTS.md e faça a etapa 1."**
4. Olhe o que a etapa pede para conferir ("O que mostrar ao dono"). Se algo estiver diferente, diga em uma frase.
5. Abra uma **conversa nova** e peça a etapa 2. Repita até a 12.

Uma conversa por etapa evita que a IA fique com a memória cheia e se perca.

## Tamanho
Cada etapa manda ler de 2 a 4 arquivos de regras, de até 15 KB cada. Os arquivos grandes são dados, que o programa carrega sem a IA ler.

## O que conferir com os próprios olhos
Os testes comparam números, textos e cores, mas não substituem você. Olhe principalmente o jeito dos karts, a sensação de velocidade, a música e o jogo rodando na TV e no celular.

## Para mudar alguma coisa depois
Diga o que quer; a IA muda a regra aqui e depois o jogo. Os detalhes estão em `MUDANCAS.md`.
