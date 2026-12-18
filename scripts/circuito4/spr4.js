  // circuito 4: ponte vermelha da praça na Piraí, Univates (totem, painel, Centro Cultural, prédios), Sicredi da Talini
  {const [c,g]=c2(80,26);g.fillStyle='#8a8f96';g.fillRect(4,18,6,8);g.fillRect(70,18,6,8);g.fillStyle='#b8b2a6';g.fillRect(0,22,80,4);
    g.strokeStyle='#b8321f';g.lineWidth=1.6;g.beginPath();g.moveTo(2,18);g.lineTo(78,18);g.moveTo(10,6);g.lineTo(70,6);g.moveTo(2,18);g.lineTo(10,6);g.moveTo(78,18);g.lineTo(70,6);
    for(let x=10;x<70;x+=10){g.moveTo(x,6);g.lineTo(x,18);g.moveTo(x,6);g.lineTo(x+10,18);g.moveTo(x+10,6);g.lineTo(x,18)}g.stroke();
    g.strokeStyle='#8a2414';g.lineWidth=.8;g.beginPath();g.moveTo(2,17);g.lineTo(78,17);g.stroke();S.truss=thresh(toSpr(c))}
  {const [c,g]=c2(12,40);g.fillStyle='#1f4fa8';g.fillRect(2,0,8,38);g.fillStyle='#e8762a';g.fillRect(2,30,8,8);g.fillStyle='#fff';g.font='bold 3.2px sans-serif';
    'UNIVATES'.split('').forEach((ch,k)=>g.fillText(ch,4.6,4+k*3.3));g.fillStyle='#5a5f66';g.fillRect(1,38,10,2);S.utotem=thresh(toSpr(c))}
  {const [c,g]=c2(48,30);g.fillStyle='#4a4f55';g.fillRect(8,14,2,16);g.fillRect(38,14,2,16);g.fillStyle='#1f4fa8';g.fillRect(0,0,48,16);g.fillStyle='#fff';g.font='bold 7px sans-serif';g.fillText('UNIVATES',4,8.5);
    g.font='3.2px sans-serif';g.fillText('ESCOLHER A EDUCAÇÃO TRANSFORMA',3,13.5);g.fillStyle='#e8762a';g.fillRect(0,15,48,1.2);S.uboard=thresh(toSpr(c))}
  {const [c,g]=c2(90,40);g.fillStyle='#a9d0e8';g.fillRect(58,2,22,36);g.fillStyle='#6f8fa8';for(let y=4;y<38;y+=3)g.fillRect(58,y,22,.6);for(let x=58;x<80;x+=4)g.fillRect(x,2,.6,36);
    g.fillStyle='#f2f3f4';g.beginPath();g.moveTo(0,38);g.lineTo(8,16);g.lineTo(30,8);g.lineTo(50,18);g.lineTo(62,12);g.lineTo(62,38);g.closePath();g.fill();
    g.fillStyle='#d6d9dd';g.beginPath();g.moveTo(8,16);g.lineTo(30,8);g.lineTo(26,38);g.lineTo(10,38);g.closePath();g.fill();g.fillStyle='#e4e6e8';g.beginPath();g.moveTo(50,18);g.lineTo(62,12);g.lineTo(62,38);g.lineTo(48,38);g.closePath();g.fill();
    g.fillStyle='#c46a4a';g.fillRect(0,35,90,3);g.fillStyle='#2b3a48';g.fillRect(30,30,16,5);g.fillStyle='#1f4fa8';g.fillRect(80,30,10,8);g.fillStyle='#fff';g.font='bold 2.6px sans-serif';g.fillText('CENTRO',81,33);g.fillText('CULTURAL',80.4,36);S.ccult=thresh(toSpr(c))}
  {const [c,g]=c2(40,18);g.fillStyle='#eef0f0';g.fillRect(2,8,36,10);g.fillStyle='#9fc8c0';g.fillRect(12,9,14,8);g.fillStyle='#5f8a84';for(let x=12;x<26;x+=3.5)g.fillRect(x,9,.6,8);
    g.fillStyle='#dfe2e4';g.beginPath();g.moveTo(0,7);g.quadraticCurveTo(20,0,40,5);g.lineTo(40,7);g.quadraticCurveTo(20,2.5,0,9);g.closePath();g.fill();g.fillStyle='#8a9096';g.fillRect(0,8.6,40,.6);
    g.fillStyle='#d7dccf';g.fillRect(27,9,11,8);g.fillStyle='#3a8a2a';g.font='bold 2.4px sans-serif';g.fillText('cooperativo',27.5,14);g.fillStyle='#3a8a2a';g.fillRect(2,12,8,3);g.fillStyle='#fff';g.font='bold 2.2px sans-serif';g.fillText('Sicredi',2.6,14.4);S.sicr=thresh(toSpr(c))}
  {const [c,g]=c2(40,34);g.fillStyle='#f4f4f2';g.fillRect(0,2,40,32);g.fillStyle='#2f3a46';for(let y=5;y<30;y+=5)g.fillRect(2,y,36,2.2);g.fillStyle='#d9dcdf';g.fillRect(0,0,40,2.5);g.fillStyle='#c46a3a';g.fillRect(28,2,12,32);
    g.fillStyle='#8a4528';for(let y=5;y<30;y+=5)for(let x=29;x<39;x+=3)g.fillRect(x,y,1.8,2.2);g.fillStyle='#1f4fa8';g.fillRect(3,30,10,3);g.fillStyle='#fff';g.font='bold 2.2px sans-serif';g.fillText('UNIVATES',3.4,32.4);S.ubld=thresh(toSpr(c))}
