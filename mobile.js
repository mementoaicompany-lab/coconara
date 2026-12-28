/* Mobile navigation, labelled map and harbour motion. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const t=s=>window.cocoTranslate?.(s)||s;
const ns='http://www.w3.org/2000/svg';
const originalCocoPin=window.DEFAULT_PINS.find(p=>p.id==='coconara');
window.cocoMapPin=p=>p.id==='coconara'&&Number(p.cx)===Number(originalCocoPin.cx)&&Number(p.cy)===Number(originalCocoPin.cy)?{...p,cx:116,cy:183}:p;
const getOriginalPins=window.getPins;
window.getPins=()=>getOriginalPins().map(window.cocoMapPin);
function svg(type,attrs){const el=document.createElementNS(ns,type);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));return el;}

function setupNavigation(){
 const nav=$('.tab-bar');if(!nav)return;
 const buttons=[...nav.querySelectorAll('.tab-item')],page=id=>id&&document.getElementById('page-'+id);
 // A tab's destination belongs to its markup, independent of visible order/count.
 const entries=buttons.flatMap(button=>{
  const inline=(button.getAttribute('onclick')||'').match(/\bshowPage\s*\(\s*(['"])([a-z][a-z0-9-]*)\1\s*(?:,|\))/i);
  const id=[button.dataset.page,inline?.[2]].find(value=>page(value)?.classList.contains('page'));
  if(!id)return[];
  button.dataset.page=id;button.setAttribute('aria-controls','page-'+id);button.onclick=()=>window.showPage(id,button);
  return[{button,id}];
 });
 nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Main navigation');document.querySelector('.language-bar')?.after(nav);
 const original=window.showPage;
 window.showPage=function(id){
  if(!page(id)?.classList.contains('page'))return;
  // Existing deep links (including food) remain usable without a visible tab.
  original.call(this,id,entries.find(entry=>entry.id===id)?.button||null);
  sync();document.dispatchEvent(new Event('coco:page'));
  // A sticky nav has a moving viewport position; scroll to the new page's start.
  window.scrollTo({top:Math.max(0,window.scrollY+page(id).getBoundingClientRect().top-nav.getBoundingClientRect().height),behavior:'instant'});
 };
 function sync(){
  buttons.forEach(button=>{button.classList.remove('active');button.removeAttribute('aria-current');});
  entries.forEach(({button,id})=>{if(page(id)?.classList.contains('active')){button.classList.add('active');button.setAttribute('aria-current','page');}});
 }
 function measure(){const height=nav.getBoundingClientRect().height;if(height>0)document.documentElement.style.setProperty('--top-nav-space',Math.ceil(height)+'px');}
 if('ResizeObserver'in window)new ResizeObserver(measure).observe(nav);
 window.addEventListener('resize',measure,{passive:true});window.addEventListener('popstate',()=>queueMicrotask(sync));sync();measure();
}
function enlargeFerryTimes(){
 ['nextFerryTime','nextFerryTimeIn'].forEach(id=>{const el=document.getElementById(id);el.closest('.fade-up')?.classList.add('home-ferry-large');el.parentElement.classList.add('time-and-route');});
 ['remainMin','remainMinIn'].forEach(id=>document.getElementById(id).parentElement.classList.add('time-countdown'));
}

/* Label positions are in the original geographic SVG coordinate system. */
const placements={
 mangru:{x:184,y:18,width:125,anchor:'start'},
 hagosudong:{x:250,y:63,width:124,anchor:'start'},
 dalkom:{x:229,y:119,width:115,anchor:'end'},
 biyang:{x:310,y:158,width:96,anchor:'middle'},
 haumok:{x:79,y:166,width:99,anchor:'end'},
 coconara:{x:135,y:187,width:135,anchor:'start'},
 seobinbaeksa:{x:83,y:218,width:103,anchor:'end'},
 geomulrae:{x:287,y:233,width:93,anchor:'start'},
 cheonjin:{x:85,y:260,width:101,anchor:'end'},
 hundert:{x:171,y:257,width:113,anchor:'start'},
 dolkani:{x:190,y:306,width:154,anchor:'middle'}
};
function widthOf(text,size){return [...text].reduce((n,c)=>n+(/[\u2e80-\u9fff\uac00-\ud7af\u3040-\u30ff]/u.test(c)?size:(c===' '?size*.3: c.codePointAt(0)>0xffff?size: size*.54)),0);}
function labelMap(){
 const map=$('#udo-map');if(!map)return;
 map.setAttribute('viewBox','-24 -6 408 346');map.setAttribute('role','group');
 if(typeof isAdminLoggedIn!=='undefined'&&isAdminLoggedIn)return;
 const pins=(typeof getPins==='function'?getPins():window.DEFAULT_PINS).map(window.cocoMapPin);
 pins.forEach(p=>{const g=[...map.querySelectorAll('[data-pin-id]')].find(node=>node.getAttribute('data-pin-id')===p.id);if(!g)return;g.querySelectorAll('.map-name-label,.map-label-leader,.map-name-hit,.map-pin-halo').forEach(n=>n.remove());const pos=placements[p.id]||{x:Number(p.cx)+15,y:Number(p.cy),width:90,anchor:'start'},featured=['coconara','dalkom'].includes(p.id);
 const title=(p.id==='dalkom'?'🍦 ':'')+t(p.name),base=featured?12:10.2,size=Math.min(base,base*pos.width/widthOf(title,base)),width=Math.min(pos.width,widthOf(title,size));
 const name=svg('text',{x:pos.x,y:pos.y,class:'map-name-label'+(featured?' store-label':'')+(p.id==='hundert'?' quiet-label':''),'text-anchor':pos.anchor,'aria-hidden':'true'});name.style.fontSize=size+'px';name.textContent=title;
 const left=pos.anchor==='end'?pos.x-width:pos.anchor==='middle'?pos.x-width/2:pos.x;
 const hit=svg('rect',{x:left-4,y:pos.y-size-4,width:width+8,height:size+11,rx:5,class:'map-name-hit','aria-hidden':'true'});g.append(hit);
 if(featured){const halo=svg('circle',{cx:p.cx,cy:p.cy,r:18,class:'map-pin-halo'});g.prepend(halo);}
 if(Math.hypot(pos.x-p.cx,pos.y-p.cy)>27){const line=svg('path',{d:'M '+p.cx+' '+p.cy+' L '+pos.x+' '+(pos.y-4),class:'map-label-leader'});g.prepend(line);}
 g.append(name);
 });
 if(window.cocoMapListRefresh)window.cocoMapListRefresh();
}
function setupHarbour(){
 const map=$('#udo-map'),boat=$('#ferry-boat');if(!map||!boat)return;
 boat.removeAttribute('clip-path');boat.classList.remove('ferry-one');boat.setAttribute('aria-hidden','true');
 const path=svg('path',{id:'harbor-waterway',d:'M -13 185 Q 25 191 67 185'});map.insertBefore(path,boat);
 let elapsed=5600,last=0,visible=false;
 window.cocoObserveMotion(map,inView=>{visible=inView;last=0;});
 function frame(now){const delta=last?Math.min(100,now-last):0;last=now;const paused=$('.map-motion')?.getAttribute('aria-pressed')==='true';if(!paused&&visible&&!document.hidden)elapsed+=delta;
 const phase=(elapsed%14000)/14000;let progress,direction;
 if(phase<.4){progress=(1-Math.cos(Math.PI*phase/.4))/2;direction=1;}else if(phase<.5){progress=1;direction=1;}else if(phase<.9){progress=(1+Math.cos(Math.PI*(phase-.5)/.4))/2;direction=-1;}else{progress=0;direction=-1;}
 const x=-13+80*progress,y=185+6*progress*(1-progress)+Math.sin(elapsed/380)*.6;
 boat.setAttribute('transform','translate('+x.toFixed(2)+','+y.toFixed(2)+') scale('+(direction*.62)+',.62) translate(-29,-158)');requestAnimationFrame(frame);
 }boat.setAttribute('transform','translate(67,185) scale(.62) translate(-29,-158)');requestAnimationFrame(frame);
}

function init(){
 setupNavigation();enlargeFerryTimes();labelMap();setupHarbour();
 document.addEventListener('coco:map',labelMap);
 document.addEventListener('coco:language',labelMap);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
