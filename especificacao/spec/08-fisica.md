# 08 · Física do kart

Vale igual para o jogador e para a IA. Um passo = 1/60 s (dt). Faça as contas **nesta ordem**; a ordem muda o resultado. Confira com `testes/valores/fisica.json`. Estas regras foram refeitas em outro programa só a partir deste texto e deram os mesmos números do jogo.

## O que cada kart guarda
Posição x, y; `a` = rumo do kart; `m` = rumo do movimento; v = velocidade (m/s, negativa em ré); altura do pulo hz e velocidade vertical hv; derrapagem (−1, 0, 1) e carga; turbo, rodopio e aquaplanagem (segundos restantes); direção suavizada; s, d, amostra e prog.

## Velocidade base
- **FIS-01** Cilindrada: 50cc 22; 100cc 31,8; 150cc 38,16 m/s. Multiplicador `vmul` do circuito (vm): centro 1; BR e Taquari 1,83 / 1,782 / 1,782; Univates 1,70 / 1,65 / 1,65. Na IA multiplica também por habilidade × elástico × v da dificuldade (ver 09). Isso é V0.
- **FIS-02** Medido com a IA sozinha no seco, 50/100/150cc: pico no centro 79/116/142 km/h; BR e Taquari 165/240/295; Univates 150/218/269. Os textos dos menus dizem "até 180" e "até 200 km/h"; são textos antigos e aproximados. Mantenha-os até haver pedido de mudança.

## Passo da física
1. **FIS-10 Pulo no ar.** hv diminui 30·dt; hz soma hv·dt, nunca abaixo de 0. No chão, hv = 0.
2. **FIS-11 Preso** (IA, ou qualquer kart depois da chegada): |v| < 2 por mais de 1,5 s e sem rodopio → vai para 3 m adiante, sobre a linha dele (até 3 m do eixo), alinhado, v = 4.
3. **FIS-12 Rodopio.** Se ativo: o rumo gira 13 rad/s, v é multiplicada por 0,25^dt e o kart só se move (passo 17). Dura 1,1 s e zera derrapagem, carga e turbo.
4. **FIS-13 Fora da pista** quando |d| > meia largura + 0,4.
5. **FIS-14 Velocidade máxima** Vm = V0 × (0,55 se fora) + turbo (+8 m/s; +6 se vm > 1).
6. **FIS-15 Rampa.** sl = `inclinacao` da amostra, com o sinal trocado se o movimento m aponta para trás da pista. Vm × (1 − sl·sk), entre 0,76 e dmax (padrões 1,7 e 1,16; Univates 2,4 e 1,2).
7. **FIS-16** Nas rodovias, meia largura > 6,5 e na pista: Vm × 1,06.
8. **FIS-17 Lombada com salto** (centro, meio de 664–684): ao cruzar no chão com v > 17, hv = menor entre 7 e (v − 15)/2.
9. **FIS-18** Jogador entre os 3 primeiros depois da chegada no centro: Vm até 7,5. **Molhado**: Vm × (1 − 0,05·molhado) no jogador, 0,1 na IA.
10. **FIS-19 Preso fora da pista** (jogador): |v| < 1,5 fora ou a menos de 1 m da borda. Em 1,6 s: "SEGURE ↓ PARA DAR RÉ". Em 6 s: volta para 2 m adiante, dentro da pista (1,5 m da borda), alinhado, v = 0, "DE VOLTA À PISTA". Não há torcida empurrando nem outro empurrão.
11. **FIS-20 Vácuo.** Vale se há um kart de 3 a 24 m à frente, a menos de 1,7 m de lado, com v dele > 0,4·V e a minha > 0,5·V (V = cilindrada × vm). Vm × 1,075 e aceleração +2,5. "VÁCUO!" depois de 0,6 s seguidos.
12. **FIS-21 Turbo ativo**: v passa a ser o menor entre Vm e v + 40·dt (acima de Vm, cai direto para ele). Turbo novo nunca encurta o que já existe: vale o maior. **Gravidade na rampa**: se v > 0 ou descendo, v −= sl·15·dt.
13. **FIS-22 Pedais.** kc = maior entre 1 e √(cilindrada/26,5).
    - Acelerando: se v < Vm, v += ((13 − 6·v/Vm)·vm·kc + vácuo)·dt; senão v −= 12·dt.
    - Freando: v −= 26·vm·kc·(1 − 0,45·molhado)·dt; já parado ou em ré, 8 m/s² até −7 m/s. Acelerador ganha do freio.
    - Solto: v se aproxima de 0 a 5 m/s².
    - Fora da pista e acima de Vm: mais −18·dt.
14. **FIS-23 Direção.** A direção suavizada anda 10·dt da diferença até o comando (−1 a 1).
    - Pulo: tecla recém-apertada, no chão e v > 3: hv = 6, hz = 0,01.
    - Começa a derrapar: tecla segurada, caindo do pulo, comando > 0,3 e v > 10; o lado é o do comando.
    - Termina ao soltar a tecla ou v < 8. Carga > 2: turbo 1,1 s; > 1: turbo 0,6 s.
    - Fator de baixa velocidade f: abaixo de 9 m/s, o maior entre v/9 e 0,75·menor(1, v/2,5); senão 1.
    - Giro normal = direção·2,15·f·(1 − 0,25·|v|/V0). Em derrapagem = lado·(1,15 + 0,95·direção·lado)·f; a carga cresce 1 por segundo, ou 1,9 virando para dentro (> 0,3). Em ré o giro inverte.
15. **FIS-24 Aderência.** G = 26 × (1 − 0,45·molhado) × (0,5 em aquaplanagem) × (0,8 fora). Força lateral = |giro·v|. Com força > G e v > 6, ex = força/G:
    - normal: giro × (1 + 0,3·(ex − 1))/ex e v −= (força − G)·0,32·dt;
    - derrapando e ex > 1,35: v −= (força − 1,35·G)·0,12·dt.
    - Depois: rumo a += giro·dt. Sem derrapar, v −= |giro|·v·0,05·dt.
    - **Poça**: no chão, a menos de (1,4·raio + 0,6) m em s e (raio + 0,5) m em d. Ao entrar com v > 6: aquaplanagem por 0,75 + menor(0,5; v/60) s; guinada sorteada para um lado de (0,8 a 1,9)·menor(1; v/30)·(0,55/0,7/0,85 por cilindrada) rad/s; v × 0,86; "POÇA! AQUAPLANAGEM". Durante ela o rumo gira com a guinada, que diminui 0,35^dt.
16. **FIS-25 Escorregamento.** O movimento m persegue o rumo a com 12 por segundo (3,2 derrapando) × (1 − 0,72·molhado) × (0,12 em aquaplanagem). No molhado, v −= molhado·|a − m|·v·0,9·dt.
17. **FIS-26 Mover.** x += cos m·v·dt; y += sen m·v·dt.
18. **FIS-27 Limite lateral.** Projete a posição nova. Limite = maior entre meia largura + 0,3 e parede daquele lado − 1 (valores da amostra i). Passou: empurre o kart de volta ao limite pela perpendicular do segmento i→i+1. Só perde velocidade quem vai **contra** a parede (parte do movimento na direção dela > 0,12, com o sinal de v), a cada passo em que isso acontece: v × 0,6 se |v| > 5, senão × 0,85; depois, se |v| > 6, m vira 50% e a vira 25% do que falta para a direção da pista na amostra i (ou a direção contrária, se o kart ia para trás); som de batida no máximo a cada 0,3 s.
19. **FIS-28 Árvores** com colisão: raio 1 m, v × 0,5 se for contra. Hoje nenhuma árvore fica ao alcance, porque a limpeza da pista tira todas da borda.
20. **FIS-29** Projete de novo; a diferença de s (dando a volta) soma em prog.

## Batida entre karts
- **FIS-40** Depois de mover todos, para cada par a menos de 1,6 m: afaste metade para cada um.
- **FIS-41** Batida por trás (o de trás aponta para o da frente: alinhamento > 0,55, e não está mais de 0,5 m/s mais lento): o da frente ganha menor(3,5; 1,2 + 0,45·diferença); o de trás fica com v·0,62 − 0,8 e recua mais.
- **FIS-42** De lado: cada um fica com 80% da sua v + 20% da média − 0,4.

## Largada
- **FIS-50** Contagem de 4,8 s (ver COR-02). **Largada foguete**: acelerador apertado enquanto a contagem está entre 1,4 e 1,0 → turbo de 1,2 s e "LARGADA FOGUETE!". Na versão atual, quem segura desde o início também ganha, porque a janela final conta de qualquer jeito. Manter assim até haver pedido.
