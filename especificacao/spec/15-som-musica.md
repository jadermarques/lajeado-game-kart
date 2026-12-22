# 15 · Som e música

Tudo é sintetizado no navegador; não há arquivos de áudio. O som só começa depois do primeiro toque ou tecla. Com a aba escondida, o áudio pausa.

## Efeitos
- **SOM-01** Nota simples: onda, frequência, duração e volume; o volume cai em curva até quase zero no fim. Ruído: ruído branco que cai em linha reta.

| Som | Receita (onda, Hz, segundos, volume) |
|---|---|
| beep (contagem) | quadrada 440, 0,25, 0,10 |
| go (JÁ!) | quadrada 880, 0,6, 0,12 |
| hop (pulo) | triângulo 300, 0,08, 0,08 |
| boost (turbo) | ruído 0,5 s 0,15 + serra 220, 0,4, 0,05 |
| bump (batida) | ruído 0,15 s 0,25 + quadrada 90, 0,15, 0,10 |
| box (caixa) | quadrada 600, 800, 1000, 1200, uma a cada 0,05 s; 0,06, 0,06 |
| item | quadrada 1200, 0,1, 0,06 |
| spin (rodopio) | quadrada 700 descendo 100 por nota, 5 notas a cada 0,07 s; 0,08, 0,07 |
| drop (casca) | triângulo 200, 0,1, 0,10 |
| shoot (pinhão) | serra 500, 0,15, 0,07 |
| final (última volta) | quadrada 523, 659, 784, 1047 a cada 0,12 s; 0,15, 0,08 |
| win (chegada) | 523, 659, 784, 1047, 784, 1047 a cada 0,15 s; 0,2, 0,08 |

- **SOM-02** Motor: serra com filtro que corta acima de 900 Hz, volume 0,035; frequência = 50 + 5,5·v + 40 com turbo. Toca na contagem, corrida e depois da chegada; mudo na pausa.
- **SOM-03** Pneu cantando: ruído em três faixas (1.750, 2.350 e 3.100 Hz), volume 0,11 × q. Acima de 9 m/s, q é o maior entre: derrapagem 0,8; (|giro|·v/V0 − 1,15)/0,6; (|a − m| − 0,1)/0,25; 2 × (força/G − 1), até 0,9; e 0,7·v/V0 ao frear acima de 14 m/s. q fica de 0 a 1 e é suavizado em 9 por segundo.
- **SOM-04** Paralelepípedo: ruído grave (até 170 Hz e um pouco em 420 Hz), volume até 0,32 conforme a velocidade (máximo em 18 m/s); o motor treme até ±4,5 Hz.

## Como tocar a música (`dados/musicas.json`)
- **MUS-01** A menor unidade é a semicolcheia: 60/bpm/4 segundos; 16 por compasso. Agende as notas 0,25 s antes. Volume geral 0,055.
- **MUS-02** `L` é a melodia em compassos separados por "|": número = semitons acima de `k` (nota MIDI), "-" segura a nota anterior, "." silêncio. `p` = um acorde por compasso: deslocamento em semitons + tipo (tabela `acordes`). `b` = nota base do baixo.
- **MUS-03** Campos:

| Campo | Significado |
|---|---|
| lw, lv, llp | onda, volume e filtro da melodia |
| bs, bw, bv, blp | desenho do baixo (tabela `baixos`, 16 passos, nulo = silêncio), onda, volume, filtro |
| stab | passos com acorde curto |
| arp, pad | arpejo em semicolcheias; acorde sustentado de fundo |
| dk, ds, dh | bumbo, caixa e pratos ("x" toca, "o" prato aberto, "h" suave) |
| B, dw | a partir deste compasso a melodia é dobrada uma oitava abaixo, com esta onda |
| C, cw, cv, cbs, cst, cdk, cds, cdh, H | seção C (só no centro, 8 compassos de polca): versões próprias dos campos acima; H é a segunda voz |
| once, next, crash | toca uma vez e segue para a próxima; prato no início |

- **MUS-04** Ondas: p50, p25, p12 = pulso de 50%, 25% e 12,5%; tri = triângulo; saw = serra; acc = acordeão (duas serras desafinadas ±9 centésimos de semitom, filtro 2.300 Hz). Notas longas da melodia têm vibrato de 5,6 Hz depois de 0,16 s. Eco de 3 semicolcheias, 30% de envio e 32% de repetição.
- **MUS-05** A cada 8 compassos, os 4 últimos passos viram uma virada de caixa. O resultado exato, evento por evento, está em `testes/valores/notas-musica.json`.

## Qual música toca
- **MUS-10** Trilhas originais, uma por circuito: Centro (lá menor, 152 bpm, com polca germânica de acordeão), BR-386 (162), Taquari (140), Univates (168). Nos menus, a do circuito escolhido, ou da próxima etapa.
- **MUS-11** **Pressão**: na última volta, ou no último quarto nos circuitos de uma volta: 14% mais rápida e um semitom acima, com mais pratos.
- **MUS-12** Fim da corrida: entre os 3 primeiros (ou qualificação com tempo), vinheta alegre e volta da vitória em laço; senão, o lamento. Usam a tônica da trilha do circuito.
- **MUS-13** Clipe: 10 compassos a 120 bpm = 20 s, ré menor que vira ré maior; os cortes caem no tempo forte. Pódio: hino em ré maior a 99 bpm, 6 compassos de entrada e 8 em laço.
- **MUS-14** As duas do final são de orquestra: `P` acordes (dois quando o compasso é dividido), `F` melodia, `E` força de 0 a 1 por compasso, `drum` (0 nada, 1 marcha, 2 cheio, 3 rufo crescente), `choir` compassos com coro. Melodia em trompas (serra dupla filtrada) e trompete uma oitava acima quando `drum` ≥ 2; cordas em acorde longo e desenho rápido; baixo, tímpanos, pratos e sino. `g` = ganho extra.

## Torcida do final
- **SOM-20** Vozes sintetizadas: serra passando por 3 filtros de vogal (`vogais`), com homens (105–160 Hz), mulheres (190–260) e crianças (300–360). Monte uma vez gritos, palmas e o coro de 14 vozes "É CAMPEÃO!" (quatro sílabas em 1,75 s) e misture.
- **SOM-21** Clipe: ronco da multidão que sobe a cada lance, gritos, assobios, e "É CAMPEÃO!" nos 3,9 e 2,1 s finais. Pódio: vibração a cada subida e troféu, mais forte no campeão; o coro na festa, a cada 1,9 s.
