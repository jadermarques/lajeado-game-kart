# troca só o bloco do circuito 6 no game.js e copia os dados
import re;R='/home/user/lajeado-game-kart/';s=open(R+'game.js').read();a=s.index('//<C6\n');b=s.index('//C6>\n');s=s[:a]+'//<C6\n'+open('circ6.js').read()+s[b:];open(R+'game.js','w').write(s);open(R+'data6.json','w').write(open('data6.json').read())
