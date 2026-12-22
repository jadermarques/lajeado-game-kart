# 14 · Controles, modos de tela e qualidade

## Teclado
- **CTL-01**

| Ação | Teclas |
|---|---|
| acelerar | ↑ ou W |
| frear e ré | ↓ ou S |
| virar | ← → ou A D |
| pulo e derrapagem | Espaço ou Shift esquerdo |
| usar item | X, E ou Ctrl esquerdo |
| pausa | P ou Esc |
| música liga/desliga | M (os efeitos continuam) |
| reiniciar o jogo | R |
| tela cheia | F |
| controles | C (na corrida, pausa) |
| recordes | T, só na abertura |
| qualidade | Q, fora da corrida |

- **CTL-02** Setas e Espaço não podem rolar a página. "Apertar" conta uma vez; segurar não repete.

## Toque
- **CTL-10** Botões redondos de 64: ◀ ▶ à esquerda; ITEM (amarelo), PULO (azul), FREIO (vermelho), ACEL (verde) à direita. Aparecem no modo CELULAR ou em tela de toque. Deitado, ficam por cima da imagem com 60% de opacidade. Vários dedos ao mesmo tempo; o botão segue apertado se o dedo escorregar.

## Controle (gamepad)
- **CTL-20** Leia a cada quadro. Padrão PlayStation: X acelera (0), quadrado freia (2), R1 pula (5), bolinha usa item (1), OPTIONS pausa (9). R2 (7) sempre acelera e L2 (6) sempre freia. Direção: cruzeta ou analógico esquerdo além de 0,4.
- **CTL-21** Nos menus: cruzeta ou analógico além de 0,5; X ou OPTIONS confirma; bolinha volta; triângulo abre os controles.
- **CTL-22** Os 5 botões podem ser trocados na tela de controles e ficam salvos em `lbk-cfg`.
- **CTL-23** Nomes dos botões 0 a 17: X, BOLINHA, QUADRADO, TRIÂNGULO, L1, R1, L2, R2, SHARE, OPTIONS, L3, R3, CIMA, BAIXO, ESQUERDA, DIREITA, PS, TOUCHPAD.

## Modos de tela
- **CTL-30** PC, TV e CELULAR. Enquanto a pessoa não escolhe, descubra: navegador de TV (Google TV, Android TV, Tizen, webOS, Bravia, Fire TV...) = TV; tela só de toque = CELULAR; senão PC.
- **CTL-31** Largura da imagem: 512 no PC em janela e no celular em pé. Em tela cheia, na TV e no celular deitado, acompanha a proporção da tela, de 512 a 800, em múltiplos de 4.
- **CTL-32** TV: sem título nem ajuda na página, imagem no maior tamanho. CELULAR: botões de toque; prédios até 230 m (420 os do horizonte no centro).
- **CTL-33** Tela cheia: botão ⛶ e tecla F; no celular tente travar deitado; se o navegador negar, siga sem erro.

## Qualidade
- **CTL-40** LEVE (metade dos pontos), NORMAL (512 × 448) e ALTA (o dobro). Automático: começa em ALTA no PC e LEVE na TV e no celular. A tecla Q segue LEVE → NORMAL → ALTA → AUTO. Fica salvo.
- **CTL-41** Automático: média do tempo de desenho acima de 13 ms por 1,5 s baixa um degrau, e o jogo lembra disso para aquele modo.
- **CTL-42** Quadros alternados: já na LEVE, ou com a qualidade fixa por Q, se a média passa de 12,5 ms desenhe um quadro sim, outro não; volta ao normal abaixo de 5,5 ms. Não vale para PC na NORMAL.
- **CTL-43** A qualidade **nunca** muda a física, os tempos ou as posições.
- **CTL-44** Meta: 60 quadros por segundo no PC em ALTA, pelo menos 30 na TV e no celular em LEVE. O maior custo são as fachadas perto da câmera; desenhe-as do perto para o longe e pule a coluna que já está coberta.
