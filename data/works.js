/* ==========================================================================
   AVR AGENCY — 화보·판매 데이터
   --------------------------------------------------------------------------
   새 화보를 추가할 방법 (README.md 참고)
   1) 이미지를 images/ 폴더에 WebP로 넣습니다. (예: images/vol11-01-....webp)
   2) 아래 works 배열에 한 줄(객체 하나)을 추가합니다.
        - kind: 'photo'   → 화보 컬렉션 그리드에 바로 보이는 단일 컷
        - kind: 'series'  → 시리즈(앨범) 카드. plates에 컷 id들을 나열
        - kind: 'plate'   → 시리즈 안의 개별 컷 (그리드에는 안 보이고 뷰어에서만 보임)
        - kind: 'special' → 18+ 스페셜 (group: 5, '18+ 스페셜' 탭에서만 노출)
          · 유료 잠금 스페셜: locked: true · priceLabel · storeKey 필수. src에는 블러 티저(images/teaser/…)만 두고 원본 고해상도 컷은 저장소에 넣지 않습니다.
                     (원본은 Gumroad·Ko-fi 결제 후 다운로드 · 로컬 백업 downloads/avr-agency-special-originals/)
   3) 구매 버튼을 붙이려면 stores 안에 시리즈 키를 만들고 works의 series에 그 키를 적습니다.
   --------------------------------------------------------------------------
   group 번호: 0 전체 · 1 일상 · 2 판타지 · 3 포트레이트 · 4 브로마이드 · 5 18+ 스페셜
   ========================================================================== */
window.AVR_DATA = {
  "ageKey": "avr.agency.age.verified",
  "favoritesKey": "avr.agency.vol01.favorites",
  "groups": ["전체", "일상", "판타지", "포트레이트", "브로마이드", "18+ 스페셜"],
  "ageGroup": 5,
  "covers": ["3", "6", "8", "5"],

  /* ── 판매 정보 (실제 공개 확인된 URL만 등록) ─────────────────────────── */
  "stores": {
    "vol01": {
      "code": "EDITION 01",
      "title": "AI Character Lookbook — Vol. 01–03",
      "note": "$7.99 · A5 37쪽 PDF",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/edition-01", "price": "$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/e79b63fa41", "price": "$7.99" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/131520", "price": "₩11,000" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9396986", "price": "¥1,300" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/edition-01-preview", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9398232", "price": "¥0" }
      ],
      "blog": { "label": "AI Art Collection 블로그", "url": "https://coopaking.blogspot.com" }
    },
    "vol04": {
      "code": "VOL. 04",
      "title": "Shards of Light & Petals",
      "note": "단품 $1.50 · 풀세트 $7.99 · BOOTH ¥200–¥1,300 · 크티 ₩11,000",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-04-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/6c2fd4c6d6", "price": "$1.50–$7.99" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/131494", "price": "₩11,000" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9442888", "price": "¥200–¥1,300" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-04-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9446183", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/f537d4db0d", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/shards-of-light-petals-ai-character.html" }
    },
    "vol05": {
      "code": "VOL. 05",
      "title": "Winter Light & Quiet Days",
      "note": "단품 $1.50 · 풀세트 $7.99 (Gumroad · Ko-fi)",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-05-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/00824cd8e1", "price": "$1.50–$7.99" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-05-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9448397", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/331cde42a7", "price": "$0+" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/131450", "price": "₩0" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/winter-light-quiet-days-ai-character.html" }
    },
    "vol06": {
      "code": "VOL. 06",
      "title": "Crimson Rain & Quiet Glow",
      "note": "단품 $1.50 · 풀세트 $7.99 · BOOTH ¥200–¥1,300 · 크티 ₩11,000",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-06-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/907a8d6c04", "price": "$1.50–$7.99" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/131568", "price": "₩11,000" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9450176", "price": "¥200–¥1,300" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-06-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9450283", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/6f38075838", "price": "$0+" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/131589", "price": "₩0" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/crimson-rain-quiet-glow-ai-character.html" }
    },
    "vol07": {
      "code": "VOL. 07",
      "title": "Soft Pink & Midnight Sparks",
      "note": "단품 $1.50 · 풀세트 $7.99 (Gumroad · Ko-fi)",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-07-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/b8dab85609", "price": "$1.50–$7.99" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-07-free-sample", "price": "무료" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/b4135e362e", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/soft-pink-midnight-sparks-ai-character.html" }
    },
    "vol08": {
      "code": "VOL. 08",
      "title": "Quiet Pages & Amber Light",
      "note": "단품 $1.50 · 풀세트 $7.99 · BOOTH ¥200–¥1,300 · 크티 ₩11,000",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-08-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/1423af569b", "price": "$1.50–$7.99" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/133511", "price": "₩11,000" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9467735", "price": "¥200–¥1,300" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-08-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9467877", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/cf4f68b153", "price": "$0+" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/133516", "price": "₩0" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/quiet-pages-amber-light-ai-character.html" }
    },
    "vol09": {
      "code": "VOL. 09",
      "title": "Sunlit Rooms & Soft Ribbons",
      "note": "단품 $1.50 · 풀세트 $7.99 · 크티 ₩11,000",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-09-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/6ba8226cdc", "price": "$1.50–$7.99" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/134251", "price": "₩11,000" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-09-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9474050", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/406c5f8ec0", "price": "$0+" },
        { "id": "ctee", "label": "크티", "url": "https://ctee.kr/item/store/134290", "price": "₩0" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/sunlit-rooms-soft-ribbons-ai-character.html" }
    },
    "vol10": {
      "code": "VOL. 10",
      "title": "Golden Meadow & Glasses",
      "note": "단품 $1.50 · 풀세트 $7.99 · BOOTH ¥200–¥1,300",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-10-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/662c58cbf8", "price": "$1.50–$7.99" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9482230", "price": "¥200–¥1,300" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-10-free-sample", "price": "무료" },
        { "id": "booth", "label": "BOOTH", "url": "https://kupa-ai-art.booth.pm/items/9482331", "price": "¥0" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/1f22c1397e", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/golden-meadow-glasses-ai-character.html" }
    },
    "vol11": {
      "code": "VOL. 11",
      "title": "Midnight Street & Soft Shadows",
      "note": "단품 $1.50 · 풀세트 $5.99 (Gumroad · Ko-fi)",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-11-bromide", "price": "$1.50–$5.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/fa43dfb714", "price": "$1.50–$5.99" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-11-free-sample", "price": "무료" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/8bcf909719", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/midnight-street-soft-shadows-ai.html" }
    },
    "vol12": {
      "code": "VOL. 12",
      "title": "Bunny Hood & Moonlit Costumes",
      "note": "단품 $1.50 · 풀세트 $7.99 (Gumroad · Ko-fi)",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-12-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/75bf5e7dad", "price": "$1.50–$7.99" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-12-free-sample", "price": "무료" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/fa190d2810", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/bunny-hood-moonlit-costumes-ai.html" }
    },
    "vol13": {
      "code": "VOL. 13",
      "title": "Olive Window & Summer Breeze",
      "note": "단품 $1.50 · 풀세트 $7.99 (Gumroad · Ko-fi)",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-13-bromide", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/60d8edf15d", "price": "$1.50–$7.99" }
      ],
      "free": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com/l/vol-13-free-sample", "price": "무료" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/s/97a93de800", "price": "$0+" }
      ],
      "blog": { "label": "블로그에서 보기", "url": "https://coopaking.blogspot.com/2026/12/olive-window-summer-breeze-ai-character.html" }
    },
    "vol14": {
      "code": "VOL. 14",
      "title": "Rainy Neon & Onsen Steam",
      "note": "Gumroad · Ko-fi 스토어 · 디지털 브로마이드 단품 $1.50 · 세트 $7.99부터",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/coopaking", "price": "$1.50–$7.99" }
      ]
    },
    "vol15": {
      "code": "VOL. 15",
      "title": "Sakura Cafe & Daily Glow",
      "note": "Gumroad · Ko-fi 스토어 · 디지털 브로마이드 단품 $1.50 · 세트 $7.99부터",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/coopaking", "price": "$1.50–$7.99" }
      ]
    },
    "special-01": {
      "code": "18+ SPECIAL",
      "title": "18+ 스페셜 단독 컷",
      "note": "Gumroad · Ko-fi 스토어 · 디지털 브로마이드 단품 $1.50 · 세트 $7.99부터",
      "main": [
        { "id": "gumroad", "label": "Gumroad", "url": "https://coopaking.gumroad.com", "price": "$1.50–$7.99" },
        { "id": "kofi", "label": "Ko-fi", "url": "https://ko-fi.com/coopaking", "price": "$1.50–$7.99" }
      ]
    }
  },

  /* ── 화보 목록 ──────────────────────────────────────────────────────── */
  "works": [
    /* ── Vol. 01 (AVR AGENCY 기본 12컷) ── */
    { "id": "8", "kind": "photo", "series": "vol01", "title": "Amber Walk", "group": 1, "alt": "단풍이 물든 골목과 하늘색 니트", "line": "빛이 길어진 오후, 골목 끝 카페로 향했다.", "tint": "#291e19", "focus": "50% 6%", "phone": "52% 6%", "src": "images/vol01-08-amber-walk.webp" },
    { "id": "6", "kind": "photo", "series": "vol01", "title": "Silver Tide", "group": 3, "alt": "푸른 바다와 은빛 머리의 초상", "line": "한낮의 파도가 은빛 머리칼에 반짝였다.", "tint": "#172938", "focus": "50% 24%", "phone": "50% 28%", "src": "images/vol01-06-silver-tide.webp" },
    { "id": "1", "kind": "photo", "series": "vol01", "title": "Pink Sunday", "group": 1, "alt": "분홍색 토끼 후드를 쓴 모습", "line": "일요일 아침엔 토끼 귀가 달린 후드를 꺼낸다.", "tint": "#2b2026", "focus": "50% 17%", "phone": "50% 18%", "src": "images/vol01-01-pink-sunday.webp" },
    { "id": "5", "kind": "photo", "series": "vol01", "title": "Emerald Star", "group": 2, "alt": "초록빛 머리와 별 장식의 초상", "line": "별 모양 귀걸이에 작은 빛이 맺혔다.", "tint": "#122827", "focus": "50% 23%", "phone": "50% 24%", "src": "images/vol01-05-emerald-star.webp" },
    { "id": "3", "kind": "photo", "series": "vol01", "title": "Moonlit Bloom", "group": 2, "alt": "등불과 벚꽃 아래 흰 드레스를 입은 모습", "line": "등불이 켜지자 밤벚꽃이 눈처럼 흩날렸다.", "tint": "#101522", "focus": "50% 8%", "phone": "62% 0%", "src": "images/vol01-03-moonlit-bloom.webp" },
    { "id": "9", "kind": "photo", "series": "vol01", "title": "Palm Shade", "group": 3, "alt": "화분과 라탄 바구니 옆의 여름 초상", "line": "창가에 앉아 잎사귀 사이로 햇살을 보았다.", "src": "images/vol01-09-palm-shade.webp" },
    { "id": "4", "kind": "photo", "series": "vol01", "title": "Sunny Side", "group": 1, "alt": "은색 단발과 앞치마가 있는 주방 풍경", "line": "아침 햇살이 프라이팬 위에 내려앉았다.", "src": "images/vol01-04-sunny-side.webp" },
    { "id": "12", "kind": "photo", "series": "vol01", "title": "Blue Hour", "group": 2, "alt": "파란 머리칼과 흰 셔츠, 오후의 햇빛", "line": "흰 셔츠 위에 창문 모양의 빛이 머물렀다.", "src": "images/vol01-12-blue-hour.webp" },
    { "id": "2", "kind": "photo", "series": "vol01", "title": "Green Veranda", "group": 1, "alt": "식물로 둘러싸인 테라스와 데님 멜빵바지", "line": "물을 준 화분에서 젖은 흙냄새가 났다.", "src": "images/vol01-02-green-veranda.webp" },
    { "id": "7", "kind": "photo", "series": "vol01", "title": "Cotton Candy", "group": 2, "alt": "분홍빛이 도는 흰 머리와 고양이 그림 셔츠", "line": "커튼을 걷자 방 안이 연분홍으로 물들었다.", "src": "images/vol01-07-cotton-candy.webp" },
    { "id": "11", "kind": "photo", "series": "vol01", "title": "Little Spark", "group": 3, "alt": "흰 배경에서 손끝에 별빛을 띄운 초상", "line": "손가락 하나만큼 작은 별을 찾았다.", "src": "images/vol01-11-little-spark.webp" },
    { "id": "15", "kind": "photo", "series": "vol01", "title": "Quiet Blue", "group": 3, "alt": "검은 안경과 푸른색 옷의 초상", "line": "책을 덮고 잠시 안경 너머를 바라봤다.", "src": "images/vol01-15-quiet-blue.webp" },

    /* ── Vol. 04 「Shards of Light & Petals」 — 앨범 카드 + 대표 3컷 ── */
    { "id": "vol04", "kind": "series", "series": "vol04", "group": 4, "badge": "VOL. 04", "title": "Shards of Light & Petals", "category": "Vol. 04 · 디지털 브로마이드 9컷", "alt": "깨진 유리 조각과 푸른 하늘 사이로 햇살이 번지는 검은 머리 소녀", "src": "images/vol04-01-glass-and-sunlight.webp", "plates": ["vol04-01", "vol04-02", "vol04-04"] },
    { "id": "vol04-01", "kind": "plate", "series": "vol04", "group": 4, "plate": "01", "title": "Glass & Sunlight", "alt": "깨진 유리 조각과 푸른 하늘 사이로 햇살이 번지는 검은 머리 소녀", "line": "Vol. 04 · Plate 01 / 09 — 깨진 유리 사이로 하늘의 빛이 쏟아졌다.", "src": "images/vol04-01-glass-and-sunlight.webp" },
    { "id": "vol04-02", "kind": "plate", "series": "vol04", "group": 4, "plate": "02", "title": "Afternoon Yukata", "alt": "꽃무늬 유카타를 입고 창가에 앉아 오후 햇살을 받는 소녀", "line": "Vol. 04 · Plate 02 / 09 — 꽃무늬 유카타 차림으로 오후의 창가에 앉았다.", "src": "images/vol04-02-afternoon-yukata.webp" },
    { "id": "vol04-04", "kind": "plate", "series": "vol04", "group": 4, "plate": "04", "title": "Rain & Blossoms", "alt": "보랏빛 머리의 소녀와 검은 드레스, 흩날리는 벚꽃", "line": "Vol. 04 · Plate 04 / 09 — 벚꽃이 흩날리는 밤, 검은 드레스가 빛났다.", "src": "images/vol04-04-rain-and-blossoms.webp" },

    /* ── Vol. 05 「Winter Light & Quiet Days」 — 대표 3컷 ── */
    { "id": "vol05", "kind": "series", "series": "vol05", "group": 4, "badge": "VOL. 05", "title": "Winter Light & Quiet Days", "category": "Vol. 05 · 디지털 브로마이드 9컷", "alt": "서가 사이 햇살 아래, 흰 블라우스와 체크 스커트 차림의 소녀", "src": "images/vol05-07-library-sunlight.webp", "plates": ["vol05-07", "vol05-08", "vol05-09"] },
    { "id": "vol05-07", "kind": "plate", "series": "vol05", "group": 4, "plate": "07", "title": "Library Sunlight", "alt": "서가 사이 햇살 아래, 흰 블라우스와 체크 스커트 차림으로 책장을 바라보는 소녀", "line": "Vol. 05 · Plate 07 / 09 — 서가 사이로 쏟아지는 빛을 따라 걸었다.", "src": "images/vol05-07-library-sunlight.webp" },
    { "id": "vol05-08", "kind": "plate", "series": "vol05", "group": 4, "plate": "08", "title": "Summer Train Window", "alt": "여름 기차 창가에 앉아 바깥 풍경을 바라보는 갈색 머리 소녀", "line": "Vol. 05 · Plate 08 / 09 — 기차 창밖으로 초록 들판이 흘러갔다.", "src": "images/vol05-08-summer-train-window.webp" },
    { "id": "vol05-09", "kind": "plate", "series": "vol05", "group": 4, "plate": "09", "title": "Snowy Night Close-Up", "alt": "눈 내리는 밤, 머플러를 두르고 카메라를 바라보는 클로즈업", "line": "Vol. 05 · Plate 09 / 09 — 눈 내리는 밤, 숨결만큼 가까웠다.", "src": "images/vol05-09-snowy-night-closeup.webp" },

    /* ── Vol. 06 「Crimson Rain & Quiet Glow」 — 대표 3컷 ── */
    { "id": "vol06", "kind": "series", "series": "vol06", "group": 4, "badge": "VOL. 06", "title": "Crimson Rain & Quiet Glow", "category": "Vol. 06 · 디지털 브로마이드 9컷", "alt": "벚꽃 핀 창가 카페에서 베이지 니트를 입고 턱을 괸 소녀", "src": "images/vol06-07-cherry-blossom-cafe.webp", "plates": ["vol06-07", "vol06-01", "vol06-03"] },
    { "id": "vol06-07", "kind": "plate", "series": "vol06", "group": 4, "plate": "07", "title": "Cherry Blossom Cafe", "alt": "벚꽃 핀 창가 카페에서 베이지 니트를 입고 턱을 괸 소녀", "line": "Vol. 06 · Plate 07 / 09 — 벚꽃 핀 카페에서 오후가 천천히 흘렀다.", "src": "images/vol06-07-cherry-blossom-cafe.webp" },
    { "id": "vol06-01", "kind": "plate", "series": "vol06", "group": 4, "plate": "01", "title": "Silver Hair & Blue Eyes", "alt": "은발과 푸른 눈, 가까이서 바라보는 클로즈업 초상", "line": "Vol. 06 · Plate 01 / 09 — 은빛 머리칼 사이로 푸른 눈이 반짝였다.", "src": "images/vol06-01-silver-hair-blue-eyes.webp" },
    { "id": "vol06-03", "kind": "plate", "series": "vol06", "group": 4, "plate": "03", "title": "Snowy Bridge, Profile", "alt": "눈 내리는 다리 위, 회색 코트와 머플러 차림의 옆모습", "line": "Vol. 06 · Plate 03 / 09 — 눈 덮인 다리 위에서 잠시 멈춰 섰다.", "src": "images/vol06-03-snowy-bridge-profile.webp" },

    /* ── Vol. 07 「Soft Pink & Midnight Sparks」 — 공개 컷 1장 ── */
    { "id": "vol07", "kind": "series", "series": "vol07", "group": 4, "badge": "VOL. 07", "title": "Soft Pink & Midnight Sparks", "category": "Vol. 07 · 디지털 브로마이드 9컷", "alt": "분홍 니트를 입고 화이트 헤드폰을 낀 채 책상에 기댄 소녀", "src": "images/vol07-08-pink-knit-headphones.webp", "plates": ["vol07-08"] },
    { "id": "vol07-08", "kind": "plate", "series": "vol07", "group": 4, "plate": "08", "title": "Pink Knit Headphones", "alt": "분홍 니트를 입고 화이트 헤드폰을 낀 채 책상에 기댄 소녀", "line": "Vol. 07 · Plate 08 / 09 — 분홍 니트와 음악 소리에 하루가 포근했다.", "src": "images/vol07-08-pink-knit-headphones.webp" },

    /* ── Vol. 08 「Quiet Pages & Amber Light」 — 공개 컷 4장 ── */
    { "id": "vol08", "kind": "series", "series": "vol08", "group": 4, "badge": "VOL. 08", "title": "Quiet Pages & Amber Light", "category": "Vol. 08 · 디지털 브로마이드 9컷", "alt": "안경을 쓰고 책을 한 아름 안은 채 서점 통로에 선 소녀", "src": "images/vol08-09-bookstore-glasses-books.webp", "plates": ["vol08-09", "vol08-03", "vol08-05", "vol08-06"] },
    { "id": "vol08-09", "kind": "plate", "series": "vol08", "group": 4, "plate": "09", "title": "Bookstore, Glasses & Books", "alt": "안경을 쓰고 책을 한 아름 안은 채 서점 통로에 선 소녀", "line": "Vol. 08 · Plate 09 / 09 — 서점 불빛 아래 오래된 페이지를 넘겼다.", "src": "images/vol08-09-bookstore-glasses-books.webp" },
    { "id": "vol08-03", "kind": "plate", "series": "vol08", "group": 4, "plate": "03", "title": "Greenhouse Ribbon", "alt": "온실 꽃밭 앞, 흰 블라우스와 초록 리본, 체크 스커트 차림의 소녀", "line": "Vol. 08 · Plate 03 / 09 — 온실의 초록 리본이 바람에 흔들렸다.", "src": "images/vol08-03-greenhouse-ribbon.webp" },
    { "id": "vol08-05", "kind": "plate", "series": "vol08", "group": 4, "plate": "05", "title": "Bob, Glasses, Lace Blouse", "alt": "짧은 단발과 안경, 레이스 블라우스에 네이비 원피스를 입은 소녀", "line": "Vol. 08 · Plate 05 / 09 — 레이스 소매 사이로 햇살이 머물렀다.", "src": "images/vol08-05-bob-glasses-lace-blouse.webp" },
    { "id": "vol08-06", "kind": "plate", "series": "vol08", "group": 4, "plate": "06", "title": "Blonde Snow Cardigan", "alt": "눈 내리는 창가, 베이지 카디건과 머플러를 두른 금발 소녀", "line": "Vol. 08 · Plate 06 / 09 — 눈 내리는 창가에서 카디건 소매를 여몄다.", "src": "images/vol08-06-blonde-snow-cardigan.webp" },

    /* ── Vol. 09 「Sunlit Rooms & Soft Ribbons」 — 공개 컷 4장 ── */
    { "id": "vol09", "kind": "series", "series": "vol09", "group": 4, "badge": "VOL. 09", "title": "Sunlit Rooms & Soft Ribbons", "category": "Vol. 09 · 디지털 브로마이드 9컷", "alt": "메이드 복과 초록 리본, 동그란 안경을 쓴 소녀", "src": "images/vol09-09-glasses-classic-maid.webp", "plates": ["vol09-09", "vol09-01", "vol09-04", "vol09-08"] },
    { "id": "vol09-09", "kind": "plate", "series": "vol09", "group": 4, "plate": "09", "title": "Glasses, Classic Maid", "alt": "메이드 복과 초록 리본, 동그란 안경을 쓴 소녀", "line": "Vol. 09 · Plate 09 / 09 — 창가의 클래식 메이드, 차분한 미소.", "src": "images/vol09-09-glasses-classic-maid.webp" },
    { "id": "vol09-01", "kind": "plate", "series": "vol09", "group": 4, "plate": "01", "title": "Boho Overalls, White", "alt": "흰 티셔츠와 데님 멜빵바지 차림으로 화분 옆에 앉은 소녀", "line": "Vol. 09 · Plate 01 / 09 — 화분 옆, 햇살 좋은 오후의 보헤미안.", "src": "images/vol09-01-boho-overalls-white.webp" },
    { "id": "vol09-04", "kind": "plate", "series": "vol09", "group": 4, "plate": "04", "title": "Pink Cat Shirt, Room", "alt": "고양이 그림이 그려진 흰 티셔츠를 입고 밝은 방에 선 소녀", "line": "Vol. 09 · Plate 04 / 09 — 고양이 그림 티셔츠와 밝은 방.", "src": "images/vol09-04-pink-cat-shirt-room.webp" },
    { "id": "vol09-08", "kind": "plate", "series": "vol09", "group": 4, "plate": "08", "title": "Leather Jacket, Turtleneck", "alt": "블랙 터틀넥과 가죽 재킷, 스커트 차림으로 앉아 있는 소녀", "line": "Vol. 09 · Plate 08 / 09 — 블랙 터틀넥 위로 가죽 재킷을 걸쳤다.", "src": "images/vol09-08-leather-jacket-turtleneck.webp" },

    /* ── Vol. 10 「Golden Meadow & Glasses」 — 공개 컷 4장 ── */
    { "id": "vol10", "kind": "series", "series": "vol10", "group": 4, "badge": "VOL. 10", "title": "Golden Meadow & Glasses", "category": "Vol. 10 · 디지털 브로마이드 9컷", "alt": "노란 들판 앞, 세일러 칼라와 파란 리본 차림의 소녀", "src": "images/vol10-09-golden-field-sailor-ribbon.webp", "plates": ["vol10-09", "vol10-08", "vol10-06", "vol10-05"] },
    { "id": "vol10-09", "kind": "plate", "series": "vol10", "group": 4, "plate": "09", "title": "Golden Field, Sailor Ribbon", "alt": "노란 들판 앞, 세일러 칼라와 파란 리본 차림의 소녀", "line": "Vol. 10 · Plate 09 / 09 — 황금빛 들판 끝에서 바람이 불어왔다.", "src": "images/vol10-09-golden-field-sailor-ribbon.webp" },
    { "id": "vol10-08", "kind": "plate", "series": "vol10", "group": 4, "plate": "08", "title": "Sailor Collar, Glasses & Chalkboard", "alt": "안경을 쓴 세일러 칼라 차림의 소녀가 칠판 앞 의자에 앉아 있다", "line": "Vol. 10 · Plate 08 / 09 — 칠판 앞, 안경 너머로 시선을 들었다.", "src": "images/vol10-08-sailor-collar-glasses-chalkboard.webp" },
    { "id": "vol10-06", "kind": "plate", "series": "vol10", "group": 4, "plate": "06", "title": "Brown Jacket, Glasses — Office", "alt": "안경과 갈색 재킷 차림으로 앉아 있는 소녀", "line": "Vol. 10 · Plate 06 / 09 — 갈색 재킷과 안경, 사무실의 오후.", "src": "images/vol10-06-brown-jacket-glasses-office.webp" },
    { "id": "vol10-05", "kind": "plate", "series": "vol10", "group": 4, "plate": "05", "title": "Cherry Blossom Path, Love Letter", "alt": "벚꽃 길에서 작은 편지를 든 채 미소짓는 소녀", "line": "Vol. 10 · Plate 05 / 09 — 벚꽃 길 위에서 작은 편지를 들었다.", "src": "images/vol10-05-cherry-blossom-path-love-letter.webp" },

    /* ── Vol. 11 「Midnight Street & Soft Shadows」 — 일반 공개 컷 3장 (01·06·09) ── */
    { "id": "vol11", "kind": "series", "series": "vol11", "group": 4, "badge": "VOL. 11", "title": "Midnight Street & Soft Shadows", "category": "Vol. 11 · 디지털 브로마이드 9컷", "alt": "밤거리 가로등 아래, 짙은 회색 크롭 후디를 입고 선 은발 소녀", "src": "images/vol11-01-silver-crop-hoodie-night.webp", "plates": ["vol11-01", "vol11-06", "vol11-09"] },
    { "id": "vol11-01", "kind": "plate", "series": "vol11", "group": 4, "plate": "01", "title": "Cropped Hoodie, Night Street", "alt": "밤거리 가로등 아래, 짙은 회색 크롭 후디를 입고 선 은발 소녀", "line": "Vol. 11 · Plate 01 / 09 — 밤거리 가로등 아래, 크롭 후디 차림으로 걸음을 멈췄다.", "src": "images/vol11-01-silver-crop-hoodie-night.webp" },
    { "id": "vol11-06", "kind": "plate", "series": "vol11", "group": 4, "plate": "06", "title": "Black Hair, Sporty Tank", "alt": "흰 민소매 스포츠 탱크를 입은 흑발 소녀", "line": "Vol. 11 · Plate 06 / 09 — 흰 스포츠 탱크 차림, 소매 없는 어깨로 햇살을 받았다.", "src": "images/vol11-06-black-hair-sporty-tank.webp" },
    { "id": "vol11-09", "kind": "plate", "series": "vol11", "group": 4, "plate": "09", "title": "Green Zip Hoodie, Garden", "alt": "초록색 집업 후디를 입고 정원의 흰 꽃 앞에 앉은 파란 머리 소녀", "line": "Vol. 11 · Plate 09 / 09 — 정원의 흰 꽃 앞에서 초록 집업 후디 지퍼를 여몄다.", "src": "images/vol11-09-blue-hair-green-zip-garden.webp" },

    /* ── Vol. 12 「Bunny Hood & Moonlit Costumes」 — 일반 공개 컷 2장 (01·02) ── */
    { "id": "vol12", "kind": "series", "series": "vol12", "group": 4, "badge": "VOL. 12", "title": "Bunny Hood & Moonlit Costumes", "category": "Vol. 12 · 디지털 브로마이드 9컷", "alt": "분홍 토끼 귀 후디를 쓴 파란 머리 소녀가 흰 침대 위에 엎드려 카메라를 바라본다", "src": "images/vol12-01-pink-bunny-hoodie-bed.webp", "plates": ["vol12-01", "vol12-02"] },
    { "id": "vol12-01", "kind": "plate", "series": "vol12", "group": 4, "plate": "01", "title": "Pink Bunny Hoodie, Bed", "alt": "분홍 토끼 귀 후디를 쓴 파란 머리 소녀가 흰 침대 위에 엎드려 카메라를 바라본다", "line": "Vol. 12 · Plate 01 / 09 — 분홍 토끼 후드를 쓰고 흰 침대 위에 엎드렸다.", "src": "images/vol12-01-pink-bunny-hoodie-bed.webp" },
    { "id": "vol12-02", "kind": "plate", "series": "vol12", "group": 4, "plate": "02", "title": "Silver Satin Pajamas, Window", "alt": "은발 단발에 은색 새틴 잠옷을 입고 햇살 드는 창가 침대에 앉은 소녀", "line": "Vol. 12 · Plate 02 / 09 — 햇살 드는 창가, 은색 새틴 잠옷 차림으로 침대에 앉았다.", "src": "images/vol12-02-silver-pajamas-window.webp" },

    /* ── Vol. 13 「Olive Window & Summer Breeze」 — 일반 공개 컷 3장 (05·06·07) ── */
    { "id": "vol13", "kind": "series", "series": "vol13", "group": 4, "badge": "VOL. 13", "title": "Olive Window & Summer Breeze", "category": "Vol. 13 · 디지털 브로마이드 9컷", "alt": "갈색 단발에 둥근 안경과 헤드폰, 올리브색 오프숄더 니트를 입고 나뭇결 블라인드 앞에 앉은 소녀", "src": "images/vol13-05-bob-glasses-olive-offshoulder.webp", "plates": ["vol13-05", "vol13-06", "vol13-07"] },
    { "id": "vol13-05", "kind": "plate", "series": "vol13", "group": 4, "plate": "05", "title": "Olive Off-Shoulder, Window Blinds", "alt": "갈색 단발에 둥근 안경과 헤드폰, 올리브색 오프숄더 니트를 입고 나뭇결 블라인드 앞에 앉은 소녀", "line": "Vol. 13 · Plate 05 / 09 — 나뭇결 블라인드 사이로 따뜻한 햇살, 올리브색 오프숄더 니트.", "src": "images/vol13-05-bob-glasses-olive-offshoulder.webp" },
    { "id": "vol13-06", "kind": "plate", "series": "vol13", "group": 4, "plate": "06", "title": "Blue Braid, Beige Cardigan", "alt": "하늘빛 땋은 머리에 베이지 카디건과 체크 스커트 차림으로 흰 침대에 기댄 소녀", "line": "Vol. 13 · Plate 06 / 09 — 흰 침대에 기대어, 하늘빛 땋은 머리와 베이지 카디건.", "src": "images/vol13-06-blue-braid-beige-cardigan.webp" },
    { "id": "vol13-07", "kind": "plate", "series": "vol13", "group": 4, "plate": "07", "title": "Blonde Ribbon, Sunny Bench", "alt": "금발에 연하늘 리본, 흰 민소매 상의와 크림색 스커트로 햇살 드는 벤치에 앉은 소녀", "line": "Vol. 13 · Plate 07 / 09 — 햇살 드는 나무 벤치, 금발과 연하늘 리본.", "src": "images/vol13-07-blonde-ribbon-bench.webp" },

    /* ── Vol. 14 「Rainy Neon & Onsen Steam」 — 일반 공개 컷 1장 (08) ── */
    { "id": "vol14", "kind": "series", "series": "vol14", "group": 4, "badge": "VOL. 14", "title": "Rainy Neon & Onsen Steam", "category": "Vol. 14 · 디지털 브로마이드 9컷", "alt": "비 오는 밤 네온 거리, 교복 블레이저 차림으로 컵을 들고 뒤돌아보는 소녀", "src": "images/vol14-08.webp", "plates": ["vol14-08"] },
    { "id": "vol14-08", "kind": "plate", "series": "vol14", "group": 4, "plate": "08", "title": "Rain Night, Cinema Turn", "alt": "비 오는 밤 네온 거리, 교복 블레이저 차림으로 컵을 들고 뒤돌아보는 소녀", "line": "Vol. 14 · Plate 08 / 09 — 비에 젖은 네온 거리, 컵을 든 채 뒤돌아보았다.", "src": "images/vol14-08.webp" },

    /* ── Vol. 15 「Sakura Cafe & Daily Glow」 — 일반 공개 컷 3장 (01·02·03) ── */
    { "id": "vol15", "kind": "series", "series": "vol15", "group": 4, "badge": "VOL. 15", "title": "Sakura Cafe & Daily Glow", "category": "Vol. 15 · 디지털 브로마이드 9컷", "alt": "벚꽃 핀 카페 테라스에서 안경을 쓰고 흰 랩을 걸친 채 라떼 잔에 기대어 미소짓는 소녀", "src": "images/vol15-01.webp", "plates": ["vol15-01", "vol15-02", "vol15-03"] },
    { "id": "vol15-01", "kind": "plate", "series": "vol15", "group": 4, "plate": "01", "title": "Sakura Cafe, Latte & Glasses", "alt": "벚꽃 핀 카페 테라스에서 안경을 쓰고 흰 랩을 걸친 채 라떼 잔에 기대어 미소짓는 소녀", "line": "Vol. 15 · Plate 01 / 09 — 벚꽃 흩날리는 카페, 라떼 한 잔과 둥근 안경.", "src": "images/vol15-01.webp" },
    { "id": "vol15-02", "kind": "plate", "series": "vol15", "group": 4, "plate": "02", "title": "Camera Shop, Fisheye", "alt": "카메라숍에서 어안 렌즈로 셀피를 찍는 분홍 티셔츠와 청바지 차림의 소녀", "line": "Vol. 15 · Plate 02 / 09 — 카메라숍 통로, 어안 렌즈 속 환한 미소.", "src": "images/vol15-02.webp" },
    { "id": "vol15-03", "kind": "plate", "series": "vol15", "group": 4, "plate": "03", "title": "Soccer Field, No. 16 & Towel", "alt": "축구장 잔디 위에서 등번호 16번 흰 유니폼 차림으로 수건을 목에 걸고 공을 안고 앉아 있는 소녀", "line": "Vol. 15 · Plate 03 / 09 — 경기 후 잔디 위, 16번 유니폼과 수건.", "src": "images/vol15-03.webp" },

    /* ── NEW 신규 화보 「Hallway Pages & Harbor Lights」 — 2026-12-28 공개 안전 컷 4장 (전체 공개 · 잠금 없음) ── */
    { "id": "new01", "kind": "series", "series": "new01", "group": 4, "badge": "NEW", "title": "Hallway Pages & Harbor Lights", "category": "NEW · 2026.12.28 공개 화보 4컷", "alt": "교실 복도 창가에서 둥근 안경과 네이비 가디건, 하늘색 스트라이프 셔츠 차림으로 초록 책을 안고 미소짓는 소녀", "src": "images/new01-01-hallway-glasses-book.webp", "plates": ["new01-01", "new01-02", "new01-03", "new01-04"] },
    { "id": "new01-01", "kind": "plate", "series": "new01", "group": 4, "plate": "01", "title": "Hallway, Glasses & Book", "alt": "교실 복도 창가에서 둥근 안경과 네이비 가디건, 하늘색 스트라이프 셔츠 차림으로 초록 책을 안고 미소짓는 소녀", "line": "NEW · Plate 01 / 04 — 창가 복도, 안경 너머로 초록 책을 안고 미소지었다.", "src": "images/new01-01-hallway-glasses-book.webp" },
    { "id": "new01-02", "kind": "plate", "series": "new01", "group": 4, "plate": "02", "title": "Harbor Night, Blue Turtleneck", "alt": "밤 항구 야경을 뒤로하고 하늘색 목폴라와 퍼 후드 코트 차림으로 팔짱을 낀 소녀", "line": "NEW · Plate 02 / 04 — 밤 항구의 불빛 아래, 하늘색 목폴라와 퍼 후드 코트.", "src": "images/new01-02-harbor-night-blue-turtleneck.webp" },
    { "id": "new01-03", "kind": "plate", "series": "new01", "group": 4, "plate": "03", "title": "Studio, Red Tee & Yellow Ribbon", "alt": "흰 스튜디오 배경에서 둥근 안경과 레드 티셔츠, 옆으로 땋은 머리에 노란 리본을 단 소녀", "line": "NEW · Plate 03 / 04 — 하얀 스튜디오, 레드 티셔츠와 노란 리본의 대비.", "src": "images/new01-03-studio-red-tee-ribbon.webp" },
    { "id": "new01-04", "kind": "plate", "series": "new01", "group": 4, "plate": "04", "title": "Burgundy Smile, Close-Up", "alt": "갈색 머리를 묶고 검은 리본을 단 채 버건디 긴팔 위로 두 손을 꽃받침처럼 대고 환히 미소짓는 클로즈업", "line": "NEW · Plate 04 / 04 — 탁자에 기대어 두 손으로 턱을 괴고 환하게 웃었다.", "src": "images/new01-04-burgundy-smile-closeup.webp" },

    /* ── NEW 신규 화보 「Sunlit Knit & Studio Glasses」 — 2026-12-29 공개 안전 컷 2장 (전체 공개 · 잠금 없음) ── */
    { "id": "new02", "kind": "series", "series": "new02", "group": 4, "badge": "NEW", "title": "Sunlit Knit & Studio Glasses", "category": "NEW · 2026.12.29 공개 화보 2컷", "alt": "햇살 드는 창가 카페에서 베이지 리브드 터틀넥 니트와 꽃 귀걸이, 청록 펜던트 목걸이 차림으로 미소짓는 소녀", "src": "images/new02-01-cafe-beige-turtleneck.webp", "plates": ["new02-01", "new02-02"] },
    { "id": "new02-01", "kind": "plate", "series": "new02", "group": 4, "plate": "01", "title": "Sunlit Cafe, Beige Turtleneck", "alt": "햇살 드는 창가 카페에서 베이지 리브드 터틀넥 니트와 꽃 귀걸이, 청록 펜던트 목걸이 차림으로 미소짓는 소녀", "line": "NEW · Plate 01 / 02 — 햇살 드는 창가 카페, 베이지 터틀넥과 꽃 귀걸이.", "src": "images/new02-01-cafe-beige-turtleneck.webp" },
    { "id": "new02-02", "kind": "plate", "series": "new02", "group": 4, "plate": "02", "title": "Studio, Glasses & Pink Sweat", "alt": "흰 스튜디오 배경에서 검은 단발과 둥근 안경, 더스티 핑크 맨투맨과 청바지 차림으로 토트백을 곁에 두고 앉아 있는 소녀", "line": "NEW · Plate 02 / 02 — 하얀 스튜디오, 둥근 안경과 더스티 핑크 맨투맨.", "src": "images/new02-02-studio-glasses-pink-sweat.webp" },

    /* ── 18+ 스페셜 (기본 '전체' 탭·표지 슬라이드에는 절대 노출되지 않음) — 전부 유료 잠금(locked) · 블러 티저만 공개 ── */
    { "id": "sp01", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sheer Bodysuit", "category": "18+ 스페셜 · 성인 전용 컷", "alt": "누드톤 시스루 바디수트를 입은 18+ 스페셜 컷", "line": "18+ 스페셜 컷 · 만 19세 이상만 열람할 수 있습니다.", "src": "images/teaser/special-01.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },

    /* ── Vol. 11 18+ 컷 6장 (02·03·04·05·07·08) — 18+ 스페셜 탭에서만 노출 ── */
    { "id": "sp11-02", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Night Cherry Blossom, Slip Dress", "category": "18+ 스페셜 · Vol. 11 Plate 02", "alt": "밤 벚꽃 아래 검은 슬립 원피스를 입은 은발 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 02 / 09 — 밤벚꽃이 흩날리는 창가, 검은 슬립 원피스.", "src": "images/teaser/vol11-02-silver-night-cherry-slip.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },
    { "id": "sp11-03", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Silver & Red, Rain Fantasy", "category": "18+ 스페셜 · Vol. 11 Plate 03", "alt": "은발과 붉은 머리칼, 빗속 판타지 코스튬 차림의 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 03 / 09 — 빗줄기 속, 붉은 실이 감긴 판타지 코스튬.", "src": "images/teaser/vol11-03-silver-red-rain-fantasy.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },
    { "id": "sp11-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sailor Collar, Pleated Skirt", "category": "18+ 스페셜 · Vol. 11 Plate 04", "alt": "세일러 칼라와 네이비 주름 스커트 차림의 뒷모습 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 04 / 09 — 햇살 드는 흰 벽 앞, 세일러복 주름 스커트의 뒷모습.", "src": "images/teaser/vol11-04-sailor-pleated-back.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },
    { "id": "sp11-05", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Blonde Ponytail, Blue Bikini", "category": "18+ 스페셜 · Vol. 11 Plate 05", "alt": "노을 진 해변에서 파란 리본과 블루 비키니를 입은 금발 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 05 / 09 — 노을 지는 해변, 파란 리본과 블루 비키니.", "src": "images/teaser/vol11-05-blonde-blue-bikini-beach.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },
    { "id": "sp11-07", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Silver & Red, Dark Fantasy", "category": "18+ 스페셜 · Vol. 11 Plate 07", "alt": "은발과 붉은 머리칼, 어두운 판타지 코스튬 차림의 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 07 / 09 — 어두운 배경, 흑과 적의 판타지 코스튬.", "src": "images/teaser/vol11-07-silver-red-dark-fantasy.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },
    { "id": "sp11-08", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Purple Hair, Glasses — Lace", "category": "18+ 스페셜 · Vol. 11 Plate 08", "alt": "보랏빛 머리와 둥근 안경, 검은 레이스 차림으로 침대에 기댄 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 08 / 09 — 흰 리넨 위, 보랏빛 머리와 둥근 안경 그리고 검은 레이스.", "src": "images/teaser/vol11-08-purple-glasses-lace-bed.webp", "locked": true, "priceLabel": "$1.50 – $5.99", "storeKey": "vol11" },

    /* ── Vol. 12 18+ 컷 7장 (03·04·05·06·07·08·09) — 18+ 스페셜 탭에서만 노출 ── */
    { "id": "sp12-03", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Long Blonde, Backless Knit", "category": "18+ 스페셜 · Vol. 12 Plate 03", "alt": "긴 금발에 등이 트인 베이지 니트를 입고 창가에 선 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 03 / 09 — 창가에 선 긴 금발, 흘러내린 오프숄더 니트.", "src": "images/teaser/vol12-03-blonde-backless-knit-window.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Silver Twin Tails, Mint Kimono", "category": "18+ 스페셜 · Vol. 12 Plate 04", "alt": "은발 트윈테일에 민트빛 꽃무늬 기모노를 입고 흩날리는 꽃잎 속에 선 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 04 / 09 — 민트빛 꽃무늬 기모노 자락 위로 꽃잎이 흩날렸다.", "src": "images/teaser/vol12-04-mint-kimono-petals.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-05", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Lavender Twin Tails, Black Lace", "category": "18+ 스페셜 · Vol. 12 Plate 05", "alt": "라벤더색 트윈테일에 검은 레이스 원피스를 입고 뒤돌아선 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 05 / 09 — 흰 배경 앞, 라벤더 트윈테일과 검은 레이스.", "src": "images/teaser/vol12-05-lavender-twin-black-lace.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-06", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Ghost Hood, Red Moon", "category": "18+ 스페셜 · Vol. 12 Plate 06", "alt": "붉은 보름달 아래 유령 후드를 쓴 라일락빛 머리의 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 06 / 09 — 붉은 보름달 아래, 유령 후드의 할로윈 밤.", "src": "images/teaser/vol12-06-ghost-hood-red-moon.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-07", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Black Corset Dress, Night", "category": "18+ 스페셜 · Vol. 12 Plate 07", "alt": "어두운 밤, 검은 코르셋 드레스를 입고 팔짱을 낀 갈색 머리 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 07 / 09 — 보랏빛 밤, 검은 코르셋 드레스로 팔짱을 꼈다.", "src": "images/teaser/vol12-07-black-corset-dress-night.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-08", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Mummy Wrap, Pumpkins", "category": "18+ 스페셜 · Vol. 12 Plate 08", "alt": "호박등과 유령의 집 앞, 붕대로 감은 미라 분장을 한 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 08 / 09 — 호박등이 빛나는 밤, 미라 분장의 할로윈.", "src": "images/teaser/vol12-08-mummy-wrap-pumpkins.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },
    { "id": "sp12-09", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sakura Dress, Round Glasses", "category": "18+ 스페셜 · Vol. 12 Plate 09", "alt": "벚꽃 가지 아래 둥근 안경과 꽃무늬 할터넥 드레스를 한 갈색 단발 소녀 (18+ 스페셜 컷)", "line": "Vol. 12 · Plate 09 / 09 — 벚꽃 아래, 둥근 안경과 꽃무늬 드레스.", "src": "images/teaser/vol12-09-sakura-glasses-floral-dress.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol12" },

    /* ── Vol. 13 18+ 컷 6장 (01·02·03·04·08·09) — 18+ 스페셜 탭에서만 노출 ── */
    { "id": "sp13-01", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Bunny Ears, Denim Shorts", "category": "18+ 스페셜 · Vol. 13 Plate 01", "alt": "분홍빛 머리에 토끼 귀 머리띠와 데님 반바지를 입고 파란 하늘 아래 선 소녀 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 01 / 09 — 파란 하늘 아래, 토끼 귀 머리띠와 데님 반바지.", "src": "images/teaser/vol13-01-bunny-ears-denim-shorts.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },
    { "id": "sp13-02", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Blue Bob, White Camisole", "category": "18+ 스페셜 · Vol. 13 Plate 02", "alt": "파란색 짧은 머리에 흰 캐미솔을 입고 방 안에서 카메라를 가까이 바라보는 소녀 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 02 / 09 — 파란 단발, 흰 캐미솔 차림의 방 안 셀피.", "src": "images/teaser/vol13-02-blue-bob-white-camisole.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },
    { "id": "sp13-03", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Navy Bikini, Sunset Beach", "category": "18+ 스페셜 · Vol. 13 Plate 03", "alt": "금발 단발에 네이비 비키니와 검은 초커를 하고 노을 진 해변에 선 소녀 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 03 / 09 — 노을 지는 해변, 네이비 비키니.", "src": "images/teaser/vol13-03-sunset-beach-navy-bikini.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },
    { "id": "sp13-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Police Cap, Striped Bikini", "category": "18+ 스페셜 · Vol. 13 Plate 04", "alt": "경찰 모자와 줄무늬 비키니를 입고 야자수 해변에 선 긴 흑발 소녀 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 04 / 09 — 야자수 해변, 경찰 모자와 줄무늬 비키니.", "src": "images/teaser/vol13-04-police-cap-stripe-bikini.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },
    { "id": "sp13-08", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Gothic Tattoo, Dark Wall", "category": "18+ 스페셜 · Vol. 13 Plate 08", "alt": "해골 포스터 벽 앞, 검은 땋은 머리에 고딕 타투 소매를 드러낸 뒷모습 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 08 / 09 — 해골 포스터 벽 앞, 고딕 타투를 드러낸 뒷모습.", "src": "images/teaser/vol13-08-gothic-tattoo-skull-back.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },
    { "id": "sp13-09", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sakura Earrings, Blue Dress", "category": "18+ 스페셜 · Vol. 13 Plate 09", "alt": "은발에 벚꽃 귀걸이, 하늘색 드레스를 입고 초록 정원에 선 소녀 (18+ 스페셜 컷)", "line": "Vol. 13 · Plate 09 / 09 — 초록 정원, 은발과 벚꽃 귀걸이.", "src": "images/teaser/vol13-09-silver-sakura-blue-dress.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13" },

    /* ── Vol. 14 18+ 컷 8장 (01·02·03·04·05·06·07·09) · Vol. 15 18+ 컷 6장 (04·05·06·07·08·09) — 유료 잠금 · 블러 티저만 공개 ── */
    { "id": "sp14-01", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Pink Hair, Onsen & Navy", "category": "18+ 스페셜 · Vol. 14 Plate 01", "alt": "분홍 머리의 소녀가 노천온천에서 네이비 수영복 차림으로 눈을 감고 있다 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 01 / 09 — 노천온천의 김 사이, 분홍 머리와 네이비 수영복.", "src": "images/teaser/vol14-01.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-02", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "White Lace, Morning Bath", "category": "18+ 스페셜 · Vol. 14 Plate 02", "alt": "아침 빛 드는 욕조에서 흰 레이스 캐미솔을 입고 젖은 머리를 한 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 02 / 09 — 아침 햇살 드는 욕조, 흰 레이스와 젖은 머리칼.", "src": "images/teaser/vol14-02.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-03", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Yellow Camisole, Window", "category": "18+ 스페셜 · Vol. 14 Plate 03", "alt": "창가에 기대어 노란 캐미솔 차림으로 뒤돌아보는 젖은 긴 머리의 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 03 / 09 — 창가의 오후, 노란 캐미솔과 젖은 긴 머리.", "src": "images/teaser/vol14-03.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Rain School Shirt, Glasses", "category": "18+ 스페셜 · Vol. 14 Plate 04", "alt": "비 오는 밤 거리에서 안경을 쓰고 교복 셔츠와 체크 스커트 차림으로 서 있는 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 04 / 09 — 빗속 교복 차림, 안경 너머로 시선을 던졌다.", "src": "images/teaser/vol14-04.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-05", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Rain Night Blazer, Look Up", "category": "18+ 스페셜 · Vol. 14 Plate 05", "alt": "비 내리는 네온 거리에서 검은 블레이저 교복을 입고 하늘을 올려다보는 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 05 / 09 — 네온이 번지는 밤비, 블레이저 차림으로 하늘을 올려다봤다.", "src": "images/teaser/vol14-05.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-06", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Rain Night White Shirt", "category": "18+ 스페셜 · Vol. 14 Plate 06", "alt": "비 오는 네온 거리에서 흰 셔츠와 체크 넥타이 차림으로 하늘을 올려다보는 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 06 / 09 — 흰 셔츠에 젖은 넥타이, 빗줄기 속 올려다본 시선.", "src": "images/teaser/vol14-06.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-07", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Rain Night Coffee Crouch", "category": "18+ 스페셜 · Vol. 14 Plate 07", "alt": "비 내리는 밤 거리에서 커피 잔을 들고 쪼그려 앉아 카메라를 바라보는 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 07 / 09 — 네온 불빛 아래 쪼그려 앉아 커피를 감쌌다.", "src": "images/teaser/vol14-07.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp14-09", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Rain Night Side Look Up", "category": "18+ 스페셜 · Vol. 14 Plate 09", "alt": "빗속 네온 거리에서 흰 셔츠와 체크 스커트 차림으로 옆모습을 보이며 하늘을 올려다보는 소녀 (18+ 스페셜 컷)", "line": "Vol. 14 · Plate 09 / 09 — 밤비의 거리, 옆모습으로 하늘을 올려다봤다.", "src": "images/teaser/vol14-09.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Cafe Apron, Bob & Glasses", "category": "18+ 스페셜 · Vol. 15 Plate 04", "alt": "카페 선반 앞에서 안경을 쓰고 멜트민트 카디건과 앞치마 차림으로 커피를 든 단발 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 04 / 09 — 카페 카운터, 앞치마와 둥근 안경.", "src": "images/teaser/vol15-04.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-05", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Blonde Uniform, Mirror Selfie", "category": "18+ 스페셜 · Vol. 15 Plate 05", "alt": "금발에 안경, 베이지 블레이저 교복 차림으로 노란 휴대폰을 들고 거울 셀피를 찍는 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 05 / 09 — 거울 속 셀피, 금발과 베이지 교복.", "src": "images/teaser/vol15-05.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-06", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Terrace Coffee, Glasses", "category": "18+ 스페셜 · Vol. 15 Plate 06", "alt": "도심이 보이는 테라스에서 흰 블라우스와 베이지 스커트 차림으로 테이블에 기대어 앉은 안경 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 06 / 09 — 도심이 보이는 테라스, 커피 한 잔의 오후.", "src": "images/teaser/vol15-06.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-07", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Pink Apron, Long Glasses", "category": "18+ 스페셜 · Vol. 15 Plate 07", "alt": "긴 흑발에 안경, 흰 셔츠 위에 분홍 앞치마를 입고 나무 기둥에 기댄 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 07 / 09 — 긴 흑발과 분홍 앞치마, 문가에 기대어.", "src": "images/teaser/vol15-07.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-08", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Black Gothic Bikini, Bed", "category": "18+ 스페셜 · Vol. 15 Plate 08", "alt": "검은 고딕 레이스 비키니 차림으로 침대 위에 앉아 카메라를 바라보는 흑발 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 08 / 09 — 검은 고딕 란제리, 침대 위의 시선.", "src": "images/teaser/vol15-08.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" },
    { "id": "sp15-09", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Turquoise Sari, Window", "category": "18+ 스페셜 · Vol. 15 Plate 09", "alt": "청록빛 사리를 입고 전통 장신구를 단 채 창가에 앉아 있는 단발 소녀 (18+ 스페셜 컷)", "line": "Vol. 15 · Plate 09 / 09 — 창가의 청록빛 사리와 금빛 장신구.", "src": "images/teaser/vol15-09.webp", "locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "special-01" }
  ]
};
