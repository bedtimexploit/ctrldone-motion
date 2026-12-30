// The river, car lights, passing swifts and fibre trails each have a 12-second period.
const c=document.querySelector('canvas').getContext('2d');
const W=1774,H=887,{sin,cos,PI,exp,abs,max,min,sqrt,pow}=Math,turn=2*PI;
let seed=275;
const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
const sat=x=>min(1,max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x));
const sparks=Array.from({length:248},()=>[random(),random(),random(),random()]);
const glow=(x,y,r,color,gain=1,flat=1)=>{
 c.save();c.translate(x,y);c.scale(1,flat);
 const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,color);g.addColorStop(.18,color+'7e');g.addColorStop(.5,color+'21');g.addColorStop(1,color+'00');
 c.globalAlpha=gain;c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()
};
const spec=(x,y,w,h,col,a)=>{
 c.fillStyle=col;c.globalAlpha=a;c.fillRect(x-w/2,y-h/2,w,h)
};
function river(t){
 // A projected field of ripples, with distinct specular bands for each riverside lamp.
 const peaks=[[14,7],[166,27],[271,10],[418,8],[492,18],[591,9],[686,13],[805,15],[903,13],[1007,29],[1057,16],[1305,26],[1519,53],[1687,18]];
 c.save();c.beginPath();c.rect(0,645,W,H-645);c.clip();
 c.globalCompositeOperation='source-over';
 for(let j=0;j<126;j++){
   const f=j/126,u=f*(.33+.67*f),y=645+u*246;
   const h=.65+f*f*3.7;
   const p=11.2*j+2*sin(.24*j+t*3);
   for(let k=0;k<peaks.length;k++){
    const [cx,s]=peaks[k];
    const a=p+.74*k+sin(33*u+k-3*t)+.4*sin(57*u+4*t);
    const ray=sin(a*4+2*t);
    const x=cx+(s*.83+f*27)*sin(a+t*2)+f*9*cos(.31*y-3*t);
    const w=(s*.88+13*f)*(1+.52*sin(4*t-1.83*j+k));
    c.globalAlpha=(.13+.22*abs(ray))*(1-.34*u);
    c.fillStyle=ray>.46?'#ffbe61':ray>-.28?'#f27626':'#230f16';
    c.beginPath();c.ellipse(x,y,w,h*.42,.038*sin(a),0,turn);c.fill();
    if(ray>.75)spec(x-w*.24,y,w*.75,h*.45,'#ffdf91',.46);
   }
 }
 c.restore()
}
function city(t){
 c.save();c.globalCompositeOperation='lighter';
 glow(1517,465,182,'#ff6817',.18+.11*cos(t));
 glow(1322,50,12,'#ff3d13',.93*sat(7*cos(6*t)-6));
 for(let k=0;k<72;k++){
  const x=1630+(k%9)*11.6,y=478+11.6*(k/9|0);
  glow(x,y,6,'#ffad3e',.45*sat(sin(18*k+2*t)));
 }
 for(let k=0;k<24;k++){
  const x=(k*379+W*(k%2?t/turn:1-t/turn))%W;
  const y=(k%2?621:624)+.45*sin(2*t+k);
  const col=k%2?'#ffa534':'#ff470d';
  const a=(.56+.39*cos(x*.033))*(.62+.37*sin(.12*x));
  glow(x,y,25,col,a,.26);spec(x,y,10,1.1,'#ffd391',.92*a);
 }
 for(let k=0;k<4;k++){
  const x=[164,698,980,1504][k];
  glow(x,624,96,'#ff9331',.2+.08*sin(2*t+k),.34);
 }
 c.restore();
}
function swifts(t){
 const speed=t/turn;
 for(let j=0;j<13;j++){
  const [a,b,d,g]=sparks[j];
  const x=W+98-(W+196)*((speed+a*.14+.901)%1);
  const y=292+103*b+33*sin(x*.006+g)+23*cos(2*t+d*6.3);
  const size=2.8+d*5.5;
  const flap=sin(t*(29+(j%4))+a*21)*(.5+.5*sin(4*t+g*17));
  c.save();c.translate(x,y);c.scale(size,size);c.rotate(.25*cos(x*.006)+.12*sin(5*t+g*9));c.fillStyle='#150e19';c.globalAlpha=.64+d*.33;
  c.beginPath();c.moveTo(0,.2);c.quadraticCurveTo(-.4,-.21,-1.34,-flap-.22);c.quadraticCurveTo(-.68,-.27-flap*.76,0,-.08);c.quadraticCurveTo(.53,-.27-flap*.61,1.21,-flap-.3);c.quadraticCurveTo(.4,-.2,0,.2);c.fill();c.restore()
 }
}
// A long exposure travels from the waterline into two orbits around the Cairo Tower.
function track(u,offset){
 let x,y,z;
 if(u<.34){
  const q=u/.34;
  x=-185+1506*q;y=797-318*q-160*sin(q*PI)+offset*(1.2+.6*sin(q*7));z=1;
 }else if(u<.82){
  const q=(u-.34)/.48,a=q*turn*2,r=278-128*q;
  x=1321+r*sin(a);y=479-312*q+.19*r*(cos(a)-1)-.16*r*sin(a)+offset*(1-.54*q);z=cos(a);
 }else{
  const q=(u-.82)/.18;x=1321+744*q;y=167-40*q-219*q*q+offset*(.46+q);z=1
 }
 return [x,y,z]
}
function flare(secs){
 const progress=(secs-.8)/8.5;
 const h=progress+.035*sin(3*PI*progress),length=.28;
 if(h<=0||h>=1.33)return;
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 const head=track(h,0);
 for(let line=0;line<8;line++){
  const offset=[0,-6,8,16,-17,31,-29,2][line];
  let last=null;
  for(let j=0;j<=244;j++){
   const q=j/244,u=h-length*(1-q)-line*.002;
   if(u<0||u>1)continue;
   const [x,y,z]=track(u,offset+sin(34*u+line)*line*.64);
   if(z<0&&abs(x-1321)<(y<214?32:24)){last=null;continue}
   if(last){
    c.beginPath();c.moveTo(...last);c.lineTo(x,y);
    const power=q*q*(.52+.48*max(z,0));
    if(!line){
      c.strokeStyle='#ff4608';c.globalAlpha=.064*power;c.lineWidth=38;c.stroke();
      c.globalAlpha=.25*power;c.lineWidth=12;c.stroke()
    }
    c.lineWidth=line?(line==7?1.8:1.35):4.8;c.strokeStyle=line%3?'#ff6223':'#ffc779';c.globalAlpha=(line?.73:.97)*power;c.stroke()
   }
   last=[x,y]
  }
 }
 for(let j=0;j<sparks.length;j++){
  const [a,b,d,g]=sparks[j],u=h-.26*a;
  if(u<0||u>1)continue;
  const [x,y,z]=track(u,(b-.5)*(.12+a)*120);
  if(z<0&&abs(x-1321)<26)continue;
  spec(x,y,1+d*3,1+d,'#ffb048',(1-a)*.82);
 }
 const [x,y,z]=head;
 if(z>0||abs(x-1321)>30){glow(x,y,94,'#ff4a16',.67);glow(x,y,14,'#ffe392',.96);glow(x,y,93,'#ff8133',.61,.036)}
 c.restore();
}
function draw(t){
 c.setTransform(1728/W,0,0,864/H,0,0);c.clearRect(0,0,W,H);city(t);river(t);swifts(t);flare(t/turn*12)
}
const tl=gsap.timeline({paused:true,onUpdate:()=>draw(tl.time()/12*turn)});
tl.to('#lens',{scale:1.058,x:-8,y:6,duration:6,ease:'sine.inOut',repeat:1,yoyo:true},0);
draw(0);window.__timelines={nile:tl};
