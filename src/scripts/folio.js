import gsap from '../vendor/gsap/index.js';

const clamp=x=>Math.min(1,Math.max(0,x));
function ease(a,b,x){
 const t=clamp((x-a)/(b-a));
 return t*t*(3-2*t);
}

// Parcels follow the same dispatch routes forwards and backwards with the page.
// This canvas is purely illustrative. All quantities come from the monthly order table.
function makeRoutes(canvas){
 const ctx=canvas.getContext('2d');
 if(!ctx)return ()=>{};
 let W=0,H=0;
 return (elapsed,progress,resize)=>{
   if(!W||resize){
    W=canvas.clientWidth;H=canvas.clientHeight;
    const scale=Math.min(window.devicePixelRatio||1,1.5,1580/W);
    canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
   }
   ctx.clearRect(0,0,W,H);
   const width=Math.max(580,W);
   const slope=(x,i)=>H*(.36+.11*i)+.079*H*Math.sin(x/width*6+progress*2+.41*i)-x*.16;
   ctx.lineWidth=1.35;
   for(let i=-2;i<=5;i++){
     ctx.beginPath();ctx.strokeStyle='#85560040';
     ctx.setLineDash([4,8]);ctx.lineDashOffset=-elapsed*9;
     for(let x=-10;x<W+20;x+=12)ctx.lineTo(x,slope(x,i));
     ctx.stroke();ctx.setLineDash([]);
     for(let k=0;k<4;k++){
       const x=((k*.25+elapsed*(.016+i*.0008)+i*.175+progress*.24+2)%1)*(width+90)-45;
       const y=slope(x,i),size=10+((k*8+11*i+60)%13);
       ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan(slope(x+1,i)-y));
       ctx.strokeStyle='#86562070';ctx.fillStyle='#ffdb82';ctx.beginPath();
       ctx.roundRect(-size,-size*.72,size*2,size*1.44,2);ctx.fill();ctx.stroke();
       ctx.fillStyle='#fff0c2';ctx.fillRect(-size*.2,-size*.71,size*.4,size*1.41);
       ctx.fillStyle='#86562090';ctx.fillRect(size*.44,size*.26,size*.37,1.4);ctx.restore();
     }
   }
 };
}

export function mountWork(){
 const root=document.querySelector('#folio');
 if(!root)return ()=>{};
 const $=sel=>root.querySelector(sel),all=sel=>[...root.querySelectorAll(sel)];
 const controller=new AbortController();
 const on=(el,name,fn)=>el.addEventListener(name,fn,{signal:controller.signal,passive:true});
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const pause=$('.freeze'),studio=$('.cloth-scene'),swatches=all('.swatches button');
 const shots=all('.package-shot'),details=all('.closeup img'),zoom=$('.inspect-label');
 let current=0,manual=false,autoTime=0;
 function choose(i){
   if(i===current)return;
   current=i;
   swatches.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
   shots.forEach((el,j)=>{
     el.classList.toggle('chosen',i===j);
     el.setAttribute('aria-hidden',String(i!==j));
     details[j].classList.toggle('chosen',i===j);
   });
   studio.style.setProperty('--dye',swatches[i].dataset.tint);
   $('.pack-name').textContent=swatches[i].dataset.name;
 }
 swatches.forEach((el,i)=>on(el,'click',()=>{manual=true;choose(i)}));
 on(zoom,'click',()=>{
   manual=true;
   const open=studio.classList.toggle('comparing');
   zoom.textContent=open?'Single view':'Compare';
   zoom.setAttribute('aria-pressed',String(open));
 });
 on($('.pack-tools'),'focusin',()=>{manual=true});
 let touch=null;
 const stage=$('.try-on');
 on(stage,'pointerdown',e=>{if(!e.target.closest('button'))touch=[e.clientX,e.clientY]});
 on(stage,'pointercancel',()=>{touch=null});
 on(stage,'pointerup',e=>{
   if(!touch)return;
   const dx=e.clientX-touch[0],dy=e.clientY-touch[1];touch=null;
   if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)*1.4){
     manual=true;choose((current+shots.length+(dx<0?1:-1))%shots.length);
   }
 });
 function aim(e){
   if(e.pointerType!=='mouse'||reduced||frozen||studio.classList.contains('comparing'))return;
   const rect=$('.package-shot.chosen').getBoundingClientRect();
   const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
   const lens=$('.closeup').style;
   if(x>.08&&x<.92&&y>.08&&y<.92){
     lens.setProperty('--mx',(50-310*(.18+.64*x))+'%');
     lens.setProperty('--my',(50-462*(.14+.72*y))+'%');
   }
 }
 on(stage,'pointermove',aim);
 on(stage,'pointerleave',()=>{touch=null;$('.closeup').style.removeProperty('--mx');$('.closeup').style.removeProperty('--my')});

 const data=$('.chartbox').dataset,values=JSON.parse(data.values);
 const ranges=all('.ranges button'),bars=all('.bar'),amount=$('#amount'),when=$('#when');
 const months=bars.map((_,i)=>new Date(+data.year,i,1).toLocaleDateString('en-US',{month:'long',year:'numeric'}));
 let metric=0,spot=-1,selected=false;
 function mark(i){
   if(spot===i)return;
   spot=i;
   bars.forEach((el,j)=>{el.classList.toggle('spot',i===j);el.setAttribute('aria-pressed',String(i===j))});
   amount.textContent=values[metric][i].toLocaleString('en-US');when.textContent=months[i];
 }
 function plot(k){
   metric=k;spot=-1;const series=values[k],peak=Math.max(...series);
   ranges.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===k)));
   bars.forEach((el,i)=>{
    el.style.setProperty('--h',series[i]*100/peak+'%');
    el.setAttribute('aria-label',months[i]+', '+series[i].toLocaleString('en-US')+' '+ranges[k].textContent);
   });mark(series.indexOf(peak));
 }
 plot(0);
 ranges.forEach((el,i)=>on(el,'click',()=>{selected=true;plot(i)}));
 bars.forEach((el,i)=>{
   const inspect=()=>{selected=true;mark(i)};
   on(el,'focus',inspect);on(el,'click',inspect);on(el,'pointermove',e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))inspect()});
 });
 const chapters=all('.chapter').map(el=>({el,id:el.id,scene:el.querySelector('.work-scene'),p:0,goal:0,visible:false,elapsed:0,cache:-1}));
 const intro=$('.work-intro'),stamps=all('.check-track span'),coffee=$('.coffee-scene');
 const draw=makeRoutes($('.shipments'));
 let frozen=false,reduced=preference.matches,raf=0,then=0,dirty=true,resized=true,introActive=false;
 let start,idle;
 // All the chapters use a one-unit playhead. There are no visibility callbacks
 // in the timelines. The same position yields the same frame in either direction.
 const ctx=gsap.context(()=>{
   const letters=all('.cut-type i'),snaps=all('.snap');
   start=gsap.timeline({paused:true}).from(letters,{yPercent:34,scaleY:.78,rotation:5,ease:'power4.out',duration:1.08,stagger:.036})
    .from(snaps,{scale:.3,opacity:.35,yPercent:20,rotation:18,duration:1.02,stagger:.096,ease:'back.out(1.35)'},.08);
   if(document.documentElement.dataset.passing)start.time(.59,true);
   idle=gsap.timeline({repeat:-1,paused:true,delay:1.5});
   idle.to(letters,{yPercent:-6,scaleY:1.045,repeat:1,yoyo:true,stagger:.053,duration:.53,ease:'sine.inOut'},1.8);
   snaps.forEach((el,i)=>{
    const r=[-14,14,-3];

    idle.to(el,{yPercent:i===2?-8:3,rotation:r[i]*1.6,duration:2.9,ease:'sine.inOut'},0)
     .to(el,{yPercent:0,rotation:r[i],duration:2.9,ease:'sine.inOut'},2.9);
   });
   for(const ch of chapters){
    const tl=ch.tl=gsap.timeline({paused:true,defaults:{ease:'power2.inOut',immediateRender:false}});
    const at=s=>ch.el.querySelector(s),many=s=>[...ch.el.querySelectorAll(s)];
    tl.to({u:0},{u:1,duration:1},0);
    tl.fromTo(at('.work-copy'),{y:ch.id==='social'?0:55},{y:-3,duration:.57},0);
    tl.fromTo(at('h2'),{scale:.945,transformOrigin:'left center'},{scale:1,duration:.53},.01);
    tl.fromTo(at('.narrative'),{y:17},{y:0,duration:.45},.14);
    if(ch.id==='social'){
      tl.fromTo(at('.tabletop img'),{scale:1.02,rotation:0},{scale:1.1,rotation:0,duration:1,ease:'sine.inOut'},0)
       .fromTo(at('.portrait'),{rotation:-17,xPercent:11,yPercent:11},{rotation:-7,xPercent:-6,yPercent:-3,duration:.82},.02)
       .fromTo(at('.pastry'),{rotation:15,xPercent:-10,yPercent:9},{rotation:6,xPercent:4,yPercent:0,duration:.79},.09)
       .fromTo(at('.coffee-seal'),{scale:.77,rotation:-52},{scale:1,rotation:31,duration:.65},.1)
       .fromTo(many('.print img+img'),{clipPath:'inset(100% 0% 0% 0%)',scale:1.2},{clipPath:'inset(0% 0% 0% 0%)',scale:1,stagger:.082,duration:.202},.49)
       .fromTo(many('.print img:first-child'),{scale:1.02},{scale:1.18,duration:.72},0);
    }
    if(ch.id==='begood'){
      tl.fromTo(at('.seams'),{scale:1.35,yPercent:15},{scale:1,yPercent:-9,duration:1},0)
       .fromTo(at('.product-options'),{rotation:25,scale:.71,xPercent:16,yPercent:9},{rotation:-14,scale:1.04,xPercent:0,yPercent:-1,duration:.58},0)
       .to(at('.product-options'),{rotation:-4,scale:.95,duration:.36},.64)
       .fromTo(at('.closeup'),{scale:.5,opacity:0,xPercent:29},{scale:1,opacity:1,xPercent:0,duration:.19},.38)
       .to(at('.closeup'),{scale:.82,xPercent:14,opacity:0,duration:.12},.84);
    }
    if(ch.id==='dental'){
      tl.fromTo(at('.evening'),{opacity:.92},{opacity:.04,duration:.96},0)
       .fromTo(at('.moonlight'),{yPercent:110,rotation:-31},{yPercent:0,rotation:12,duration:.85},0)
       .fromTo(at('.star-bed'),{opacity:.18,yPercent:6},{opacity:.97,yPercent:-4,duration:.8},.08)
       .fromTo(at('.distant-town'),{y:48},{y:0,duration:.86},0)
       .fromTo(at('.town'),{y:78},{y:0,duration:.69},.04)
       .fromTo(many('.speech,.appointment'),{opacity:0,scale:.72,y:26},{opacity:1,scale:1,y:0,ease:'back.out(1.16)',duration:.19,stagger:.128},.128)
       .fromTo(at('.appointment path:last-child'),{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.126},.634);
    }
    if(ch.id==='orders'){
      tl.fromTo(many('.bar span'),{scaleY:.04},{scaleY:1,duration:.32,stagger:.033,ease:'power3.out'},.106)
       .fromTo(at('.plothead'),{y:17},{y:0,duration:.42},.18);
    }
    if(ch.id==='accounts'){
      tl.fromTo(at('.vault-seal'),{scale:1.58},{scale:1,duration:.79},0)
       .fromTo(at('.file-body'),{scale:.62},{scale:1,duration:.49},.02)
       .fromTo(at('.sheet-in'),{y:-50},{y:9,duration:.38},.21)
       .fromTo(at('.scan-band'),{y:-132,opacity:0},{y:-118,opacity:1,duration:.13},.13)
       .to(at('.scan-band'),{y:119,duration:.34,ease:'sine.inOut'},.26)
       .to(at('.scan-band'),{opacity:0,duration:.08},.60)
       .fromTo(at('.guard-mark'),{scale:.51},{scale:1,duration:.25,ease:'back.out(1.3)'},.46)
       .fromTo(at('.guard-tick'),{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.17},.54);
    }
   }
 },root);
 function transport(){
   const calm=frozen||reduced;
   root.classList.toggle('stopped',calm);
   pause.setAttribute('aria-pressed',String(calm));pause.title=calm?'Play motion':'Pause motion';pause.setAttribute('aria-label',pause.title);
   if(calm)start.progress(1).pause();
   const halt=calm||document.hidden||!introActive;
   if(start.progress()!==1)start.paused(halt);
   idle.paused(halt);
 }
 function measure(){
   const vh=innerHeight;
   const seen=intro.getBoundingClientRect().bottom>0;
   if(seen!==introActive){introActive=seen;transport()}
   for(const ch of chapters){
    const rect=ch.el.getBoundingClientRect(),vis=!ch.el.hidden&&rect.bottom>0&&rect.top<vh;
    const arriving=!ch.visible&&vis;
    ch.visible=vis;
    // Short screens still get the whole story before the tall panel scrolls away.
    ch.goal=clamp((vh*.97-rect.top)/(vh*1.23));
    if(arriving||!vis)ch.p=ch.goal;

   }
   for(const ch of chapters)ch.el.classList.toggle('in-frame',ch.visible);
   dirty=false;
 }
 function tick(now){
   raf=0;if(document.hidden)return;
   const dt=Math.min(.05,Math.max(0,(now-(then||now-16))*.001));then=now;
   if(dirty)measure();
   let running=false;
   for(const ch of chapters){
    if(!ch.visible)continue;
    const stop=frozen||reduced;
    if(!stop)ch.elapsed+=dt;
    ch.p+=(ch.goal-ch.p)*(1-Math.exp(-dt*14));
    if(Math.abs(ch.p-ch.goal)<.0001)ch.p=ch.goal;
    const p=stop ? .87 : ch.p;
    const change=Math.abs(ch.cache-p)>.00001||resized;
    if(change){ch.tl.progress(p);ch.cache=p}
    if(ch.id==='social'&&change){
      const inset=stop?0:1-ease(.42,.77,p);
      coffee.style.clipPath='inset(0 '+(inset*4.4)+'% 0 round '+(inset*24)+'px)';
    }
    if(ch.id!=='social'&&change){
      const edge=stop?0:(1-ease(.06,.61,p))*(innerWidth<=780?4.6:10);
      ch.scene.style.setProperty('--edge',edge+'svh');
    }
    if(ch.id==='begood'&&!manual&&!stop){
      if(p>.5&&p<.985){
        autoTime+=dt;
        choose(Math.floor(autoTime/4.6)%shots.length);
        running=true;
      }
    }
    if(ch.id==='orders'){
      if(!selected)mark(Math.round(10*ease(.16,.684,p)));
      if(!stop||change)draw(ch.elapsed,p,resized||ch.resizeCanvas);
      ch.resizeCanvas=false;
      if(!stop)running=true;
    }
    if(ch.id==='accounts'&&change)stamps.forEach((el,i)=>el.classList.toggle('verified',p>=[.26,.49,.68][i]));
    if(!stop&&ch.p!==ch.goal)running=true;
   }
   resized=false;
   if(running)wake();
 }
 function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
 const scroll=()=>{dirty=true;wake()};
 const resize=()=>{resized=true;for(const ch of chapters)ch.resizeCanvas=true;scroll()};
 const observer=new ResizeObserver(resize);observer.observe(root);
 on(window,'scroll',scroll);on(window,'resize',resize);
 on(pause,'click',()=>{frozen=!frozen;transport();resize()});
 on(preference,'change',()=>{reduced=preference.matches;transport();resize()});
 on(document,'visibilitychange',()=>{then=0;transport();scroll()});
 transport();tick(performance.now());
 return ()=>{cancelAnimationFrame(raf);controller.abort();observer.disconnect();ctx.revert()};
}
