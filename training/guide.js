(() => {
  'use strict';
  const copy = {
    ko: {
      promoTitle: '코코나라 소개 영상', promoWatch: '소개 영상 보기',
      heading: '탑승 전 교육영상', intro: '차종을 눌러 조작법과 주의사항을 확인하세요.',
      models: ['코코', '파미', '오픈카'], watch: '교육영상 보기', title: '{name} 교육영상',
      close: '닫기', error: '영상을 재생할 수 없습니다.', direct: '새 창에서 열기'
    },
    en: {
      promoTitle: 'Around Udo with Coconara', promoWatch: 'Watch in Korean',
      heading: 'Before you ride', intro: 'Choose your vehicle for a short video on controls and safety (in Korean).',
      models: ['Coco', 'Fami', 'Open-top'], watch: 'Watch guide', title: '{name} guide (Korean)',
      close: 'Close', error: 'The video could not be played.', direct: 'Open in a new tab'
    },
    ms: {
      promoTitle: 'Udo bersama Coconara', promoWatch: 'Video bahasa Korea',
      heading: 'Sebelum memandu', intro: 'Pilih kenderaan anda untuk menonton panduan penggunaan dan keselamatan dalam bahasa Korea.',
      models: ['Coco', 'Fami', 'Kereta terbuka'], watch: 'Tonton panduan', title: 'Panduan {name} (bahasa Korea)',
      close: 'Tutup', error: 'Video tidak dapat dimainkan.', direct: 'Buka dalam tab baharu'
    },
    'zh-HK': {
      promoTitle: '跟 Coconara 環遊牛島', promoWatch: '觀看介紹短片（韓語）',
      heading: '出發前教學短片', intro: '請選擇車款，觀看操作及安全須知短片（韓語）。',
      models: ['Coco', 'Fami', '開篷車'], watch: '觀看教學', title: '{name} 教學短片（韓語）',
      close: '關閉', error: '未能播放短片。', direct: '在新分頁開啟'
    },
    'zh-TW': {
      promoTitle: '跟著 Coconara 暢遊牛島', promoWatch: '觀看介紹影片（韓語）',
      heading: '出發前教學影片', intro: '請選擇車款，觀看操作與安全須知影片（韓語）。',
      models: ['Coco', 'Fami', '敞篷車'], watch: '觀看教學', title: '{name} 教學影片（韓語）',
      close: '關閉', error: '無法播放影片。', direct: '在新分頁開啟'
    },
    ja: {
      promoTitle: 'ココナラと巡る牛島の旅', promoWatch: '紹介動画を見る（韓国語）',
      heading: '乗車前のガイド動画', intro: 'ご利用の車種を選び、操作方法と注意点を動画（韓国語）でご確認ください。',
      models: ['ココ', 'ファミ', 'オープンカー'], watch: '動画を見る', title: '{name}の乗車ガイド（韓国語）',
      close: '閉じる', error: '動画を再生できません。', direct: '新しいタブで開く'
    }
  };
  const dialog = document.querySelector('#training-player');
  const video = dialog.querySelector('video');
  const status = dialog.querySelector('.training-error');
  const heading = document.querySelector('#training-heading');
  const links = [...document.querySelectorAll('a[data-guide]')];
  const vehicles = ['coco', 'fami', 'open'];
  const words = () => copy[window.cocoLanguage?.()] || copy.ko;
  const name = link => words().models[vehicles.indexOf(link.dataset.guide)];
  const title = link => {
    if (link.hasAttribute('data-dal-film')) return link.dataset.filmTitle || link.innerText;
    if (link.dataset.guide === 'promo') return words().promoTitle;
    return words().title.replace('{name}', name(link));
  };
  const positions = new Map();
  let active;
  function translate() {
    const labels = words();
    document.querySelectorAll('[data-guide-text]').forEach(el => {
      const key = el.dataset.guideText;
      el.textContent = key === 'models' ? labels.models.join(' · ') : labels[key];
    });
    links.forEach(link => {
      // The film has its own localized caption and duration in the link.
      if (link.dataset.guide === 'promo' || link.hasAttribute('data-dal-film')) return;
      const label = link.querySelector('strong');
      if (label) label.textContent = name(link);
      const time = link.querySelector('.training-label span')?.textContent;
      link.setAttribute('aria-label', time ? title(link) + ' · ' + time : name(link) + ' · ' + labels.watch);
    });
  }
  translate();
  document.addEventListener('coco:language', translate);
  const plainClick = e => e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
  document.querySelector('.training-shortcut').addEventListener('click', e => {
    if (!plainClick(e) || !window.showPage) return;
    e.preventDefault();
    window.showPage('coconara');
    heading.focus({preventScroll: true});
  });
  // The links also work as direct MP4 links without a dialog-capable browser.
  if (typeof dialog.showModal !== 'function') return;
  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', e => {
      if (!plainClick(e)) return;
      e.preventDefault();
      if (dialog.open) return;
      active = link;
      status.hidden = true;
      status.querySelector('a').href = link.href;
      dialog.querySelector('h2').textContent = title(link);
      video.setAttribute('aria-label', title(link));
      dialog.classList.toggle('is-portrait', link.hasAttribute('data-portrait'));
      dialog.classList.toggle('is-latte', link.dataset.guide === 'cream-latte');
      dialog.returnValue = '';
      dialog.showModal();
      window.pushPopupState?.();
      const inline = link.closest('.dal-reel')?.querySelector('video');
      inline?.pause();
      video.loop = Boolean(inline);
      video.muted = inline ? inline.muted : false;
      video.src = link.href;
      const elapsed = inline?.currentTime ?? positions.get(link.dataset.guide);
      if (elapsed) video.currentTime = elapsed;
      video.play().catch(() => {
        // Native controls remain available if the browser requires another tap.
        if (video.error && dialog.open) status.hidden = false;
      });
    });
  });
  video.addEventListener('error', () => {
    if (dialog.open && video.hasAttribute('src')) status.hidden = false;
  });
  function close() {
    if (window.pushPopupState && history.state?.popupDepth) history.back();
    else dialog.close();
  }
  dialog.querySelector('.training-close').addEventListener('click', close);
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  dialog.addEventListener('close', () => {
    if (!active) return;
    const inline = active.closest('.dal-reel')?.querySelector('video');
    if (inline && inline.currentSrc === video.currentSrc && inline.readyState) {
      inline.currentTime = video.ended ? 0 : video.currentTime;
    } else if (video.ended) positions.delete(active.dataset.guide);
    else if (video.currentTime > 0) positions.set(active.dataset.guide, video.currentTime);
    video.pause();
    dialog.classList.remove('is-portrait', 'is-latte');
    video.removeAttribute('src');
    video.load();
    active.focus({preventScroll: true});
    active = null;
  });
  window.addEventListener('pagehide', () => video.pause());
})();
