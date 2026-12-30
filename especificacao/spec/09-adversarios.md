# 09 · Adversários e dificuldade

- **IA-01** O rival usa a mesma física do jogador. Ele só decide acelerador, freio e direção. Não pula nem derrapa.
- **IA-02** Tabela por cilindrada:

| | v | uso da aderência | desvio | elástico (atrás / à frente) | qualificação |
|---|---|---|---|---|---|
| 50cc FÁCIL | 0,95 | 0,58 | 1,7 | 0,06 / 0,10 | 1,045 |
| 100cc MÉDIO | 0,99 | 0,68 | 1,1 | 0,07 / 0,13 | 1,012 |
| 150cc DIFÍCIL | 1,015 | 0,75 | 0,7 | 0,07 / 0,15 | 1,0 |

- **IA-03** Habilidade h por piloto: ver 01 (0,94 a 1,00).

## Direção
- **IA-10** Linha própria: um desvio lateral novo a cada 2 a 5 s, sorteado de −1 a 1 × desvio × (1,3 − 5·(h − 0,94)).
- **IA-11** Alvo: ponto a (6 + 0,45·v) m adiante (dividido pelo espaçamento real entre amostras ali, no mínimo 1), em d = linha ideal + desvio + desvios de perigo, sem passar de meia largura − 1.
- **IA-12** Desvios de perigo, somados, para o lado em que ele já está em relação ao obstáculo: kart a menos de 12 m à frente e 2,2 m de lado, 1,8 m; poça a menos de 30 m e (raio + 1,5) de lado, 3,2 m (só h > 0,93); casca a menos de 22 m e 2 m de lado, 2,5 m.
- **IA-13** Comando = 2,6 × (rumo até o alvo − rumo do kart), entre −1 e 1.

## Velocidade
- **IA-20** Aderência que ele usa: A = 26 × uso × (1 + 2·(h − 0,97)) × (1 − 0,45·molhado).
- **IA-21** Olha de 0 até o maior entre 90 e v²/24 metros, a cada 4 m. Em cada ponto, velocidade de curva² = A / maior(0,0001; |curvatura da linha ideal| + 0,002·|desvio|); velocidade permitida agora = √(curva² + 28·distância). Vale a menor. Acelera abaixo dela; freia 2 m/s acima.
- **IA-22** Depois de cruzar a chegada, segue passeando entre 14 e 16 m/s.

## Elástico
- **IA-30** diferença = progresso do jogador − progresso do rival. Multiplicador = 1 + diferença/260 (circuitos longos), limitado entre −1º valor e +2º valor da tabela; no centro 1 + diferença/500, limitado entre −(1º + 0,03) e +(2º − 0,03). Na qualificação é 1.

## Itens
- **IA-40** Espera de 2 a 6 s no começo e de 1 a 4 s depois de cada uso. Chimarrão: usa quando a velocidade permitida passa de 25 m/s. Bergamota: usa com alguém até 25 m atrás, ou 1% de chance por passo. Pinhão: usa com alguém de 5 a 45 m à frente e a menos de 3 m de lado.

## Conferência
- **IA-50** Volta de um rival sozinho no seco (h = 0,97), em segundos: ver `testes/valores/voltas-ia.json`. Centro 74,6 / 52,2 / 44,5; BR 222,4 / 161,4 / 139,7; Taquari 217,0 / 163,3 / 144,4; Univates 222,0 / 162,2 / 139,9. Tolerância 2%.
- **IA-51** Em relação à volta perfeita, a IA é cerca de 10% mais lenta no 50cc, 5 a 6% no 100cc e 2 a 3% no 150cc.
- **IA-52** Estas regras também foram refeitas só pelo texto: as 12 voltas ficaram a menos de 0,5% dos valores acima.
