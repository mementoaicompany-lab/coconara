/* Coastal vehicle scenes. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const copy={
 ko:{vehicles:['코코 1인승','파미 2인승','오픈카 2인승'],pause:'움직임 멈추기',play:'움직임 재생',owner:'달콤아재를 추천하는 코코나라 사장님 캐릭터'},
 en:{vehicles:['Coco · 1 seat','Fami · 2 seats','Open-top · 2 seats'],pause:'Pause motion',play:'Play motion',owner:'The Coconara owner character recommending Dalkom Ajae'},
 ms:{vehicles:['Coco · 1 tempat duduk','Fami · 2 tempat duduk','Kereta terbuka · 2 tempat duduk'],pause:'Hentikan gerakan',play:'Mainkan gerakan',owner:'Watak pemilik Coconara yang mengesyorkan Dalkom Ajae'},
 'zh-HK':{vehicles:['Coco 單人座','Fami 雙人座','開篷車 雙人座'],pause:'暫停動畫',play:'播放動畫',owner:'向旅客推薦 Dalkom Ajae 的 Coconara 老闆角色'},
 'zh-TW':{vehicles:['Coco 單人座','Fami 雙人座','敞篷車 雙人座'],pause:'暫停動畫',play:'播放動畫',owner:'向旅客推薦 Dalkom Ajae 的 Coconara 老闆角色'},
 ja:{vehicles:['ココ 1人乗り','ファミ 2人乗り','オープンカー 2人乗り'],pause:'動きを止める',play:'動きを再生',owner:'Dalkom AjaeをおすすめするCoconara店主のキャラクター'}
};
const words=()=>copy[window.cocoLanguage?.()||'ko'];
const refreshers=[];
function setupVehicles(){
 const player=$('#training-player');
 $$('.vehicle-film').forEach((stage,index)=>{
  const film=stage.querySelector('video'),button=stage.querySelector('button'),photo=stage.querySelector('img');
  let visible=false,failed=false;
  function refresh(){
   const paused=stage.classList.contains('motion-paused');
   photo.alt=words().vehicles[index];
   button.setAttribute('aria-label',words()[paused?'play':'pause']+' · '+photo.alt);
   button.setAttribute('aria-pressed',String(paused));
   if(failed||!visible||paused||player?.open){film.pause();return;}
   if(!film.hasAttribute('src'))film.src=film.dataset.src;
   film.muted=true;
   film.play().catch(error=>{
    if(error.name==='NotAllowedError')stage.classList.add('motion-paused');
   });
  }
  film.addEventListener('playing',()=>film.classList.add('is-ready'),{once:true});
  film.addEventListener('error',()=>{
   failed=true;
   film.classList.remove('is-ready');
   button.hidden=true;
  });
  button.hidden=false;
  // The global motion control in reset.js owns the user's pause setting.
  const observer=new MutationObserver(refresh);
  observer.observe(stage,{attributes:true,attributeFilter:['class']});
  if(player)observer.observe(player,{attributes:true,attributeFilter:['open']});
  window.cocoObserveMotion(stage,inView=>{visible=inView;refresh();});
  refreshers.push(refresh);
 });
}

function init(){setupVehicles();document.addEventListener('coco:language',()=>refreshers.forEach(refresh=>refresh()));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
