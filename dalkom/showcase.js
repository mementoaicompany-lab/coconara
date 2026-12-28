/* Photo stories for Dalkom Ajae. Only the selected collection needs to load. */
(() => {
  'use strict';
  const groups = {
    menu: { film: 'two-flavours', items: ['peanut', 'hallabong', 'latte', 'puff'] },
    gift: { film: 'little-udo', items: ['souvenirs', 'pink-fami', 'resin', 'boxed'] },
    place: { film: 'by-the-sea', items: ['beachfront', 'window', 'terrace', 'inside'] }
  };
  const copy = {
    ko: {
      volume: ['소리 켜기', '소리 끄기'], expand: '영상 크게 보기', browse: '메뉴 보기', album: '달콤아재 둘러보기', benefit: '20% 쿠폰',
      menu: '메뉴', gift: '마그넷', place: '매장과 바다',
      prev: '이전 사진', next: '다음 사진', pause: '자동 넘김 멈추기', play: '자동 넘김 재생', zoom: '사진 크게 보기',
      films: { 'hello-udo': '우도 달콤아재', winter: '겨울 한정 땅콩크림 라떼', 'two-flavours': '우도땅콩과 한라봉', 'little-udo': '나무로 만든 작은 우도', 'by-the-sea': '하고수동 해변 앞 매장' },
      peanut: ['우도땅콩 아이스크림', '매일 볶은 우도땅콩을 갈아 넣고, 통땅콩과 바삭한 뻥과자를 올려요.'],
      hallabong: ['한라봉 아이스크림', '직접 짠 한라봉 과즙에 말랑한 수제 젤리와 바삭한 감귤칩을 올려요.'],
      latte: ['우도 땅콩크림 라떼', '겨울 한정 메뉴예요. 수제 땅콩빵 두 개를 고소한 땅콩크림에 찍어 드세요.'],
      puff: ['우도땅콩 뻥과자', '아이스크림에 곁들인 뻥과자를 따로 맛볼 수 있어요.'],
      souvenirs: ['우도 우드 마그넷', '배표부터 섬 모양 쿠키까지, 우도에서 만난 풍경을 나무에 담았어요.'],
      'pink-fami': ['전기차 마그넷', '유채꽃밭과 파스텔핑크 전기차를 손바닥만 한 마그넷에 담았어요.'],
      resin: ['수제 레진 마그넷', '우도 모양 안에 푸른 바다와 하얀 파도, 작은 돌고래를 담았어요.'],
      boxed: ['우드 마그넷 3종 세트', '마음에 드는 우드 마그넷 세 개를 고르면 한 상자에 담아 드려요.'],
      beachfront: ['하고수동 해수욕장 앞', '해변 쪽에서 하얀 외벽과 달콤아재 간판을 찾아보세요.'],
      window: ['바다가 보이는 창가', '테이블에 앉으면 유리창 너머로 하고수동의 모래사장과 바다가 보여요.'],
      terrace: ['테라스 포토존', '우도 모양으로 뚫린 틈에 바다를 맞춰 사진을 찍어 보세요.'],
      inside: ['매장 안쪽과 기념품', '창가 맞은편 진열대에서 우도 마그넷을 골라 보세요.']
    },
    en: {
      volume: ['Unmute', 'Mute'], expand: 'Enlarge video', browse: 'View menu', album: 'Explore Dalkom Ajae', benefit: '20% coupon',
      menu: 'Menu', gift: 'Magnets', place: 'Shop & sea',
      prev: 'Previous photo', next: 'Next photo', pause: 'Pause slideshow', play: 'Play slideshow', zoom: 'View full photo',
      films: { 'hello-udo': 'Dalkom Ajae, Udo', winter: 'Winter peanut cream latte', 'two-flavours': 'Udo peanuts & Hallabong', 'little-udo': 'Udo in miniature', 'by-the-sea': 'At Hagosudong Beach' },
      peanut: ['Udo peanut ice cream', 'House-roasted ground Udo peanuts in the ice cream, with whole peanuts and a crispy rice puff on top.'],
      hallabong: ['Hallabong ice cream', 'Freshly squeezed Hallabong citrus with soft homemade jelly and a crisp mandarin slice.'],
      latte: ['Udo peanut cream latte', 'A winter special. Dip the two little peanut cakes into the peanut cream.'],
      puff: ['Udo peanut puffs', 'The crispy puffs that top the ice cream are also sold separately.'],
      souvenirs: ['Wooden Udo magnets', 'A ferry ticket, an island-shaped cookie and other little reminders of Udo, made of wood.'],
      'pink-fami': ['Electric car magnet', 'A pastel pink car among the canola flowers, small enough to fit in your hand.'],
      resin: ['Handmade resin magnet', 'Blue water, white waves and a little dolphin in the shape of Udo.'],
      boxed: ['Box of three magnets', 'Choose three wooden magnets to take home in one box.'],
      beachfront: ['Facing Hagosudong Beach', 'Look for the white storefront and Dalkom Ajae sign across from the beach.'],
      window: ['A seat by the sea', 'Look out over the sand and water of Hagosudong from a window table.'],
      terrace: ['The terrace photo spot', 'Frame the sea through the island-shaped cutout for a photo.'],
      inside: ['Inside the shop', 'Browse the Udo magnets on the shelves opposite the windows.']
    },
    ms: {
      volume: ['Buka bunyi', 'Senyapkan'], expand: 'Besarkan video', browse: 'Lihat menu', album: 'Terokai Dalkom Ajae', benefit: 'Kupon 20%',
      menu: 'Menu', gift: 'Magnet', place: 'Kedai & laut',
      prev: 'Foto sebelumnya', next: 'Foto seterusnya', pause: 'Jeda tayangan', play: 'Mainkan tayangan', zoom: 'Lihat foto penuh',
      films: { 'hello-udo': 'Dalkom Ajae di Udo', winter: 'Latte krim kacang musim sejuk', 'two-flavours': 'Kacang Udo dan Hallabong', 'little-udo': 'Miniatur Udo', 'by-the-sea': 'Di Pantai Hagosudong' },
      peanut: ['Aiskrim kacang tanah Udo', 'Kacang tanah Udo dipanggang dan dikisar sendiri. Aiskrim dihias dengan kacang dan keropok rangup.'],
      hallabong: ['Aiskrim Hallabong', 'Jus Hallabong diperah segar dan dipadankan dengan jeli buatan sendiri serta hirisan limau rangup.'],
      latte: ['Latte krim kacang tanah Udo', 'Khas musim sejuk. Celupkan dua biji kek kacang ke dalam krim kacang tanah.'],
      puff: ['Keropok kacang tanah Udo', 'Keropok rangup di atas aiskrim juga dijual berasingan.'],
      souvenirs: ['Magnet kayu Udo', 'Tiket feri dan biskut berbentuk pulau diabadikan sebagai magnet kayu.'],
      'pink-fami': ['Magnet kereta elektrik', 'Kereta merah jambu pastel di ladang bunga kanola, kecil sebesar tapak tangan.'],
      resin: ['Magnet resin buatan tangan', 'Laut biru, ombak putih dan ikan lumba-lumba kecil dalam bentuk pulau Udo.'],
      boxed: ['Set tiga magnet kayu', 'Pilih tiga magnet kayu kegemaran anda untuk dibungkus dalam satu kotak.'],
      beachfront: ['Di hadapan Pantai Hagosudong', 'Cari bangunan putih dengan papan tanda Dalkom Ajae di seberang pantai.'],
      window: ['Meja di tepi tingkap', 'Nikmati pemandangan pasir dan laut Hagosudong dari tepi tingkap.'],
      terrace: ['Sudut foto di teres', 'Bingkaikan laut melalui bukaan berbentuk pulau Udo.'],
      inside: ['Di dalam kedai', 'Pilih magnet Udo di rak bertentangan dengan tingkap.']
    },
    'zh-HK': {
      volume: ['開啟聲音', '靜音'], expand: '放大影片', browse: '看餐牌', album: '逛逛 Dalkom Ajae', benefit: '八折優惠券',
      menu: '餐牌', gift: '磁石貼', place: '店舖與海景',
      prev: '上一張相片', next: '下一張相片', pause: '暫停輪播', play: '播放輪播', zoom: '放大相片',
      films: { 'hello-udo': '牛島 Dalkom Ajae', winter: '冬季限定花生忌廉鮮奶咖啡', 'two-flavours': '牛島花生與漢拏峰柑橘', 'little-udo': '木製迷你牛島', 'by-the-sea': '下高水洞海灘前的店舖' },
      peanut: ['牛島花生雪糕', '把自家烘焙的牛島花生磨碎，拌入雪糕，再加上原粒花生和香脆米餅。'],
      hallabong: ['漢拏峰柑橘雪糕', '即榨漢拏峰柑橘汁，配上軟滑的自製啫喱和香脆橘片。'],
      latte: ['牛島花生忌廉鮮奶咖啡', '冬季限定。先將兩個手製花生小蛋糕蘸上香濃的花生忌廉。'],
      puff: ['牛島花生米餅', '雪糕上的香脆米餅也可以單獨購買。'],
      souvenirs: ['牛島木製磁石貼', '船票、島形曲奇，將牛島的回憶做成木製磁石貼。'],
      'pink-fami': ['電動車磁石貼', '油菜花田中的粉紅色電動車，化成掌心大小的紀念品。'],
      resin: ['手製樹脂磁石貼', '牛島的輪廓裏有藍海、白浪和一隻小海豚。'],
      boxed: ['木製磁石貼三件裝', '挑選三款心水木製磁石貼，包裝成一盒。'],
      beachfront: ['下高水洞海灘前', '在海灘對面找找白色外牆和 Dalkom Ajae 招牌。'],
      window: ['窗邊海景座位', '坐在窗邊，就能欣賞下高水洞的沙灘與大海。'],
      terrace: ['露台打卡位', '透過牛島形狀的鏤空相框，拍下海景。'],
      inside: ['店內與紀念品', '窗戶對面的陳列架上有各款牛島磁石貼。']
    },
    'zh-TW': {
      volume: ['開啟聲音', '靜音'], expand: '放大影片', browse: '看菜單', album: '逛逛 Dalkom Ajae', benefit: '八折優惠券',
      menu: '菜單', gift: '磁鐵', place: '店家與海景',
      prev: '上一張照片', next: '下一張照片', pause: '暫停輪播', play: '播放輪播', zoom: '放大照片',
      films: { 'hello-udo': '牛島 Dalkom Ajae', winter: '冬季限定花生奶霜拿鐵', 'two-flavours': '牛島花生與漢拏峰柑橘', 'little-udo': '木製迷你牛島', 'by-the-sea': '下高水洞海灘前的店家' },
      peanut: ['牛島花生冰淇淋', '將自家烘焙的牛島花生磨碎拌入冰淇淋，搭配整顆花生和香脆米餅。'],
      hallabong: ['漢拏峰柑橘冰淇淋', '現榨漢拏峰柑橘汁，搭配手作果凍和香脆橘子片。'],
      latte: ['牛島花生奶霜拿鐵', '冬季限定。把兩個手作花生小蛋糕沾上濃郁的花生奶霜品嚐。'],
      puff: ['牛島花生米餅', '冰淇淋上的香脆米餅也能單獨購買。'],
      souvenirs: ['牛島木製磁鐵', '船票、島形餅乾，把牛島的回憶做成木製磁鐵。'],
      'pink-fami': ['電動車磁鐵', '油菜花田中的粉紅色電動車，成了手掌大小的紀念品。'],
      resin: ['手作樹脂磁鐵', '牛島的輪廓裡有藍色大海、白色浪花和一隻小海豚。'],
      boxed: ['木製磁鐵三入組', '挑選三款喜歡的木製磁鐵，包裝成一盒。'],
      beachfront: ['下高水洞海灘前', '在海灘對面找找白色外牆和 Dalkom Ajae 招牌。'],
      window: ['窗邊的海景座位', '坐在窗邊，就能看到下高水洞的沙灘和大海。'],
      terrace: ['露台拍照區', '透過牛島形狀的鏤空相框，把海景拍下來。'],
      inside: ['店內與紀念品', '在窗戶對面的展示架挑選牛島磁鐵。']
    },
    ja: {
      volume: ['音声をオン', 'ミュート'], expand: '動画を拡大', browse: 'メニューへ', album: 'Dalkom Ajaeを巡る', benefit: '20%割引券',
      menu: 'メニュー', gift: 'マグネット', place: 'お店と海',
      prev: '前の写真', next: '次の写真', pause: '自動再生を停止', play: '自動再生を開始', zoom: '写真を拡大',
      films: { 'hello-udo': '牛島のDalkom Ajae', winter: '冬限定のピーナッツクリームラテ', 'two-flavours': '牛島ピーナッツとハルラボン', 'little-udo': '木で作った小さな牛島', 'by-the-sea': 'ハゴスドンビーチ前のお店' },
      peanut: ['牛島ピーナッツアイス', '自家焙煎した牛島ピーナッツを挽いて混ぜ込み、粒のままのピーナッツとサクサクのポン菓子をトッピング。'],
      hallabong: ['ハルラボンアイス', '搾りたてのハルラボン果汁に、手作りゼリーとパリッとしたみかんチップを添えました。'],
      latte: ['牛島ピーナッツクリームラテ', '冬限定。手作りのピーナッツパンを2つ、濃厚なクリームにつけてどうぞ。'],
      puff: ['牛島ピーナッツのポン菓子', 'アイスに添えたサクサクのポン菓子は単品でも購入できます。'],
      souvenirs: ['牛島の木製マグネット', 'フェリーのチケットや島の形のクッキーが、木製のマグネットになりました。'],
      'pink-fami': ['電気自動車のマグネット', '菜の花畑を走るパステルピンクの電気自動車が手のひらサイズのお土産に。'],
      resin: ['手作りレジンマグネット', '牛島の形の中に、青い海、白い波、小さなイルカを閉じ込めました。'],
      boxed: ['木製マグネット3点セット', 'お好きな木製マグネットを3つ選んで、ひと箱にお入れします。'],
      beachfront: ['ハゴスドンビーチの目の前', 'ビーチの向かいにある白い外壁とDalkom Ajaeの看板が目印です。'],
      window: ['海を望む窓辺の席', '窓際の席からハゴスドンの砂浜と海を眺められます。'],
      terrace: ['テラスのフォトスポット', '牛島の形にくり抜かれたフレームに海を合わせて写真を撮ってみてください。'],
      inside: ['店内とお土産', '窓の向かいの棚で牛島のマグネットを探してみてください。']
    }
  };

  function init() {
    const album = document.querySelector('.dal-album');
    const controls = [...album.querySelectorAll('[data-group]')];
    const strip = album.querySelector('.dal-strip');
    const stage = album.querySelector('.dal-stage');
    const expand = stage.querySelector('.dal-expand');
    const main = expand.querySelector('img');
    const auto = stage.querySelector('.dal-auto');
    const clip = album.querySelector('[data-dal-film]');
    const player = document.getElementById('training-player');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const local = () => copy[window.cocoLanguage?.()] || copy.ko;
    const films = new Map();
    const photo = key => 'dalkom/' + key + '.webp';
    const caption = album.querySelector('figcaption');
    let active = 'menu', index = 0, visible = false, paused = reduced.matches, timer;
    // Groups use the same four thumbnail buttons so focus stays put when browsing.
    const thumbs = groups.menu.items.map((_, n) => {
      const button = document.createElement('button');
      const img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      button.type = 'button';
      button.append(img);
      button.addEventListener('click', () => select(n));
      strip.append(button);
      return button;
    });

    function highlight() {
      const set = groups[active].items;
      const key = set[index];
      const [title, detail] = local()[key];
      const path = photo(key);
      if (main.getAttribute('src') !== path) {
        main.src = path;
        if (visible && !reduced.matches) main.animate?.([{opacity: .62}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
      }
      main.alt = title;
      expand.setAttribute('aria-label', local().zoom + ' · ' + title);
      caption.setAttribute('aria-live', paused ? 'polite' : 'off');
      caption.querySelector('h3').textContent = title;
      caption.querySelector('p').textContent = detail;
      auto.querySelector('span').textContent = (index + 1) + ' / ' + set.length;
      thumbs.forEach((b, n) => b.setAttribute('aria-pressed', String(n === index)));
    }
    function schedule() {
      clearTimeout(timer);
      auto.setAttribute('aria-label', paused ? local().play : local().pause);
      auto.classList.toggle('is-paused', paused);
      auto.title = auto.getAttribute('aria-label');
      if (paused || !visible || document.hidden || player.open || document.querySelector('.dalkom-fullscreen')) return;
      timer = setTimeout(() => {
        index = (index + 1) % groups[active].items.length;
        highlight();
        schedule();
      }, 5800);
    }
    function choose() {
      const { items, film } = groups[active];
      album.dataset.collection = active;
      controls.forEach(button => {
        const key = button.dataset.group;
        button.setAttribute('aria-pressed', String(key === active));
        if (button.textContent !== local()[key]) button.textContent = local()[key];
      });
      thumbs.forEach((b, n) => {
        const src = photo(items[n]);
        if (b.firstChild.getAttribute('src') !== src) b.firstChild.src = src;
        b.setAttribute('aria-label', local()[items[n]][0]);
      });
      if (clip.dataset.guide !== film) {
        clip.parentElement.querySelector('.island-poster').src = photo(items[0]);
        clip.href = 'dalkom/' + film + '.mp4';
      }
      clip.dataset.guide = film;
      translateFilm(clip);
      highlight();
      schedule();
    }
    function translateFilm(link) {
      const id = link.dataset.guide;
      const title = local().films[id];
      const time = link.querySelector('time').textContent;
      link.dataset.filmTitle = title;
      link.setAttribute('aria-label', local().expand + ' · ' + title + ' · ' + time);
      if (!films.has(link)) {
        films.set(link, window.CocoFilms.mount(link.parentElement, {
          title: () => local().films[link.dataset.guide], volume: () => local().volume
        }));
      } else {
        films.get(link).changeSource();
      }
    }
    function translate() {
      document.querySelectorAll('[data-dal-text]').forEach(el => {
        if (!el.closest('[data-dal-film]')) el.textContent = local()[el.dataset.dalText];
      });
      stage.querySelector('.dal-prev').setAttribute('aria-label', local().prev);
      stage.querySelector('.dal-next').setAttribute('aria-label', local().next);
      document.querySelectorAll('[data-dal-film]').forEach(link => { if (link !== clip) translateFilm(link); });
      choose();
    }
    function select(next) {
      const total = groups[active].items.length;
      index = (next + total) % total;
      paused = true;
      highlight();
      schedule();
    }
    function jump(el) {
      el.scrollIntoView({block: 'start', behavior: 'instant'});
      el.focus({preventScroll: true});
    }
    controls.forEach(button => button.addEventListener('click', () => {
      active = button.dataset.group;
      index = 0;
      choose();
    }));
    document.querySelector('.dal-browse').addEventListener('click', () => {
      active = 'menu';
      index = 0;
      choose();
      jump(album.querySelector('h2'));
    });
    album.querySelector('.dal-back').addEventListener('click', () => {
      const offer = document.getElementById('dalkom-coupon');
      offer.scrollIntoView({block: 'start', behavior: 'instant'});
      offer.querySelector('.island-chapters button').focus({preventScroll: true});
    });
    stage.querySelector('.dal-prev').addEventListener('click', () => select(index - 1));
    stage.querySelector('.dal-next').addEventListener('click', () => select(index + 1));
    auto.addEventListener('click', () => { paused = !paused; schedule(); });
    stage.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      select(index + (e.key === 'ArrowRight' ? 1 : -1));
    });
    let start, swiped = false;
    expand.addEventListener('touchstart', e => {
      swiped = false;
      start = e.touches.length === 1 ? e.touches[0] : null;
      clearTimeout(timer);
    }, {passive: true});
    expand.addEventListener('touchcancel', () => { start = null; schedule(); }, {passive: true});
    expand.addEventListener('touchend', e => {
      if (start) {
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
          swiped = true;
          select(index + (dx < 0 ? 1 : -1));
          setTimeout(() => { swiped = false; }, 400);
        }
      }
      start = null;
      schedule();
    }, {passive: true});
    expand.addEventListener('click', () => {
      if (swiped) return;
      const items = groups[active].items;
      window.cocoShowPhotos(items.map(photo), index, local().album, null, {
        names: items.map(key => local()[key][0]),
        onClose: last => {
          if (last !== index) select(last);
        }
      });
    });

    // A user pause survives a language change, a film and a trip to another tab.
    document.addEventListener('coco:language', translate);
    document.addEventListener('visibilitychange', schedule);
    document.addEventListener('coco:photos', schedule);
    new MutationObserver(schedule).observe(player, {attributes: true, attributeFilter: ['open']});
    reduced.addEventListener('change', () => {
      if (reduced.matches) { paused = true; schedule(); }
    });
    window.cocoObserveMotion(stage, shown => { visible = shown; schedule(); });
    translate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
