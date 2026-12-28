/* New seasonal content uses the guide's existing language and page events. */
(()=>{'use strict';
 function init(){
  const tab=document.querySelector('.latte-tab'),panel=document.getElementById('page-latte');
  if(!tab||!panel)return;
  function refresh(){
   const all=window.COCO_LATTE_COPY,copy=all?.[window.cocoLanguage?.()||'ko']||all?.ko;
   if(!copy)return;
   document.querySelectorAll('[data-latte-copy]').forEach(el=>{const value=copy[el.dataset.latteCopy];if(value&&el.textContent!==value)el.textContent=value;});
   tab.setAttribute('aria-label',copy.navAria+' · 20% OFF');
   panel.querySelector('.latte-temperature').setAttribute('aria-label',copy.temperatureLabel);
  }
  function revealSelected(){
   const current=document.querySelector('.tab-bar [aria-current="page"]');
   if(!current)return;
   if(!current.matches('[data-page="dalkom"], [data-page="latte"], [data-page="broadcast"]')){
    current.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    return;
   }
   // Only reveal the button horizontally. Scrolling the document here would
   // pull the language bar back on screen and hide the bottom of the film.
   const nav=current.closest('.tab-bar');
   const item=current.getBoundingClientRect(),bar=nav.getBoundingClientRect();
   const dx=Math.min(0,item.left-bar.left)+Math.max(0,item.right-bar.right);
   if(dx)nav.scrollBy({left:dx,behavior:'instant'});
  }
  function visibility(){tab.classList.toggle('latte-away',document.hidden);}
  const words=()=>window.COCO_LATTE_COPY[window.cocoLanguage?.()||'ko'];
  panel.querySelector('.latte-photo').addEventListener('click',()=>{
   const actual=panel.querySelector('.latte-photo').dataset.original;
   window.cocoShowPhotos?.([actual],0,words().original+' · '+words().title);
  });
  panel.querySelector('.latte-offer').addEventListener('click',()=>{
   window.showPage('dalkom');
   const coupon=document.getElementById('dalkom-coupon');
   requestAnimationFrame(()=>{
    coupon.scrollIntoView({block:'start',behavior:'instant'});
    const first=coupon.querySelector('.island-chapters button');
    first?.click();
    first?.focus({preventScroll:true});
   });
  });
  refresh();visibility();
  document.addEventListener('coco:language',refresh);
  document.addEventListener('coco:page',()=>requestAnimationFrame(revealSelected));
  window.addEventListener('popstate',()=>requestAnimationFrame(revealSelected));
  document.addEventListener('visibilitychange',visibility);
  // A direct hash visit selects the page before mobile navigation is set up.
  const initial=document.querySelector('#page-dalkom.active, #page-latte.active, #page-broadcast.active');
  if(initial)requestAnimationFrame(()=>{
   if(!initial.classList.contains('active'))return;
   revealSelected();
   if(window.scrollY===0){
    const height=document.querySelector('.tab-bar').getBoundingClientRect().height;
    window.scrollTo({top:initial.getBoundingClientRect().top-height,behavior:'instant'});
   }
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
