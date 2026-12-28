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
   panel.querySelector('.dal-dip').alt=copy.alt;
   panel.querySelector('.latte-temperature').setAttribute('aria-label',copy.temperatureLabel);
  }
  function revealSelected(){
   const current=document.querySelector('.tab-bar [aria-current="page"]');
   if(current)current.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  function visibility(){tab.classList.toggle('latte-away',document.hidden);}
  const words=()=>window.COCO_LATTE_COPY[window.cocoLanguage?.()||'ko'];
  window.CocoFilms.mount(panel.querySelector('[data-film]'),{title:()=>words().title});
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
  if(panel.classList.contains('active'))revealSelected();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
