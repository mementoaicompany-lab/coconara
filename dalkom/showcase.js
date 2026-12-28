/* The film playlists and the photo catalogue can be explored independently. */
(() => {
  'use strict';
  const groups = {
    menu: ['peanut', 'hallabong', 'latte', 'puff'],
    gift: ['souvenirs', 'pink-fami', 'resin', 'boxed'],
    place: ['beachfront', 'window', 'terrace', 'inside']
  };
  const copy = {
    ko: {
      volume: ['소리 켜기', '소리 끄기'], expand: '영상 크게 보기', browse: '메뉴 보기', album: '달콤아재 둘러보기', benefit: '20% 쿠폰',
      menu: '메뉴', gift: '마그넷', place: '매장과 바다',
      zoom: '사진 크게 보기',
      videos: '달콤아재 영상',
      tracks: { 'hello-udo': '달콤아재 소개', 'two-flavours': '아이스크림', 'little-udo': '우도 마그넷', 'by-the-sea': '해변 앞 매장', 'cream-latte': '라떼 만들기', winter: '땅콩빵 한입' },
      films: { 'cream-latte': '라떼 만들기', 'hello-udo': '우도 달콤아재', winter: '겨울 한정 땅콩크림 라떼', 'two-flavours': '우도땅콩과 한라봉', 'little-udo': '나무로 만든 작은 우도', 'by-the-sea': '하고수동 해변 앞 매장' },
      peanut: ['우도땅콩 아이스크림', '매일 볶아 간 우도땅콩에 통땅콩과 바삭한 뻥과자를 더했어요.'],
      hallabong: ['한라봉 아이스크림', '갓 짠 한라봉 과즙에 수제 젤리와 감귤칩을 올려요.'],
      latte: ['우도 땅콩크림 라떼', '겨울에만 만나는 라떼예요. 땅콩빵을 크림에 찍어 드세요.'],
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
      zoom: 'View full photo',
      videos: 'Dalkom Ajae videos',
      tracks: { 'hello-udo': 'Meet the shop', 'two-flavours': 'Ice cream', 'little-udo': 'Udo magnets', 'by-the-sea': 'Beachfront', 'cream-latte': 'Making the latte', winter: 'Peanut bread' },
      films: { 'cream-latte': 'Making the latte', 'hello-udo': 'Dalkom Ajae, Udo', winter: 'Winter peanut cream latte', 'two-flavours': 'Udo peanuts & Hallabong', 'little-udo': 'Udo in miniature', 'by-the-sea': 'At Hagosudong Beach' },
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
      zoom: 'Lihat foto penuh',
      videos: 'Video Dalkom Ajae',
      tracks: { 'hello-udo': 'Kenali kami', 'two-flavours': 'Aiskrim', 'little-udo': 'Magnet Udo', 'by-the-sea': 'Tepi pantai', 'cream-latte': 'Membuat latte', winter: 'Roti kacang' },
      films: { 'cream-latte': 'Membuat latte', 'hello-udo': 'Dalkom Ajae di Udo', winter: 'Latte krim kacang musim sejuk', 'two-flavours': 'Kacang Udo dan Hallabong', 'little-udo': 'Miniatur Udo', 'by-the-sea': 'Di Pantai Hagosudong' },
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
      zoom: '放大相片',
      videos: 'Dalkom Ajae 影片',
      tracks: { 'hello-udo': '店舖介紹', 'two-flavours': '雪糕', 'little-udo': '牛島磁石貼', 'by-the-sea': '海邊小店', 'cream-latte': '製作鮮奶咖啡', winter: '花生麵包' },
      films: { 'cream-latte': '製作鮮奶咖啡', 'hello-udo': '牛島 Dalkom Ajae', winter: '冬季限定花生忌廉鮮奶咖啡', 'two-flavours': '牛島花生與漢拏峰柑橘', 'little-udo': '木製迷你牛島', 'by-the-sea': '下高水洞海灘前的店舖' },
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
      zoom: '放大照片',
      videos: 'Dalkom Ajae 影片',
      tracks: { 'hello-udo': '店家介紹', 'two-flavours': '冰淇淋', 'little-udo': '牛島磁鐵', 'by-the-sea': '海邊小店', 'cream-latte': '製作拿鐵', winter: '花生麵包' },
      films: { 'cream-latte': '製作拿鐵', 'hello-udo': '牛島 Dalkom Ajae', winter: '冬季限定花生奶霜拿鐵', 'two-flavours': '牛島花生與漢拏峰柑橘', 'little-udo': '木製迷你牛島', 'by-the-sea': '下高水洞海灘前的店家' },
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
      zoom: '写真を拡大',
      videos: 'Dalkom Ajae 動画',
      tracks: { 'hello-udo': 'お店の紹介', 'two-flavours': 'アイス', 'little-udo': '牛島マグネット', 'by-the-sea': '海辺のお店', 'cream-latte': 'ラテ作り', winter: 'ピーナッツパン' },
      films: { 'cream-latte': 'ラテ作り', 'hello-udo': '牛島のDalkom Ajae', winter: '冬限定のピーナッツクリームラテ', 'two-flavours': '牛島ピーナッツとハルラボン', 'little-udo': '木で作った小さな牛島', 'by-the-sea': 'ハゴスドンビーチ前のお店' },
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

  const playlists = {
    shop: [
      { id: 'hello-udo', seconds: 30, poster: 'peanut', thumb: 'sign' },
      { id: 'two-flavours', seconds: 15, poster: 'topping', thumb: 'hagosudong' },
      { id: 'little-udo', seconds: 15, poster: 'souvenirs', thumb: 'pink-fami' },
      { id: 'by-the-sea', seconds: 15, poster: 'beachfront', thumb: 'terrace' }
    ],
    latte: [
      { id: 'cream-latte', seconds: 12, poster: 'cup', silent: true, wide: true },
      { id: 'winter', seconds: 15, poster: 'dip' }
    ]
  };
  const local = () => copy[window.cocoLanguage?.()] || copy.ko;
  const photo = key => 'dalkom/' + key + '.webp';

  function mountPlaylist(root) {
    const tracks = playlists[root.dataset.playlist];
    const list = root.querySelector('.dal-tracks');
    const stage = root.querySelector('.dal-reel');
    const link = stage.querySelector('[data-dal-film]');
    const cover = stage.querySelector('.island-poster');
    const time = link.querySelector('time');
    let index = 0;
    const buttons = tracks.map(({ thumb, seconds }, n) => {
      const button = document.createElement('button');
      button.type = 'button';
      if (thumb) {
        const img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.src = photo(thumb);
        button.append(img);
      }
      const name = document.createElement('strong');
      const duration = document.createElement('time');
      duration.dateTime = 'PT' + seconds + 'S';
      duration.textContent = '0:' + seconds;
      button.append(name, duration);
      button.addEventListener('click', () => select(n, true));
      list.append(button);
      return button;
    });

    function label() {
      const text = local();
      if (!list.hasAttribute('aria-labelledby')) list.setAttribute('aria-label', text.videos);
      buttons.forEach((button, n) => {
        button.querySelector('strong').textContent = text.tracks[tracks[n].id];
        button.setAttribute('aria-pressed', String(index === n));
      });
      link.dataset.filmTitle = text.films[tracks[index].id];
      link.setAttribute('aria-label', text.expand + ' · ' + link.dataset.filmTitle + ' · ' + time.textContent);
    }
    function select(n, manual) {
      index = n;
      const track = tracks[n];
      root.style.setProperty('--progress', 0);
      cover.src = photo(track.poster);
      link.href = 'dalkom/' + track.id + '.mp4';
      link.dataset.guide = track.id;
      link.toggleAttribute('data-portrait', !track.wide);
      link.toggleAttribute('data-silent', Boolean(track.silent));
      time.dateTime = 'PT' + track.seconds + 'S';
      time.textContent = '0:' + track.seconds;
      label();
      player.changeSource(manual);
    }
    label();
    const player = window.CocoFilms.mount(stage, {
      title: () => local().films[tracks[index].id],
      volume: () => local().volume,
      onEnded: () => select((index + 1) % tracks.length, false),
      onProgress: ratio => root.style.setProperty('--progress', ratio)
    });
    document.addEventListener('coco:language', label);
  }

  function init() {
    document.querySelectorAll('[data-playlist]').forEach(mountPlaylist);
    const album = document.querySelector('.dal-album');
    const controls = album.querySelectorAll('[data-group]');
    const grid = album.querySelector('.dal-grid');
    let active = 'menu';
    function showGroup(group) {
      active = group;
      album.dataset.collection = group;
      const text = local();
      const items = groups[group];
      controls.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.group === group));
        button.textContent = text[button.dataset.group];
      });
      grid.replaceChildren(...items.map((key, n) => {
        const [name, detail] = text[key];
        const card = document.createElement('figure');
        card.innerHTML = '<button class="dal-expand" type="button" aria-haspopup="dialog">' +
          '<img loading="lazy" decoding="async" alt="">' +
          '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M4 15v5h5M20 15v5h-5"/></svg>' +
          '</button><figcaption><h3></h3><p></p></figcaption>';
        card.querySelector('img').src = photo(key);
        card.querySelector('h3').textContent = name;
        card.querySelector('p').textContent = detail;
        const button = card.querySelector('button');
        button.setAttribute('aria-label', text.zoom + ' · ' + name);
        button.addEventListener('click', () => {
          window.cocoShowPhotos(items.map(photo), n, text[group], null, {
            names: items.map(id => text[id][0])
          });
        });
        return card;
      }));
    }
    controls.forEach(button => button.addEventListener('click', () => {
      if (active !== button.dataset.group) showGroup(button.dataset.group);
    }));
    document.querySelector('.dal-browse').addEventListener('click', () => {
      if (active !== 'menu') showGroup('menu');
      const title = album.querySelector('h2');
      title.scrollIntoView({block: 'start', behavior: 'instant'});
      title.focus({preventScroll: true});
    });
    album.querySelector('.dal-back').addEventListener('click', () => {
      const offer = document.getElementById('dalkom-coupon');
      offer.scrollIntoView({block: 'start', behavior: 'instant'});
      offer.querySelector('.island-chapters button').focus({preventScroll: true});
    });
    function translate() {
      document.querySelectorAll('[data-dal-text]').forEach(el => {
        el.textContent = local()[el.dataset.dalText];
      });
      showGroup(active);
    }
    document.addEventListener('coco:language', translate);
    translate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
