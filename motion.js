/* Visible-only media motion, restaurant galleries and ferry guidance. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],tr=s=>window.cocoTranslate?.(s)||s;
const strings={
 ko:{prev:'이전 사진',next:'다음 사진',pause:'멈추기',play:'재생하기',close:'닫기',full:'사진 크게 보기',photos:'사진',crew:'탑승 전 선원분께 확인',question:'“하우목동항행 맞나요?”',crewAlt:'배 앞에서 승객이 선원에게 목적지를 물어보고 확인하는 모습',shipAlt:'정상 운항 중인 배를 표현한 애니메이션'},
 en:{prev:'Previous photo',next:'Next photo',pause:'Pause',play:'Play',close:'Close',full:'View full photo',photos:'Photos',crew:'Ask the crew before boarding',question:'“Is this ferry going to Haumokdong Port?”',crewAlt:'A passenger asks the crew about the destination before boarding',shipAlt:'An animation representing normal ferry service'},
 ms:{prev:'Foto sebelumnya',next:'Foto seterusnya',pause:'Jeda',play:'Main',close:'Tutup',full:'Lihat foto penuh',photos:'Foto',crew:'Tanya kru sebelum menaiki feri',question:'“Adakah feri ini menuju ke Pelabuhan Haumokdong?”',crewAlt:'Penumpang bertanya kepada kru tentang destinasi sebelum menaiki feri',shipAlt:'Animasi perkhidmatan feri biasa'},
 'zh-HK':{prev:'上一張相片',next:'下一張相片',pause:'暫停',play:'播放',close:'關閉',full:'查看完整相片',photos:'相片',crew:'上船前請向船員確認',question:'「這班船是去下牛目洞港嗎？」',crewAlt:'乘客上船前向船員詢問並確認目的地',shipAlt:'示意渡輪正常航行的動畫'},
 'zh-TW':{prev:'上一張照片',next:'下一張照片',pause:'暫停',play:'播放',close:'關閉',full:'查看完整照片',photos:'照片',crew:'上船前請向船員確認',question:'「這班船是去下牛目洞港嗎？」',crewAlt:'乘客上船前向船員詢問並確認目的地',shipAlt:'示意渡輪正常航行的動畫'},
 ja:{prev:'前の写真',next:'次の写真',pause:'一時停止',play:'再生',close:'閉じる',full:'写真を拡大',photos:'写真',crew:'乗船前に船員へ確認',question:'「下牛目洞港行きですか？」',crewAlt:'乗船前に船員へ行き先を質問して確認する乗客',shipAlt:'通常運航を表すフェリーのアニメーション'}
};
const words=()=>strings[window.cocoLanguage?.()||'ko'];const refreshers=[];
function swipe(element,callback){let start;const begin=e=>{start=[e.touches[0].clientX,e.touches[0].clientY];};const end=e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))callback(dx<0?1:-1);};element.addEventListener('touchstart',begin,{passive:true});element.addEventListener('touchend',end,{passive:true});}

window.cocoShowPhotos=function(sources,start,title,couponSides=null,{names,onClose}={}){
 if($('.dalkom-fullscreen')||!sources.length)return;
 const overlay=document.createElement('div');overlay.className='dalkom-fullscreen';overlay.dataset.localized='true';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',title||words().photos);
 const count=couponSides?2:sources.length;
 const changed=()=>document.dispatchEvent(new Event('coco:photos'));
 const frame=couponSides?'<div class="coupon-sheet-stage"><span class="coupon-side" data-face="front"><img></span></div>':'<img>';
 overlay.classList.toggle('coupon-fullscreen',!!couponSides);
 overlay.innerHTML='<button type="button" class="dalkom-full-close">×</button>'+frame+
  '<div class="dalkom-full-controls"><button type="button" class="full-prev">‹</button><span></span><button type="button" class="full-next">›</button></div>';
 const image=overlay.querySelector('img'),counter=overlay.querySelector('.dalkom-full-controls span');
 const sides=overlay.querySelectorAll('.dalkom-full-controls button');
 if(names){overlay.classList.add('dal-photo-viewer');counter.setAttribute('aria-live','polite');}
 let current=start||0,closing=false;const focus=document.activeElement,overflow=document.body.style.overflow;document.body.style.overflow='hidden';
 if(couponSides)image.src=sources[0];
 function draw(){
  if(couponSides){
   image.parentElement.dataset.face=current?'back':'front';
   image.alt=title+' · '+couponSides[current];
   sides.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
   return;
  }
  image.src=sources[current];image.alt=names?.[current]||(title||words().photos)+' '+(current+1);
  counter.textContent=(current+1)+' / '+count;
  if(names)counter.textContent=names[current]+' · '+counter.textContent;
 }
 function change(delta){current=(current+delta+count)%count;draw();}
 function finish(){overlay.remove();document.body.style.overflow=overflow;document.removeEventListener('keydown',keys);window.cocoCloseDalkom=null;onClose?.(current);changed();focus?.focus({preventScroll:true});}
 function close(){if(closing)return;closing=true;if(window.pushPopupState)history.back();else finish();}
 function keys(e){if(e.key==='Escape')close();else if(e.key==='ArrowLeft')change(-1);else if(e.key==='ArrowRight')change(1);else if(e.key==='Tab'){const buttons=[...overlay.querySelectorAll('button:not(:disabled)')],i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}}
 const x=overlay.querySelector('.dalkom-full-close');x.setAttribute('aria-label',words().close);x.onclick=close;
 sides.forEach((button,i)=>{
  if(couponSides){
   button.textContent=couponSides[i];
   button.onclick=()=>{current=i;draw();};
  }else{
   button.disabled=count===1;
   button.setAttribute('aria-label',i?words().next:words().prev);
   button.onclick=()=>change(i?1:-1);
  }
 });
 overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.classList.contains('coupon-sheet-stage'))close();});swipe(overlay,change);document.addEventListener('keydown',keys);document.body.append(overlay);window.cocoCloseDalkom=finish;window.pushPopupState?.();draw();changed();x.focus();
};

function setupFoodGalleries(){
 const records=new Set();
 function enhance(){
  for(const r of records)if(!r.root.isConnected){r.stopObserving?.();records.delete(r);}
  $$('#page-food .food-card').forEach((card,index)=>{
   if(card.querySelector('.food-gallery'))return;const old=[...card.children].find(el=>el.tagName==='DIV'&&[...el.children].some(c=>c.tagName==='IMG'));if(!old)return;
   const images=[...old.children].filter(el=>el.tagName==='IMG');if(!images.length)return;
   const name=window.getFoods?.()[index]?.name||words().photos,sources=images.map(i=>i.getAttribute('src')),root=document.createElement('div');root.className='food-gallery';root.dataset.localized='true';
   root.innerHTML='<div class="food-gallery-stage" tabindex="0"></div><div class="food-gallery-controls"><button type="button" class="food-auto"></button><div><button type="button" class="food-prev">‹</button><span class="food-counter"></span><button type="button" class="food-next">›</button></div></div><div class="food-thumbnails"></div>';
   const stage=root.querySelector('.food-gallery-stage'),thumbs=root.querySelector('.food-thumbnails'),r={root,visible:false,paused:false,current:0,swiped:0};
   images.forEach((img,i)=>{img.removeAttribute('style');img.className='food-gallery-photo';img.loading='lazy';img.decoding='async';img.onclick=()=>{if(performance.now()<r.swiped)return;r.paused=true;refresh();window.cocoShowPhotos(sources,r.current,tr(name));};stage.append(img);const b=document.createElement('button');b.type='button';const thumb=document.createElement('img');thumb.src=sources[i];thumb.alt='';thumb.loading='lazy';b.append(thumb);b.onclick=()=>show(i,true);thumbs.append(b);});old.replaceWith(root);
   function refresh(){stage.setAttribute('aria-label',tr(name)+' · '+words().full);root.querySelector('.food-auto').textContent=(r.paused?'▶ ':'⏸ ')+words()[r.paused?'play':'pause'];root.querySelector('.food-auto').setAttribute('aria-pressed',String(r.paused));root.querySelector('.food-prev').setAttribute('aria-label',words().prev);root.querySelector('.food-next').setAttribute('aria-label',words().next);images.forEach((img,i)=>{img.alt=tr(name)+' · '+words().photos+' '+(i+1);thumbs.children[i].setAttribute('aria-label',words().full+' '+(i+1));});}
   function show(index,manual=false){r.current=(index+images.length)%images.length;if(manual)r.paused=true;images.forEach((img,i)=>{img.classList.toggle('current',i===r.current);img.setAttribute('aria-hidden',String(i!==r.current));thumbs.children[i].setAttribute('aria-pressed',String(i===r.current));});root.querySelector('.food-counter').textContent=(r.current+1)+' / '+images.length;refresh();}
   root.querySelector('.food-prev').onclick=()=>show(r.current-1,true);root.querySelector('.food-next').onclick=()=>show(r.current+1,true);root.querySelector('.food-auto').onclick=()=>{r.paused=!r.paused;refresh();};
   stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(r.current+(e.key==='ArrowRight'?1:-1),true);}else if(e.key==='Enter')images[r.current].click();});swipe(stage,delta=>{r.swiped=performance.now()+450;show(r.current+delta,true);});
   if(images.length===1){root.querySelector('.food-gallery-controls').hidden=true;thumbs.hidden=true;}
   r.refresh=refresh;r.next=()=>show(r.current+1);r.count=images.length;records.add(r);r.stopObserving=window.cocoObserveMotion(root,visible=>{r.visible=visible;});show(0);
  });
 }
 const original=window.renderFoodPage;window.renderFoodPage=function(){const result=original.apply(this,arguments);enhance();return result;};enhance();window.addEventListener('load',enhance);
 setInterval(()=>{if(document.hidden||$('.dalkom-fullscreen')||!$('#page-food').classList.contains('active'))return;for(const r of records)if(r.visible&&!r.paused&&r.count>1)r.next();},4800);
 refreshers.push(()=>records.forEach(r=>r.refresh()));
}

function setupCrewScenes(){window.CocoJourney.setupCrewScenes();}

function setupFerryStatus(){
 const banner=$('#ferry-status-banner');if(!banner)return;
 const scene=document.createElement('div');
 scene.className='island-film crossing-film';
 scene.dataset.film='crossing';
 scene.dataset.localized='true';
 scene.hidden=true;
 scene.innerHTML='<img class="island-poster" loading="lazy" decoding="async" width="768" height="432" src="scenes/crossing.webp" alt=""><strong class="harbor-message" data-choice-copy="ferryBubble">코코나라는 하우목동항!</strong>';
 banner.append(scene);
 const badge=$('#fsb-badge');
 badge.dataset.localized='true';
 badge.setAttribute('aria-live','polite');
 const film=window.CocoFilms.mount(scene,{title:()=>window.COCO_CHOICE_COPY[window.cocoLanguage?.()||'ko'].ferryBubble});
 function sync(){
  const snapshot=window.CoconaraFerry?.getState();
  const state=snapshot?.status||['normal','cancel','pending','closed','shortened'].find(s=>banner.classList.contains(s))||'pending';
  if(!window.CoconaraFerry){
   const data=window.FERRY_STATUS_MAP[state];
   badge.hidden=state==='normal';
   badge.textContent=tr(data.badge||data.title);
   badge.style.background=data.badgeBg||({pending:'#aa750f',closed:'#526078'}[state]);
   badge.style.color='#fff';
  }
  // Never show an underway ferry during cancellations or a special service notice.
  const resolving=!snapshot?.confirmed && ['disconnected','clock','loading'].includes(snapshot?.reason);
  const hidden=state!=='normal' || resolving;
  if(scene.hidden!==hidden){
   scene.hidden=hidden;
   window.cocoRefreshMotionVisibility();
   film.sync();
  }
 }
 new MutationObserver(sync).observe(banner,{attributes:true,attributeFilter:['class']});
 document.addEventListener('coconara:ferry-status',sync);
 refreshers.push(sync);
 sync();
}

function init(){setupFoodGalleries();setupCrewScenes();setupFerryStatus();document.addEventListener('coco:language',()=>refreshers.forEach(f=>f()));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
