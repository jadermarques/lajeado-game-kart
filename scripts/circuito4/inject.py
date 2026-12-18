import json
S='/tmp/claude-0/-home-user/b8b739ef-9e87-5b03-a03d-32a9c742eca3/scratchpad'
f=S+'/v5/game.js';s=open(S+'/v5/game_c4a.js').read();j=json.load(open(S+'/c4/sv4.json'))
js=lambda v:json.dumps(v,ensure_ascii=False)
s=s.replace('const SV4=[','const SV4=['+js(j['SV'])[1:-1]+',',1)
s=s.replace('const SIGNS4=[','const SIGNS4=['+js(j['SIGNS'])[1:-1]+',',1)
s=s.replace("const PROPS4=[['statue',949.5,565.9,10,'xy'],","const PROPS4=["+js(j['PROPS'])[1:-1]+",",1)
s=s.replace("['PRAÇA DA LYALL',1745,1],","['PRAÇA DA PONTE',1660,-1],['CENTRO CULTURAL UNIVATES',6470,1],['SICREDI UNIVATES',6740,1],['PRÉDIO 13 UNIVATES',6840,-1],",1)
U=open(S+'/c4/spec4.txt').read().strip()
s=s.replace("const SPEC4=Object.assign({},SPEC1,SPEC2,{","const SPEC4=Object.assign({},SPEC1,SPEC2,{"+U,1)
open(f,'w').write(s)
