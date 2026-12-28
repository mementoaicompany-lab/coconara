/* The route animation and the silent destination films have independent clocks. */
(()=>{'use strict';
const $=s=>document.querySelector(s),clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
const words=()=>window.COCO_JOURNEY_COPY[window.cocoLanguage?.()||'ko']||window.COCO_JOURNEY_COPY.ko;
const records=new Set();let running=false;
function clock(root,cycle,paint,refresh=()=>{},ready=()=>true,options={}){
 const r={root,cycle,paint,refresh,ready,time:options.start||0,last:0,visible:false,paused:Boolean(options.paused)};records.add(r);
 const api={seek(t){r.time=t;r.last=0;paint(r.time);refresh();},toggle(){r.paused=!r.paused;r.last=0;refresh();},get paused(){return r.paused;},get playing(){return !r.paused&&r.visible&&!document.hidden&&ready();}};
 window.cocoObserveMotion(root,v=>{r.visible=v;r.last=0;refresh();});
 document.addEventListener('visibilitychange',()=>{r.last=0;refresh();});
 paint(r.time);
 if(!running){running=true;requestAnimationFrame(tick);}
 function tick(now){for(const item of records){
  if(!item.root.isConnected){records.delete(item);continue;}
  const page=item.root.closest('.page');
  const active=item.visible&&!item.paused&&!document.hidden&&item.ready()&&(!page||page.classList.contains('active'));
  const dt=active&&item.last?Math.min(80,now-item.last):0;item.last=active?now:0;
  if(active){item.time=(item.time+dt)%item.cycle;item.paint(item.time);}
 }if(records.size)requestAnimationFrame(tick);else running=false;}
 return api;
}
function setupCouponStory(text){
 const shot=$('[data-film="coupon"]'),photo=$('#dal-coupon-photo');
 if(!shot||!photo)return;
 const stage=shot.closest('.island-story'), steps=stage.querySelector('.island-chapters');
 const caption=stage.querySelector('.island-caption'), proof=$('.paper-view');
 const hasBothSides=()=>photo.parentElement.dataset.face==='front';
 const enlarge=()=>window.cocoShowPhotos?.([photo.src],0,text().couponZoom,hasBothSides()?text().couponSides:null);
 // A live copy of the real coupon keeps the counter animation in sync with admin edits.
 const ticket=document.createElement('button');
 ticket.className='island-ticket';
 ticket.type='button';
 ticket.innerHTML='<span class="coupon-side"><img alt="" loading="lazy"></span>';
 ticket.hidden=true;
 shot.append(ticket);
 const syncCoupon=()=>{
  const face=ticket.firstElementChild;
  if(hasBothSides())face.dataset.face='front';
  else face.removeAttribute('data-face');
  ticket.classList.toggle('is-duplex',hasBothSides());
  face.querySelector('img').src=photo.src;
 };
 new MutationObserver(syncCoupon).observe(photo,{attributes:true,attributeFilter:['src']});
 syncCoupon();
 ticket.onclick=proof.onclick=()=>{
  if(!shot.querySelector('.island-toggle').hidden)player.pause();
  enlarge();
 };
 const notes=text().captions.map(()=>{
  const note=document.createElement('span');
  caption.append(note);
  return note;
 });
 const posters=['dalkom/pickup.webp','dalkom/shop.webp','dalkom/taste.webp'];
 let phase=-1;
 const buttons=posters.map((_,i)=>{
  const b=document.createElement('button');
  b.type='button';
  b.innerHTML='<span aria-hidden="true">0'+(i+1)+'</span><strong></strong><i aria-hidden="true"></i>';
  b.addEventListener('click',()=>player.seek(i));
  steps.append(b);
  return b;
 });
 function refresh(){
  const c=text();
  proof.querySelector('.coupon-open-label').textContent=c.couponZoom;
  ticket.setAttribute('aria-label',c.couponZoom);
  steps.setAttribute('aria-label',c.art);
  buttons.forEach((b,i)=>{
   b.querySelector('strong').textContent=c.steps[i];
   b.setAttribute('aria-pressed',String(i===phase));
   b.setAttribute('aria-label',c.steps[i]+' · '+c.captions[i]);
  });
  notes.forEach((node,i)=>{
   if(node.textContent!==c.captions[i])node.textContent=c.captions[i];
   node.setAttribute('aria-hidden',String(i!==phase));
  });
 }
 function paint(seconds){
  const index=Math.min(2,Math.floor(seconds/4));
  if(index!==phase){
   phase=index;
   if(phase!==1 && document.activeElement===ticket)buttons[phase].focus({preventScroll:true});
   ticket.hidden=phase!==1;
   refresh();
  }
  buttons.forEach((b,i)=>{
   const fill=Math.max(0,Math.min(1,seconds/4-i));
   const bar=b.lastElementChild;
   const x='scaleX('+fill.toFixed(3)+')';
   if(bar.style.transform!==x)bar.style.transform=x;
  });
 }
 paint(0);
 const player=window.CocoFilms.mount(shot,{
  posters,title:()=>text().art,onFrame:paint,
  onPlayback:playing=>stage.classList.toggle('is-moving',playing)
 });
 document.addEventListener('coco:language',refresh);
}

// All three boarding checks remain legible even when motion is disabled.
function setupCrewScenes(){
 const warning=$('#ferryLastInfo3')?.closest('.fade-up')?.nextElementSibling;
 [$('#home-ferry-check-body'),warning].filter(Boolean).forEach((target,i)=>{
  const guidance=document.createElement('aside');
  guidance.className='boarding-note';
  guidance.dataset.localized='true';
  guidance.innerHTML='<strong></strong><p></p><p></p><small></small>';
  if(i===0)target.prepend(guidance);else target.firstElementChild.after(guidance);
  function refresh(){
   const c=words();
   guidance.children[0].textContent=c.crewDestination;
   guidance.children[1].textContent=c.crewTitle+' · '+c.crewDestinationNote;
   guidance.children[2].textContent=c.crewAsk+' '+c.crewAnswer+' '+c.crewBoard;
   guidance.children[3].textContent=c.crewNote;
  }
  document.addEventListener('coco:language',refresh);
  refresh();
 });
}
function setupPark(){
 const stage=$('[data-film="park"]');
 if(stage)window.CocoFilms.mount(stage,{title:()=>window.COCO_CHOICE_COPY[window.cocoLanguage?.()||'ko'].parkFullTitle});
}
function initRoute(){const root=$('#ferry-route-journey');if(!root)return;let api;
 const boat=root.querySelector('.route-vessel'),bubble=root.querySelector('.route-time-bubble'),button=root.querySelector('button');
 const active=()=>{const s=window.CoconaraFerry?.getState?.();return ['normal','shortened'].includes(s?.effectiveStatus||s?.status);};
 function refresh(){const w=words();root.setAttribute('aria-label',w.routeLabel);root.querySelector('.route-from').textContent=w.routeFrom;root.querySelector('.route-to').textContent=w.routeTo;bubble.textContent=w.routeTime;button.textContent=(api?.paused?'▶ ':'⏸ ')+(api?.paused?w.play:w.paused);button.setAttribute('aria-pressed',String(Boolean(api?.paused)));root.dataset.operating=String(active());}
 api=clock(root,12000,t=>{const phase=t/12000,progress=(1-Math.cos(phase*2*Math.PI))/2,direction=phase<.5?1:-1;
  boat.style.left=(13+progress*74)+'%';boat.style.transform='translateX(-50%) translateY('+(Math.sin(t/550)*2)+ 'px) scaleX('+direction+')';
  const reveal=Math.min(ease((t%6000)/600),ease((6000-t%6000)/650));bubble.style.opacity=String(.35+.65*reveal);bubble.style.transform='translateX(-50%) translateY('+((1-reveal)*4)+'px) scale('+(.94+.06*reveal)+')';},refresh,active);
 button.onclick=()=>api.toggle();document.addEventListener('coco:language',refresh);document.addEventListener('coconara:ferry-status',refresh);refresh();
}
window.CocoJourney=Object.freeze({setupCouponStory,setupCrewScenes});
function init(){initRoute();setupPark();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
