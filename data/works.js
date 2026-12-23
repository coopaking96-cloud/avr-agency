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

    /* ── 18+ 스페셜 (기본 '전체' 탭·표지 슬라이드에는 절대 노출되지 않음) ── */
    { "id": "sp01", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sheer Bodysuit", "category": "18+ 스페셜 · 성인 전용 컷", "alt": "누드톤 시스루 바디수트를 입은 18+ 스페셜 컷", "line": "18+ 스페셜 컷 · 만 19세 이상만 열람할 수 있습니다.", "src": "images/special-01.webp" },

    /* ── Vol. 11 18+ 컷 6장 (02·03·04·05·07·08) — 18+ 스페셜 탭에서만 노출 ── */
    { "id": "sp11-02", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Night Cherry Blossom, Slip Dress", "category": "18+ 스페셜 · Vol. 11 Plate 02", "alt": "밤 벚꽃 아래 검은 슬립 원피스를 입은 은발 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 02 / 09 — 밤벚꽃이 흩날리는 창가, 검은 슬립 원피스.", "src": "images/vol11-02-silver-night-cherry-slip.webp" },
    { "id": "sp11-03", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Silver & Red, Rain Fantasy", "category": "18+ 스페셜 · Vol. 11 Plate 03", "alt": "은발과 붉은 머리칼, 빗속 판타지 코스튬 차림의 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 03 / 09 — 빗줄기 속, 붉은 실이 감긴 판타지 코스튬.", "src": "images/vol11-03-silver-red-rain-fantasy.webp" },
    { "id": "sp11-04", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Sailor Collar, Pleated Skirt", "category": "18+ 스페셜 · Vol. 11 Plate 04", "alt": "세일러 칼라와 네이비 주름 스커트 차림의 뒷모습 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 04 / 09 — 햇살 드는 흰 벽 앞, 세일러복 주름 스커트의 뒷모습.", "src": "images/vol11-04-sailor-pleated-back.webp" },
    { "id": "sp11-05", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Blonde Ponytail, Blue Bikini", "category": "18+ 스페셜 · Vol. 11 Plate 05", "alt": "노을 진 해변에서 파란 리본과 블루 비키니를 입은 금발 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 05 / 09 — 노을 지는 해변, 파란 리본과 블루 비키니.", "src": "images/vol11-05-blonde-blue-bikini-beach.webp" },
    { "id": "sp11-07", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Silver & Red, Dark Fantasy", "category": "18+ 스페셜 · Vol. 11 Plate 07", "alt": "은발과 붉은 머리칼, 어두운 판타지 코스튬 차림의 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 07 / 09 — 어두운 배경, 흑과 적의 판타지 코스튬.", "src": "images/vol11-07-silver-red-dark-fantasy.webp" },
    { "id": "sp11-08", "kind": "special", "series": null, "group": 5, "badge": "18+", "title": "Purple Hair, Glasses — Lace", "category": "18+ 스페셜 · Vol. 11 Plate 08", "alt": "보랏빛 머리와 둥근 안경, 검은 레이스 차림으로 침대에 기댄 소녀 (18+ 스페셜 컷)", "line": "Vol. 11 · Plate 08 / 09 — 흰 리넨 위, 보랏빛 머리와 둥근 안경 그리고 검은 레이스.", "src": "images/vol11-08-purple-glasses-lace-bed.webp" }
  ]
};
