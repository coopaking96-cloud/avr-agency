# AVR AGENCY — AI 그라비아 아이돌 (정적 사이트 v5)

`AVR AGENCY` 화보 홈페이지를 정적 호스팅(GitHub Pages · Cloudflare Pages 등)에 그대로 올릴 수 있는 형태로 정리한 프로젝트입니다.
별도 빌드 도구·서버 없이 HTML/CSS/JS/WebP 파일만으로 동작합니다.

## 폴더 구조

```
avr-agency-site/
├─ index.html            페이지 마크업 (base64 이미지 없음)
├─ favicon.svg
├─ css/style.css         원본 다크 매거진 디자인 + 스토어·18+ 게이트·구매 버튼 스타일
├─ js/app.js             표지 슬라이드 · 컬렉션 · 뷰어 · 보관함 · 18+ 게이트 · 구매 버튼
├─ data/works.js         화보 목록 · 판매처 URL (새 화보는 여기에 추가)
└─ images/
   ├─ vol01-*.webp       Vol. 01 기본 12컷
   ├─ vol04-*.webp ~ vol15-*.webp   Vol. 04–15 공개 컷 (Vol. 11–15는 일반 탭 공개 컷만)
   ├─ new01-*.webp       NEW 「Hallway Pages & Harbor Lights」 공개 컷 4장 (2026-12-28)
   ├─ new02-*.webp       NEW 「Sunlit Knit & Studio Glasses」 공개 컷 2장 (2026-12-29)
   └─ teaser/            18+ 스페셜 34컷 저해상도 블러 티저 (200px · GaussianBlur 14 · WebP q60)
```

## 로컬에서 미리 보기

```bash
cd avr-agency-site
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080 열기
```

`index.html`을 파일 탐색기에서 더블클릭해도 대부분 동작하지만, 배포 전에는 위처럼 간단한 HTTP 서버로 확인하는 것을 권장합니다.

## 기능 요약

- **표지 슬라이드(4장)** · **화보 컬렉션 그리드** · **하트 보관함**(브라우저 `localStorage`)
- **풀스크린 뷰어**: 확대/축소, 자동 넘김, ←/→ 방향키, 터치 스와이프
- **분류 필터**: 전체 · 일상 · 판타지 · 포트레이트 · 브로마이드(Vol. 04–15 · NEW 6컷) · 18+ 스페셜
- **18+ 스페셜 (유료 잠금)**: 탭을 누르면 「예, 만 19세 이상입니다 / 돌아가기」 확인 모달(`localStorage`의 `avr.agency.age.verified`에 기억) 뒤,
  상단 잠금 안내 배너와 함께 **저해상도 블러 티저 카드 34장**(🔒 결제 후 열람 배지)만 보입니다.
  티저 카드를 누르면 고화질 뷰어 대신 **결제 안내 모달**(블러 썸네일 · 시리즈/제목 · 가격 · AI 생성 이미지 명시 · Gumroad/Ko-fi 직행 버튼)이 열립니다.
  원본 고해상도 컷은 공개 저장소에 두지 않으며 Gumroad·Ko-fi 결제 후 다운로드합니다(로컬 백업: `downloads/avr-agency-special-originals/`).
  스페셜 컷은 `전체` 탭과 표지 슬라이드에는 나오지 않습니다.
- **뷰어 구매 버튼**: 화보를 열면 이미지 아래에 「전체 화보 구매하기」 버튼(Gumroad · Ko-fi · 크티 · BOOTH)과
  「무료 샘플」 버튼, 블로그 링크가 나오고 모두 새 탭으로 열립니다.
- **STORE 섹션**: 상단 메뉴 `스토어` / 페이지 하단 `#store`에서 Gumroad · Ko-fi · 크티 · BOOTH · 포스타입 · 블로그로 바로 이동합니다.

## 새 화보 추가 방법

1. 이미지를 WebP로 만들어 `images/` 폴더에 넣습니다. (예: `images/vol11-01-morning-light.webp`)
2. `data/works.js`의 `works` 배열에 항목을 추가합니다.

   **단일 컷(그리드에 바로 보이게):**
   ```js
   { "id": "vol11-01", "kind": "photo", "series": "vol11", "title": "Morning Light", "group": 1,
     "alt": "아침 햇살 아래의 초상", "line": "한 줄 소개 문장.", "src": "images/vol11-01-morning-light.webp" }
   ```

   **시리즈 앨범(카드 1장 + 뷰어에서 여러 컷 넘겨 보기):**
   ```js
   // 1) 앨범 카드 (그리드에 표시)
   { "id": "vol11", "kind": "series", "series": "vol11", "group": 4, "badge": "VOL. 11",
     "title": "시리즈 제목", "category": "Vol. 11 · 디지털 브로마이드 9컷",
     "src": "images/vol11-01-morning-light.webp", "plates": ["vol11-01", "vol11-02"] },
   // 2) 개별 컷 (그리드에는 안 보이고 앨범·뷰어에서만)
   { "id": "vol11-01", "kind": "plate", "series": "vol11", "group": 4, "plate": "01",
     "title": "Morning Light", "alt": "...", "line": "Vol. 11 · Plate 01 / 09 — ...",
     "src": "images/vol11-01-morning-light.webp" },
   ```
   `plates`에 적은 순서가 그대로 뷰어 순서이고, 첫 번째 컷이 앨범 카드의 표지가 됩니다.

3. 구매 버튼을 연결하려면 `stores`에 시리즈 키(`vol11`)를 만들고 `main`(본편) · `free`(무료 샘플) · `blog`에
   **실제로 열리는 URL만** 적습니다. 없는 채널은 배열에서 빼면 버튼이 나오지 않습니다.
4. 18+ 스페셜 컷은 `"kind": "special", "group": 5, "series": null`로 추가하면 18+ 탭에만 나옵니다.
   유료 잠금 스페셜은 `"locked": true, "priceLabel": "$1.50 – $7.99", "storeKey": "vol13"`을 함께 적고,
   `src`에는 `images/teaser/…` 블러 티저만 둡니다. 원본 고해상도 컷은 저장소에 올리지 않습니다.

`group` 번호: `0` 전체 · `1` 일상 · `2` 판타지 · `3` 포트레이트 · `4` 브로마이드 · `5` 18+ 스페셜

## 배포 방법

### GitHub Pages

1. GitHub에서 새 저장소(예: `avr-agency`)를 만듭니다.
2. `avr-agency-site/` **폴더 안의 내용물**(index.html, css, js, data, images, favicon.svg)을 저장소 루트에 올립니다.
   ```bash
   cd avr-agency-site
   git init
   git add .
   git commit -m "AVR AGENCY site v2"
   git branch -M main
   git remote add origin https://github.com/<사용자명>/<저장소>.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main / (root)`로 저장합니다.
4. 잠시 뒤 `https://<사용자명>.github.io/<저장소>/` 주소로 열립니다.

### Cloudflare Pages

1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git**에서 위 저장소를 연결합니다.
2. Build command는 비워 두고, **Build output directory**를 `/`(저장소 루트)로 지정합니다.
3. 저장 후 `https://<프로젝트>.pages.dev` 주소가 발급됩니다.
   (저장소 없이 올리려면 **Direct Upload**에 `avr-agency-site` 폴더를 통째로 끌어다 놓아도 됩니다.)

> 도메인이 생기면 `index.html`의 `og:` 메타 태그에 절대 주소(`og:url`, `og:image`)를 추가하면 공유 미리보기가 더 좋아집니다.

## 주의

- `data/works.js`에 적는 판매처 URL은 실제로 공개된 주소만 넣습니다. 비공개·삭제된 상품 링크는 방문자에게 404를 보여 줍니다.
- 18+ 스페셜은 카드·결제 모달 모두 `images/teaser/`의 블러 티저만 사용하며, 원본 고해상도 컷은 공개 저장소에 두지 않습니다.
- 18+ 스페셜 원본은 Gumroad · Ko-fi 결제 후 각 판매처에서 다운로드합니다(`storeKey` → `stores`의 Gumroad/Ko-fi 링크).
- 이 사이트의 인물과 장면은 모두 AI로 만든 가상 이미지입니다.
