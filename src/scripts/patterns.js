// Paths are drawn at the element's real aspect ratio. One clock serves the visible canvases.
const {PI,cos,sin,exp,min,max}=Math, tau=2*PI;
const unit=x=>max(0,min(1,x));
const mod=(x,y)=>((x%y)+y)%y;
function pen(ctx,ink){
  const dot=(x,y,r,a=1,c=ink)=>{
    ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  };
  const path=(a=1,w=1,c=ink)=>{
    ctx.globalAlpha=a;ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();
  };
  const line=(a,b,x,y,o=1,w=1,c=ink)=>{
    ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);path(o,w,c);
  };
  const plate=(x,y,w,h,r,a,c)=>{
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.globalAlpha=a;ctx.fill();
  };
  return {dot,path,line,plate};
}

// A staggered set of browser windows snaps into alignment with a layout grid.
function web({ctx,x,y,t,full,pen:{dot,line,path,plate},color}){
 const a=t*.73;
 ctx.save();ctx.translate(x,y);ctx.rotate(-.24+.05*cos(a));
 for(let i=-12;i<13;i++){
  const pos=i*28+mod(t*5,28);
  line(pos,-420,pos,420,.13,.95);line(-480,pos,480,pos,.11,.95);
  for(let j=-6;j<=6;j+=2)dot(pos,j*28+mod(t*5,28),1.8,.28);
 }
 ctx.transform(1,-.08,.38,.84,0,0);
 for(let i=3;i>=0;i--){
  ctx.save();ctx.translate(-108-i*13,-72+i*(24+8*sin(a)));
  plate(0,0,222,163,13,.40,'#fffaf4');path(.62,1.9);
  line(1,29,221,29,.62,1.6);
  for(let k=0;k<3;k++)dot(14+k*10,14,2.8,.67);
  if(!i){
   plate(13,42,86,106,6,.2,color);path(.44,1.45);
   line(20,49,92,141,.39);line(20,141,92,49,.39);
   for(let k=0;k<4;k++)plate(111,46+15*k,77+16*sin(k*2+a),6,3,.44-k*.05,color);
   plate(111,120,64+8*cos(a*2),23,7,.48,color);
   const m=139+41*cos(a),n=99+29*sin(2*a);ctx.beginPath();ctx.moveTo(m,n);ctx.lineTo(m+8,n+26);ctx.lineTo(m+13,n+13);ctx.lineTo(m+26,n+10);ctx.closePath();ctx.fillStyle='#fff';ctx.globalAlpha=.95;ctx.fill();path(.85,1.8);
  }
  ctx.restore();
 }
 ctx.restore();
}
// From the mouth of a megaphone, each sound front spreads and loses energy.
function seo({ctx,x,y,t,full,pen:{dot,path,line},color}){
 ctx.save();ctx.translate(full?x-195:x-92,y+23);ctx.rotate(-.26+.05*sin(.74*t));
 for(let j=0;j<29;j++){
   const angle=(j-14)*.063;
   const r=32+14*(1+sin(j*.42+t*1.24));
   const R=550;
   line(cos(angle)*r,sin(angle)*r,cos(angle)*R,sin(angle)*R,.09+(.5+.5*cos(j*1.53))*.15,j%5===0?3:1);
 }
 for(let i=0;i<11;i++){
   const u=mod(t*.145+i/11,1),r=23+u*466;
   const opacity=sin(PI*u)**.52;
   const width=1.3+6*(.5+.5*cos(4*PI*u));
   ctx.beginPath();ctx.arc(0,0,r,-.87,.87);path(opacity*.6,width);
   const theta=.54*sin(i*1.45+t*.85);
   dot(r*cos(theta),r*sin(theta),width*.68+2,opacity*.98,'#fffcdb');
 }
 ctx.restore();
}
// Phase-shifted, sampled audio curves contract and expand into a voice ribbon.
function ai({ctx,x,y,t,full,pen:{dot,path}}){
 const Y=(u,j)=>y+(j-9)*2.8+(40+13*cos(t+u*.009))*sin((u-x)*.022-t*1.22+j*.105)+16*cos(.033*u+t*.98-j*.062);
 for(let j=0;j<=18;j++){
  ctx.beginPath();
  for(let u=-4;u<=486;u+=5)ctx.lineTo(u,Y(u,j));
  path(.26+.13*cos(j*.62),j%4?1.3:2.6);
 }
 for(let j=-4;j<24;j+=3){
  const r=j>=0&&j<19?3.1:1.75;
  const u=mod(t*(31+j*.42)+67*j,495)-9;
  dot(u,Y(u,j),r+2.5,.55,'#fff');dot(u,Y(u,j),r,.9);
 }
 for(let j=0;j<2;j++)for(let u=0;u<=480;u+=12)dot(u,Y(u,j?22:-5),1.55,.51);
}
// The filled and dotted lines compare a trend with the columns below.
function data({ctx,x,y,t,H,pen:{dot,path,line,plate},color}){
 const center=u=>y+16-(u-x)*.39+21*sin(u*.034+t*.85)+13*cos(u*.059-t*.8);
 for(let j=-6;j<16;j++)line(0,y+j*31,480,y+j*31,.17);
 const shift=mod(t*14,24);
 for(let j=0;j<=21;j++){
  const u=j*24-shift;
  const v=center(u)+16+9*sin(.116*(u+t*14));
  plate(u-8,v,16,max(1,H-v+20),5,.19+.16*(1+sin(u*.065+t*.91))*.5,color);
  line(u,v+6,u,H,.13);
 }
 ctx.beginPath();for(let u=0;u<=483;u+=3)ctx.lineTo(u,center(u));path(.77,2.8);
 for(let j=0;j<=6;j++){
   const u=j*94-mod(t*24,94);dot(u,center(u),6.5,.88,'#f4fff5');dot(u,center(u),4.2,.88);
 }
 for(let u=0;u<=480;u+=9)dot(u,center(u)-36+10*sin(u*.042+t),1.5,.47);
}
// Rounded fingerprint ridges and an optical reader sweep.
function security({ctx,x,y,t,pen:{path,line,dot},color}){
 ctx.save();ctx.translate(x,y+12);ctx.rotate(.37+.06*sin(t*.57));
 const v=116*sin(t*.97);
 for(let i=0;i<22;i++){
  const r=7+i*8,offset=sin(.77*i+t*.33)*.2;
  ctx.beginPath();
  for(let j=0;j<=112;j++){
    const a=1.75+offset+j/112*(tau-.66);
    const rx=cos(a)*r,ry=sin(a)*r*1.16;
    ctx.lineTo(rx+9*sin(ry*.024)+4*cos(a*3),ry+sin(.066*rx)*2.2);
  }
  path(.44+.17*sin(t*2-i*.5),3.2);
 }
 const g=ctx.createLinearGradient(0,v-44,0,v);g.addColorStop(0,'#ffffff00');g.addColorStop(1,'#ffffffac');
 ctx.globalAlpha=.82;ctx.fillStyle=g;ctx.fillRect(-196,v-44,392,44);
 line(-196,v,196,v,.95,2.8,'#fff');dot(82,v,5,.8,'white');
 ctx.restore();
}
// Rotating orthographic globe. Only the near hemisphere carries lit routes.
function network({ctx,x,y,t,pen:{dot,path,line},full}){
 ctx.save();ctx.translate(x,y+30);ctx.rotate(-.37);
 const r=full?199:133;
 const point=(a,b)=>[cos(a)*sin(b)*r,(-sin(a)*.96+.28*cos(a)*cos(b))*r];
 ctx.beginPath();ctx.arc(0,0,r,0,tau);path(.5,1.6);ctx.clip();
 for(let i=-5;i<=5;i++){
   ctx.beginPath();for(let j=-32;j<=32;j++)ctx.lineTo(...point(.24*i,j*.058));path(.36,1.35);
 }
 for(let i=-6;i<=6;i++){
   const a=i*PI/12+mod(t*.13,PI/12);ctx.beginPath();for(let j=-22;j<=22;j++)ctx.lineTo(...point(.071*j,a));path(.34,1.3);
 }
 for(let j=0;j<9;j++){
   const [ax,ay]=point(.96*sin(j*7.36),1.33*sin(j*8.86+.4)+sin(t*.61)*.18);
   const [bx,by]=point(.96*sin((j+1)*7.36),1.33*sin((j+1)*8.86+.4)+sin(t*.61)*.18);
   const cx=(ax+bx)/2,cy=(ay+by)/2-55;
   ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(cx,cy,bx,by);path(.82,1.85);
   const u=mod(j*.36+t*.28,1),v=1-u;
   dot(ax,ay,7,.72,'white');dot(ax,ay,4,.96);dot(v*v*ax+2*u*v*cx+u*u*bx,v*v*ay+2*u*v*cy+u*u*by,3.7,.98,'white');
 }
 ctx.restore();
}

const brushes={web,ai,data,seo,security,network};
// The page never owns the scroll position. Scroll and pointer input displace the
// underlying pattern, then a damped approach returns it to its continuous loop.
export function patterns(root,heroBeat,paused){
 const menu=root.querySelector('[data-menu]');
 const intro=root.querySelector('.intro-scene');
 const active=new Set(),all=[];
 const ctl=new AbortController();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const on=(el,name,fn)=>el?.addEventListener(name,fn,{passive:true,signal:ctl.signal});
 let raf=0,then=0,scrolling=true;
 function wake(){
  if(!raf&&active.size&&!document.hidden)raf=requestAnimationFrame(tick)
 }
 const observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    const obj=all.find(entry=>entry.host===e.target);if(!obj)continue;
    if(e.isIntersecting){obj.place=true;active.add(obj)}
    else active.delete(obj);
   }wake()
 });
 const ro=new ResizeObserver(entries=>{
   for(const e of entries){
     const obj=all.find(entry=>entry.host===e.target);if(!obj)continue;
     obj.size=true; obj.place=true;
   }wake()
 });
 const watcher=menu?new MutationObserver(()=>{for(const entry of all)if(entry.kind==='menu')entry.place=true;wake()}):null;
 watcher?.observe(menu,{attributes:true,attributeFilter:['class']});
 const heroData=[...root.querySelectorAll('.hero-frames .vignette')].map(el=>({id:el.classList[1].slice(2),color:el.style.getPropertyValue('--tone-ink')}));
 root.querySelectorAll('[data-pattern]').forEach(host=>{
  const kind=host.classList.contains('mini')?'card':host.classList.contains('artstage')?'hero':host.classList.contains('menu-item')?'menu':'field';
  const cv=document.createElement('canvas');cv.className='service-art';cv.setAttribute('aria-hidden','true');host.prepend(cv);
  const ctx=cv.getContext('2d',{alpha:true});if(!ctx){cv.remove();return}
  const obj={host,cv,ctx,kind,id:host.dataset.pattern,color:host.style.getPropertyValue('--tone-ink'),t:0,u:0,v:0,dx:0,dy:0,view:0,slip:0,place:true,size:true,drawn:false,hover:false,last:-1};
  all.push(obj);observer.observe(host);ro.observe(host);
  const target=kind==='hero'?intro:host;
  on(target,'pointermove',e=>{
   if(e.pointerType==='touch'||reduced.matches)return;
   const r=host.getBoundingClientRect();obj.hover=true;
   obj.dx=(unit((e.clientX-r.left)/r.width)-.5)*2;obj.dy=(unit((e.clientY-r.top)/r.height)-.5)*2;
  });
  on(target,'pointerleave',()=>{obj.dx=obj.dy=0;obj.hover=false});
 });
 function tick(ms){
   raf=0;if(document.hidden)return;
   const dt=min(.055,Math.max(0,(ms-(then||ms-16))/1000));then=ms;
   const menuOpen=menu?.classList.contains('is-open');
   let moving=false;
   const visible=[];
   for(const obj of active){
     if(obj.kind==='menu'&&(!menuOpen||innerWidth<=960))continue;
     if(obj.place||scrolling){
      const r=obj.host.getBoundingClientRect();obj.place=false;
      obj.view=unit((innerHeight-r.top)/(innerHeight+r.height))-.5;
      if(!obj.drawn)obj.slip=obj.view;
     }
     if(obj.size){obj.w=obj.host.clientWidth;obj.h=obj.host.clientHeight}
     if(obj.w&&obj.h)visible.push(obj);
   }
   const calm=reduced.matches;
   for(const obj of visible){
    const {cv,ctx,w,h,kind}=obj;
    const hero=kind==='hero',full=kind==='field'||hero;
    const ratio=min(1.65,devicePixelRatio||1,980/w);
    if(obj.size){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);obj.size=false;obj.drawn=false}
    const frozen=calm||(hero&&paused());
    if(!frozen)moving=true;
    if(frozen&&obj.drawn)continue;
    const mix=1-exp(-dt*6.4);
    obj.slip+=(obj.view-obj.slip)*mix;
    obj.u+=(obj.dx-obj.u)*mix;obj.v+=(obj.dy-obj.v)*mix;
    obj.t+=dt*(obj.hover?1.22:.89);
    if(!scrolling&&ms-obj.last<15&&obj.drawn)continue;
    const beat=hero?(heroBeat?.()||0):0;
    const {id,color}=hero?(heroData[Math.floor(beat)%heroData.length]||heroData[0]||obj):obj;
    if(!brushes[id])continue;
    const H=480*h/w,large=H>320;
    const t=calm?1.1:obj.t+obj.slip*1.75;
    const shift=calm?0:obj.slip;
    let x=(full?280:325)+obj.u*24+shift*48,y=(full ? .48 : large ? .25 : .26)*H+obj.v*19-shift*35;
    if(!full&&H<180){x=394+obj.u*22;y=H*.43}
    if(full&&id==='seo')x=210;
    if(full&&id==='network')x=246;
    ctx.setTransform(cv.width/480,0,0,cv.height/H,0,0);ctx.clearRect(0,0,480,H);
    ctx.lineJoin='round';ctx.lineCap='round';
    brushes[id]({ctx,t,x,y,H,full,color,pen:pen(ctx,color)});
    if(hero){
     const phase=beat%1;
     cv.style.setProperty('--veil',String(frozen?1:min(1,phase*10,(1-phase)*12)));
    }
    obj.last=ms;obj.drawn=true;
   }
   scrolling=false;
   if(moving)wake()
 }
 on(window,'scroll',()=>{scrolling=true;wake()});
 on(document,'visibilitychange',()=>{then=0;wake()});
 on(reduced,'change',()=>{for(const item of all)item.drawn=false;wake()});
 on(intro?.querySelector('.stop-motion'),'click',()=>{
   for(const entry of all)if(entry.kind==='hero')entry.drawn=false;
   wake()
 });
 return ()=>{ctl.abort();cancelAnimationFrame(raf);observer.disconnect();ro.disconnect();watcher?.disconnect();for(const item of all)item.cv.remove()}
}
