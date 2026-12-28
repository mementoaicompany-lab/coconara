/* Inline guide footage. A single media clock drives the coupon and its chapter controls. */
(() => {
  'use strict';
  const copy = () => window.COCO_JOURNEY_COPY[window.cocoLanguage?.() || 'ko'] || window.COCO_JOURNEY_COPY.ko;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  // Select one inline film on the active page. Exclude the sticky
  // navigation, and let a deliberate play request win until it leaves view.
  const reels = [];
  const nav = document.querySelector('.tab-bar');
  const modal = document.getElementById('training-player');
  let current = null, preferred = null, queued = false;
  function chooseReel(request) {
    if (request) preferred = request;
    const active = document.querySelector('#page-dalkom.active, #page-latte.active, #page-broadcast.active');
    let best = null, score = 0;
    if (active && !document.hidden && !modal.open && !document.querySelector('.dalkom-fullscreen')) {
      const vp = window.visualViewport;
      const top = Math.max(vp?.offsetTop || 0, nav.getBoundingClientRect().bottom);
      const bottom = (vp?.offsetTop || 0) + (vp?.height || innerHeight);
      const height = bottom - top;
      if (height <= 0) return stopReels();
      const atEnd = bottom + scrollY >= document.documentElement.scrollHeight - 2;
      const full = document.fullscreenElement || document.webkitFullscreenElement;
      const expanded = full || clips.find(clip => clip.webkitDisplayingFullscreen);
      for (const reel of reels) {
        if (active !== reel.page || (expanded && expanded !== reel.stage)) continue;
        if (!reel.canPlay() && request !== reel) continue;
        if (expanded) { best = reel; break; }
        const r = reel.stage.getBoundingClientRect();
        const shown = Math.min(bottom, r.bottom) - Math.max(top, r.top);
        if (shown <= 0 || !r.width) continue;
        const ratio = shown / Math.min(r.height, height);
        if (reel === preferred && (ratio >= .25 || reel === request)) { best = reel; break; }
        if (ratio < (active === broadcast ? .4 : .2)) continue;
        // When several clips fit, prefer the first on entry and the last
        // at the bottom. In between, favour the centre of the visible area.
        const distance = Math.abs(r.top + r.bottom - top - bottom) / (2 * height);
        let rank = ratio - distance * .4 + (current === reel ? .05 : 0);
        if (reel.stage === firstClip && r.top >= top && ratio >= .95) rank += .3;
        if (reel.stage === lastClip && atEnd) rank += .4;
        if (rank > score) { best = reel; score = rank; }
      }
    }
    if (preferred !== best) preferred = null;
    if (current !== best) {
      current?.suspend();
      current = best;
    }
    current?.sync();
  }
  function requestUpdate() {
    if (queued || (!current && !reels.some(reel => reel.page.classList.contains('active')))) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; chooseReel(); });
  }
  function stopReels() {
    current?.suspend();
    current = preferred = null;
  }
  document.addEventListener('scroll', requestUpdate, {capture: true, passive: true});
  window.addEventListener('resize', requestUpdate, {passive: true});
  window.visualViewport?.addEventListener('resize', requestUpdate, {passive: true});
  window.visualViewport?.addEventListener('scroll', requestUpdate, {passive: true});
  window.addEventListener('pageshow', requestUpdate);
  window.addEventListener('pagehide', stopReels);
  document.addEventListener('coco:page', requestUpdate);
  document.addEventListener('coco:photos', () => chooseReel());
  document.addEventListener('visibilitychange', () => document.hidden ? stopReels() : requestUpdate());
  new MutationObserver(() => chooseReel()).observe(modal, {attributes: true, attributeFilter: ['open']});

  // A native player can be started, paused or unmuted using browser controls.
  // Keep a paused clip in its slot until the visitor scrolls to another one.
  function mountBroadcast(video) {
    const page = video.closest('.page');
    let manualPause = false, attempted = false;
    const reel = {
      page, stage: video,
      canPlay: () => !video.error && !video.ended,
      suspend() {
        attempted = false;
        video.pause();
        video.muted = true;
      },
      sync() {
        if (manualPause || attempted || !video.paused) return;
        attempted = true;
        video.muted = true;
        // A browser that blocks autoplay still exposes the native play button.
        video.play().catch(() => {});
      }
    };
    reels.push(reel);
    video.addEventListener('play', () => {
      if (video.paused) return;
      if (document.hidden || !page.classList.contains('active')) return reel.suspend();
      if (!attempted || manualPause || current !== reel) {
        manualPause = false;
        chooseReel(reel);
        if (current !== reel) reel.suspend();
      }
    });
    video.addEventListener('pause', () => {
      if (current === reel && !document.hidden && video.paused && !video.ended && !video.seeking) {
        manualPause = true;
      }
    });
    video.addEventListener('ended', requestUpdate);
    video.addEventListener('error', requestUpdate);
    video.addEventListener('webkitbeginfullscreen', requestUpdate);
    video.addEventListener('webkitendfullscreen', requestUpdate);
  }
  const broadcast = document.getElementById('page-broadcast');
  const clips = Array.from(broadcast?.querySelectorAll('video') || []);
  const firstClip = clips[0], lastClip = clips[clips.length - 1];
  if (clips.length) {
    clips.forEach(mountBroadcast);
    new MutationObserver(requestUpdate).observe(broadcast, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('fullscreenchange', requestUpdate);
    document.addEventListener('webkitfullscreenchange', requestUpdate);
    requestUpdate();
  }

  function mount(stage, options = {}) {
    const { title, posters, onFrame, onPlayback } = options;
    const film = stage.dataset.film;
    const cover = stage.querySelector('.island-poster');
    const toggle = document.createElement('button');
    const video = document.createElement('video');
    let visible = false, stopped = reduced.matches, failed = false, pending = null;
    let selected = 0, watching = false;
    const page = stage.closest('#page-dalkom, #page-latte');
    const link = stage.querySelector('[data-dal-film]');
    const sound = link && document.createElement('button');
    let source = link?.getAttribute('href') || stage.dataset.filmSrc || 'scenes/' + film + '.mp4';
    const reel = { stage, page, sync, suspend, canPlay: () => !stopped && !failed };
    let attempt = 0;
    function suspend() {
      attempt++;
      video.pause();
      if (!video.muted) video.muted = true;
      labels();
    }
    // A deliberate chapter selection restarts playback. Autoplay advances only
    // when this reel wins the visibility check, even if a dialog opened at EOF.
    function changeSource(manual) {
      const next = link.getAttribute('href');
      if (source !== next || failed) {
        suspend();
        stage.classList.remove('is-playing');
        source = next;
        failed = false;
        if (video.hasAttribute('src')) {
          video.removeAttribute('src');
          video.load();
        }
      } else if (manual && video.readyState) {
        video.currentTime = 0;
      }
      if (manual) {
        stopped = false;
        chooseReel(reel);
      } else {
        requestUpdate();
      }
      labels();
    }

    video.loop = !options.onEnded;
    if (options.onEnded) video.addEventListener('ended', requestUpdate);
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
    if (sound) {
      sound.type = 'button';
      sound.className = 'dal-volume';
      sound.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="muted" d="m16 10 5 5m0-5-5 5"/><path class="audible" d="M16 8q4 4 0 8m3-11q6.5 7 0 14"/></svg>';
      sound.addEventListener('click', () => {
        video.muted = !video.muted;
        if (!video.muted) { stopped = false; chooseReel(reel); }
        labels();
      });
      stage.append(sound);
    }

    function labels() {
      const label = title();
      cover.alt = label;
      const paused = stopped || Boolean(page && (current !== reel || video.paused));
      const action = copy()[paused ? 'play' : 'paused'];
      toggle.setAttribute('aria-label', action + ' · ' + label);
      toggle.title = action;
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.hidden = failed;
      if (sound) {
        sound.title = options.volume()[video.muted ? 0 : 1];
        sound.setAttribute('aria-label', sound.title + ' · ' + label);
        sound.setAttribute('aria-pressed', String(!video.muted));
        sound.hidden = failed || link.hasAttribute('data-silent');
      }
    }
    function sync() {
      if (page && current !== reel) return;
      if (stopped || failed) {
        if (!video.paused) { attempt++; video.pause(); }
        return;
      }
      if (!visible || modal.open || document.hidden || stage.hidden || document.querySelector('.dalkom-fullscreen')) {
        suspend();
        return;
      }
      if (video.ended && options.onEnded) {
        options.onEnded();
        return;
      }
      if (!video.paused) return;
      const token = ++attempt;
      if (!video.hasAttribute('src')) video.src = source;
      video.play().catch(error => {
        if (token !== attempt || error.name === 'AbortError') return;
        stopped = true;
        if (page) requestUpdate();
        video.muted = true;
        labels();
      });
      labels();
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
      if (page && !stopped && !failed) chooseReel(reel);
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
      if (video.paused) return;
      labels();
      if (pending === null) stage.classList.add('is-playing');
      onPlayback?.(true);
      watch();
    });
    video.addEventListener('pause', () => { labels(); onPlayback?.(false); });
    if (sound) video.addEventListener('volumechange', labels);
    if (onFrame && !video.requestVideoFrameCallback) video.addEventListener('timeupdate', paint);
    video.addEventListener('error', () => {
      if (!video.error || !video.hasAttribute('src')) return;
      failed = true;
      if (page) requestUpdate();
      stage.classList.remove('is-playing');
      onPlayback?.(false);
      if (posters) seek(selected);
      labels();
    });
    toggle.addEventListener('click', () => {
      if (page) {
        stopped = current === reel && !video.paused;
        chooseReel(stopped ? null : reel);
      } else {
        stopped = !stopped;
        sync();
        labels();
      }
    });
    reduced.addEventListener('change', () => {
      if (reduced.matches) { stopped = true; suspend(); }
    });
    document.addEventListener('coco:language', labels);
    if (page) {
      reels.push(reel);
      labels();
      window.cocoObserveMotion(stage, inView => {
        visible = inView;
        if (!visible && current === reel) stopReels();
        requestUpdate();
      });
    } else {
      new MutationObserver(sync).observe(modal, {attributes: true, attributeFilter: ['open']});
      document.addEventListener('visibilitychange', sync);
      document.addEventListener('coco:photos', sync);
      window.cocoObserveMotion(stage, inView => { visible = inView; sync(); });
    }
    return { seek, sync, changeSource };
  }
  window.CocoFilms = Object.freeze({ mount });
})();
