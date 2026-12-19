// Freigegebene Bewegungen aus Katzenlabor 06.
export const moves={
'Atmen':[['body',['scale(1)','scale(1.035,1.05)','scale(1)']]],
'Blinzeln':[['eyes',['scaleY(1)','scaleY(.06)','scaleY(1)']]],
'Ohrenzucken':[['earL',['rotate(0deg)','rotate(-15deg)','rotate(7deg)','rotate(0deg)']]],
'Schwanzwedeln':[['tail',[]]],
'Kopf schief':[['head',['rotate(0deg)','rotate(-15deg)','rotate(-15deg)','rotate(0deg)']]],
'Männchen':[['hindLegs',[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.78},{opacity:0}]],['body',['scaleY(1)','translateY(-13px) scaleY(1.22)','translateY(-13px) scaleY(1.22)','scaleY(1)']],['head',['translateY(0)','translateY(-25px)','translateY(-25px)','translateY(0)']],['leftPaw',['rotate(0deg)','translateY(-10px) rotate(150deg)','translateY(-10px) rotate(135deg)','rotate(0deg)']],['rightPaw',['rotate(0deg)','translateY(-10px) rotate(-150deg)','translateY(-10px) rotate(-135deg)','rotate(0deg)']]],
'Pfote zum Bildschirm':[['reach',[{opacity:0,transform:'rotate(65deg) scale(.8)'},{opacity:1,transform:'rotate(12deg) scale(.95)',offset:.28},{opacity:1,transform:'rotate(-6deg) scale(1.12)',offset:.52},{opacity:1,transform:'rotate(2deg) scale(1.04)',offset:.72},{opacity:0,transform:'rotate(65deg) scale(.8)'}]],['rightPaw',[{opacity:1},{opacity:0,offset:.18},{opacity:0,offset:.82},{opacity:1}]],['head',['rotate(0deg)','rotate(-14deg)','rotate(-14deg)','rotate(0deg)']],['whole',['rotate(0deg)','rotate(-4deg)','rotate(-4deg)','rotate(0deg)']]],
 'Strecken':[],
'Gähnen':[['yawn',[{opacity:0,transform:'scale(.15)'},{opacity:1,transform:'scale(1,1.25)',offset:.35},{opacity:1,transform:'scale(1,1.25)',offset:.65},{opacity:0,transform:'scale(.15)',offset:.9},{opacity:0}]],['eyes',['scaleY(1)','scaleY(.08)','scaleY(.08)','scaleY(1)']],['head',['rotate(0deg)','translateY(-4px) scaleY(1.07)','translateY(-4px) scaleY(1.07)','rotate(0deg)']],['whiskers',[{opacity:0},{opacity:1},{opacity:1},{opacity:0}]],['tongue',[{opacity:0,offset:0},{opacity:0,offset:.87},{opacity:1,offset:.94},{opacity:0}]]],
// Beim Rollen werden die bisher verdeckten Hinterpfoten sichtbar.
'Herumrollen':[['hindLegs',[{opacity:0},{opacity:1,offset:.24},{opacity:1,offset:.76},{opacity:0}]],['whole',['rotate(0deg)','translate(-15px,-5px) rotate(-85deg)','translate(-8px,-24px) rotate(-160deg)','translate(-8px,-24px) rotate(-160deg)','rotate(0deg)']],['leftPaw',['rotate(0deg)','rotate(100deg)','rotate(150deg)','rotate(0deg)']],['rightPaw',['rotate(0deg)','rotate(-100deg)','rotate(-150deg)','rotate(0deg)']]],
'Schlafen':[['whole',['rotate(0deg)','translate(-10px,0) rotate(-65deg)','translate(-10px,0) rotate(-65deg)','rotate(0deg)']],['eyes',['scaleY(1)','scaleY(.05)','scaleY(.05)','scaleY(1)']],['zzz',[{opacity:0},{opacity:1},{opacity:1},{opacity:0}]]],
'Herzchen':[['hearts',[{opacity:0,transform:'translateY(8px) scale(.5)'},{opacity:1,transform:'translateY(-3px) scale(1)'},{opacity:0,transform:'translateY(-20px) scale(1.2)'}]],['head',['rotate(0deg)','rotate(8deg)','rotate(8deg)','rotate(0deg)']],['touchedEyes',[{opacity:0,transform:'scale(.85)'},{opacity:1,transform:'scale(1)',offset:.25},{opacity:1,transform:'scale(1)',offset:.85},{opacity:0,transform:'scale(.85)'}]],['eyes',[{opacity:1},{opacity:0,offset:.25},{opacity:0,offset:.85},{opacity:1}]]]};
moves['Skeptischer Blick']=[['skeptic',[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}]],['head',['rotate(0deg)','rotate(9deg)','rotate(9deg)','rotate(0deg)']],['eyes',['scale(1)','scale(1,.65) translateX(3px)','scale(1,.65) translateX(3px)','scale(1)']]];
moves['Schockreaktion']=[['whole',[{transform:'none',transformOrigin:'center center'},{transform:'translateY(12px) rotate(180deg)',transformOrigin:'center center',offset:.16},{transform:'translateY(12px) rotate(180deg)',transformOrigin:'center center',offset:.72},{transform:'none',transformOrigin:'center center'}]],['eyes',[{transform:'scale(1)'},{transform:'scale(1.25)',offset:.08},{transform:'scale(1.25)',offset:.7},{transform:'scale(1)'}]],['hindLegs',[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.75},{opacity:0}]],['earL',['rotate(0deg)','rotate(-20deg)','rotate(-20deg)','rotate(0deg)']],['earR',['rotate(0deg)','rotate(20deg)','rotate(20deg)','rotate(0deg)']]];
export const durations={'Kopf schief':2200,'Skeptischer Blick':3000,'Schockreaktion':4200,'Strecken':5000,'Gähnen':3200,'Herzchen':3600,'Schwanzwedeln':3400,'Blinzeln':350,'Ohrenzucken':650,'Atmen':2600,'Schlafen':6500,'Herumrollen':3400,'Männchen':2800,'Pfote zum Bildschirm':2400};
export function createMotion($) {
// Der Schwanz bewegt sich als biegsame Kurve, nicht als starrer Hebel.
function animateTail(duration){
 const tail=$('tail'), original=tail.getAttribute('d'); let frame,start,resolve,done=false;
 const finished=new Promise(r=>resolve=r);
 function cancel(){if(done)return;done=true;cancelAnimationFrame(frame);tail.setAttribute('d',original);resolve();}
 // Zufällige, weich wechselnde Amplitude und Geschwindigkeit; feste Schwanzwurzel.
 let phase=0, amp=.6,target=.6,speed=1.5,targetSpeed=1.5,lastTime=0,next=0;
 function tick(now){if(done)return;start??=now;const t=Math.min(1,(now-start)/duration);const dt=lastTime?Math.min(.04,(now-lastTime)/1000):0;lastTime=now;
 if(now>next){target=.12+Math.random()*.95;targetSpeed=.7+Math.random()*1.7;next=now+900+Math.random()*1600;}
 amp+=(target-amp)*dt*1.5;speed+=(targetSpeed-speed)*dt;phase+=dt*speed*2;
 const envelope=Math.sin(Math.PI*t)**2;let x=75,y=91,d=`M ${x} ${y}`;
 for(let i=1;i<=48;i++){const u=i/48;const angle=.12-2.0*u+envelope*(amp*Math.pow(u,.85)*Math.sin(phase-4.8*u)+.13*u*Math.sin(phase*1.7-7*u));x+=.91*Math.cos(angle);y+=.91*Math.sin(angle);d+=` L ${x.toFixed(2)} ${y.toFixed(2)}`;}
 // Anfang und Ende gehen kontinuierlich in die ursprüngliche Kurve über.
 const blend=Math.min(1,t*8,(1-t)*8);const points=d.match(/-?\d+(?:\.\d+)?/g).map(Number);let path='M75 91';for(let i=1;i<=48;i++){const u=i/48,v=1-u;const bx=v*v*75+2*v*u*112+u*u*99,by=v*v*91+2*v*u*96+u*u*68;path+=` L ${bx+(points[i*2]-bx)*blend} ${by+(points[i*2+1]-by)*blend}`;}tail.setAttribute('d',path);if(t<1)frame=requestAnimationFrame(tick);else cancel();}

 frame=requestAnimationFrame(tick);return {finished,cancel};
}
// Freigegebene Gelenkbewegung aus Strecklabor 03.
function animateStretch(duration){
 const mix=(a,b,t)=>a+(b-a)*t, smooth=t=>t*t*(3-2*t);
 const poses=[{hip:[105,171],shoulder:[143,144],head:[150,105],front:150},{hip:[105,141],shoulder:[155,144],head:[168,110],front:166},{hip:[105,130],shoulder:[186,161],head:[214,146],front:238}];
function poseAt(t){let a,b,u;if(t<.23){a=poses[0];b=poses[1];u=t/.23}else if(t<.48){a=poses[1];b=poses[2];u=(t-.23)/.25}else if(t<.65){a=b=poses[2];u=0}else if(t<.84){a=poses[2];b=poses[1];u=(t-.65)/.19}else{a=poses[1];b=poses[0];u=(t-.84)/.16}u=smooth(u);return {hip:a.hip.map((v,i)=>mix(v,b.hip[i],u)),shoulder:a.shoulder.map((v,i)=>mix(v,b.shoulder[i],u)),head:a.head.map((v,i)=>mix(v,b.head[i],u)),front:mix(a.front,b.front,u)}}

 const rig=$('stretchRig'), head=$('head'), eyes=$('eyes');
 const originals=['tail','body','hindLegs'].map($); let frame,start,done=false,resolve;
 const finished=new Promise(r=>resolve=r);
 const X=x=>56+(x-150)*.65, Y=y=>45+(y-105)*.65;
 const pt=(x,y)=>`${x} ${y}`;
 function draw(t){
 const {hip:[hx,hy],shoulder:[sx,sy],head:[x,y],front:f}=poseAt(t);
 const stretch=Math.max(0,Math.min(1,(f-150)/88));
 // Die erste und letzte Phase verbinden die Frontalansicht mit der Seitenhaltung.
 const turn=smooth(Math.min(1,t/.16,(1-t)/.16));
 const blend=(a,b)=>mix(a,b,turn);
 const path=(id,d)=>$(id).setAttribute('d',d);
 const pair=(a,b,c,d)=>pt(blend(a,X(c)),blend(b,Y(d)));
 path('stBody',`M${pair(55,78,hx,hy)} Q${pair(55,78,mix(hx,sx,.5),Math.min(hy,sy)-12)} ${pair(55,79,sx,sy)}`);
 $('stBody').setAttribute('stroke-width',blend(50,62*.65));
 path('stTail',`M${pair(75,91,hx-15,hy+5)} C${pair(99.67,94.33,hx-65,hy+15)} ${pair(107.67,86.67,hx-69,hy-32-15*stretch)} ${pair(99,68,hx-40,hy-44-13*stretch)}`);
 function paw(id,px,py,bx){$(id).setAttribute('cx',blend(bx,X(px)));$(id).setAttribute('cy',blend(99,Y(py)));}
 function hind(id,p,ax,ay,px,py,bx){const e=Math.max(0,Math.min(1,(171-hy)/41)),end=py-3;path(id,`M${pair(bx,78,ax,ay)} L${pair(bx,85,mix(ax,px,.35)+mix(16,7,e),mix(ay,end,.43))} L${pair(bx,94,px-mix(9,5,e),mix(ay,end,.77))} L${pair(bx,99,px,end)}`);paw(p,px,py,bx);}
 function front(id,p,ax,ay,px,py,kx,ky,bx){path(id,`M${pair(bx===37?40:70,78,ax,ay)} Q${pair(bx===37?34:76,91,kx,ky)} ${pair(bx,99,px,py-3)}`);paw(p,px,py,bx);}
 hind('stFarHind','stP0',hx-8,hy,96,190,37);hind('stNearHind','stP2',hx+8,hy+4,112,196,37);
 front('stFarFront','stP1',sx-8,sy+3,f-14,190,mix(sx-15,f-35,.5),mix(174,184,stretch),37);
 front('stNearFront','stP3',sx+8,sy+5,f+8,196,mix(sx+15,f-15,.5),mix(177,190,stretch),73);
 head.style.transformBox='view-box';head.style.transformOrigin='56px 45px';head.style.transform=`translate(${(X(x)-56)*turn}px,${(Y(y)-45)*turn}px) rotate(${stretch*17}deg) scale(${blend(1,.72)})`;
 eyes.style.transform=`scaleY(${1-.92*stretch})`;
 }
 function cancel(){if(done)return;done=true;cancelAnimationFrame(frame);rig.setAttribute('display','none');originals.forEach(el=>el.style.removeProperty('display'));head.style.removeProperty('transform');head.style.removeProperty('transform-box');head.style.removeProperty('transform-origin');eyes.style.removeProperty('transform');resolve();}
 function tick(now){if(done)return;start??=now;const t=Math.min(1,(now-start)/duration);draw(t);if(t<1)frame=requestAnimationFrame(tick);else cancel();}
 draw(0);originals.forEach(el=>el.style.display='none');rig.removeAttribute('display');frame=requestAnimationFrame(tick);return {finished,cancel};
}


return {animateTail, animateStretch};
}
