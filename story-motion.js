/* Silent, inline guide footage. A single media clock drives the coupon and its chapter controls. */
(() => {
  'use strict';
  const copy = () => window.COCO_JOURNEY_COPY[window.cocoLanguage?.() || 'ko'] || window.COCO_JOURNEY_COPY.ko;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function mount(stage, options = {}) {
    const { title, posters, onFrame, onPlayback } = options;
    const film = stage.dataset.film;
    const cover = stage.querySelector('.island-poster');
    const toggle = document.createElement('button');
    const video = document.createElement('video');
    let visible = false, stopped = reduced.matches, failed = false, pending = null;
    let selected = 0, watching = false;
    const player = document.getElementById('training-player');

    video.loop = true;
    video.defaultMuted = video.muted = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('muted', '');
    video.setAttribute('aria-hidden', 'true');
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    toggle.type = 'button';
    toggle.className = 'island-toggle';
    toggle.dataset.localized = 'true';
    cover.after(video);
    stage.append(toggle);

    function labels() {
      const label = title();
      cover.alt = label;
      const action = copy()[stopped ? 'play' : 'paused'];
      toggle.setAttribute('aria-label', action + ' · ' + label);
      toggle.title = action;
      toggle.setAttribute('aria-pressed', String(stopped));
      toggle.hidden = failed;
    }
    function sync() {
      labels();
      if (!visible || stopped || failed || player?.open || document.hidden || stage.hidden || document.querySelector('.dalkom-fullscreen')) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = stage.dataset.filmSrc || 'scenes/' + film + '.mp4';
      video.muted = true;
      video.play().catch(error => {
        if (error.name === 'AbortError') return;
        stopped = true;
        labels();
      });
    }
    function paint() {
      if (pending === null && onFrame) {
        selected = Math.min(posters.length - 1, Math.floor(video.currentTime / 4));
        onFrame(video.currentTime);
      }
    }
    function frame() {
      watching = false;
      if (video.paused || !visible || failed) return;
      paint();
      watch();
    }
    function watch() {
      if (watching || !onFrame || !video.requestVideoFrameCallback) return;
      watching = true;
      video.requestVideoFrameCallback(frame);
    }
    function seek(index) {
      if (!posters?.[index]) return;
      selected = index;
      pending = index * 4;
      stage.classList.remove('is-playing');
      cover.src = posters[index];
      onFrame?.(pending);
      if (failed || !video.readyState) return;
      video.currentTime = pending;
    }
    video.addEventListener('loadedmetadata', () => {
      if (pending !== null) video.currentTime = pending;
    });
    video.addEventListener('seeked', () => {
      if (video.seeking) return;
      pending = null;
      if (video.readyState >= 2) stage.classList.add('is-playing');
      paint();
    });
    video.addEventListener('playing', () => {
      if (pending === null) stage.classList.add('is-playing');
      onPlayback?.(true);
      watch();
    });
    video.addEventListener('pause', () => onPlayback?.(false));
    if (onFrame && !video.requestVideoFrameCallback) video.addEventListener('timeupdate', paint);
    video.addEventListener('error', () => {
      failed = true;
      stage.classList.remove('is-playing');
      onPlayback?.(false);
      if (posters) seek(selected);
      labels();
    });
    toggle.addEventListener('click', () => { stopped = !stopped; sync(); });
    reduced.addEventListener('change', () => {
      if (reduced.matches) { stopped = true; sync(); }
    });
    if (player) new MutationObserver(sync).observe(player, { attributes: true, attributeFilter: ['open'] });
    document.addEventListener('coco:language', labels);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('coco:photos', sync);
    window.cocoObserveMotion(stage, inView => { visible = inView; sync(); });
    const pause = () => { stopped = true; sync(); };
    return { seek, sync, pause };
  }
  window.CocoFilms = Object.freeze({ mount });
})();
