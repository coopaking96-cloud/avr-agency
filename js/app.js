/* ==========================================================================
   AVR AGENCY — 화보 컬렉션 · 뷰어 · 보관함 · 18+ 게이트 · 스토어 링크
   데이터는 data/works.js(window.AVR_DATA)에서 읽습니다.
   ========================================================================== */
(() => {
  'use strict';

  const D = window.AVR_DATA;
  if (!D) return;

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const icon = k => '<svg aria-hidden="true"><use href="#' + k + '"/></svg>';
  const num = v => String(v).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const groups = D.groups;
  const AGE = D.ageGroup;
  const works = D.works;
  const stores = D.stores || {};
  const byId = id => works.find(x => x.id === id);
  const covers = D.covers.map(byId).filter(Boolean);
  const FAV_KEY = D.favoritesKey || 'avr.agency.vol01.favorites';
  const AGE_KEY = D.ageKey || 'avr.agency.age.verified';

  const viewer = $('#viewer'), info = $('#info'), frame = $('.frame'), grid = $('.grid'), feature = $('.feature');
  const ageDialog = $('#age'), shopBox = $('#shop'), paywall = $('#paywall'), lockBanner = $('#lock-banner');
  const PAY_FALLBACK = { gumroad: 'https://coopaking.gumroad.com', kofi: 'https://ko-fi.com/coopaking' };

  let liked = new Set(), persistent = true;
  try {
    const list = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    liked = new Set(list.map(String).filter(byId));
  } catch (e) { persistent = false; }

  let ageVerified = false;
  try { ageVerified = localStorage.getItem(AGE_KEY) === '1'; } catch (e) { /* storage off */ }
  let agePending = null;

  let slide = 0, filter = 0, savedOnly = false, visible = [], queue = [], at = 0, interval = null, timer = null;

  function notice(message) {
    const el = $('.toast');
    el.textContent = message; el.hidden = false;
    clearTimeout(timer); timer = setTimeout(() => { el.hidden = true; }, 2000);
  }
  function animate(el) {
    if (el.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ opacity: .42 }, { opacity: 1 }], { duration: 340, easing: 'ease-out' });
  }
  function swipe(el, fn) {
    let initial = null;
    el.addEventListener('touchstart', e => { initial = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (!initial || el.classList.contains('zoom')) return;
      const t = e.changedTouches[0], x = t.clientX - initial.clientX, y = t.clientY - initial.clientY;
      initial = null;
      if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) { if (e.cancelable) e.preventDefault(); fn(x < 0 ? 1 : -1); }
    }, { passive: false });
    el.addEventListener('touchcancel', () => { initial = null; });
  }

  /* ── 표지 슬라이드 ─────────────────────────────────────── */
  covers.forEach((w, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', w.title + ' 표지 선택');
    b.innerHTML = '<img alt="" draggable="false">';
    b.firstChild.src = w.src;
    b.onclick = () => setSlide(i);
    $('.thumbs').append(b);
  });

  function setSlide(i) {
    slide = (i + covers.length) % covers.length;
    const w = covers[slide], pic = $('#cover'), [a, b] = w.title.split(' ');
    pic.src = w.src; pic.alt = w.alt || '';
    for (const k of ['tint', 'focus', 'phone']) if (w[k]) feature.style.setProperty('--' + k, w[k]);
    $('h1').innerHTML = esc(a) + '<br><em>' + esc(b) + '</em>';
    $('.line').textContent = w.line;
    $('.counter b').textContent = num(slide + 1);
    $('.counter span').style.setProperty('--slide', slide * 100 + '%');
    $$('.thumbs button').forEach((el, n) => el.setAttribute('aria-current', n === slide));
    $('.read').setAttribute('aria-label', w.title + ' 화보 감상하기');
    animate(pic);
  }
  function changeCover(d) { setSlide(slide + d); }
  $('.feature .next').onclick = () => changeCover(1);
  $('.feature .prev').onclick = () => changeCover(-1);
  swipe(feature, changeCover);
  $('.read').onclick = () => {
    const photosOnly = works.filter(w => w.kind === 'photo');
    openViewer(covers[slide].id, [...covers, ...photosOnly.filter(w => !covers.includes(w))]);
  };

  /* ── 보관함(localStorage) ─────────────────────────────── */
  function press(el, id) {
    const on = liked.has(id); el.setAttribute('aria-pressed', on);
    el.setAttribute('aria-label', byId(id).title + (on ? ' 보관함에서 삭제' : ' 보관함에 추가'));
  }
  function toggleLike(id) {
    const remove = liked.has(id);
    if (remove) liked.delete(id); else liked.add(id);
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...liked])); persistent = true; } catch (e) { persistent = false; }
    if (viewer.open) press($('.like'), id);
    else notice(remove ? '보관함에서 삭제했습니다.' : persistent ? '보관함에 추가했습니다.' : '현재 탭에서만 보관됩니다.');
    if (savedOnly) render(); else { const heart = $('[data-id="' + id + '"] .heart'); if (heart) press(heart, id); updateCount(); }
  }
  function updateCount() {
    $('.saved span').textContent = liked.size;
    $('.saved').classList.toggle('on', liked.size > 0);
    $('.hint').textContent = persistent ? '보관한 화보는 이 브라우저에만 기록됩니다.' : '브라우저 저장소가 꺼져 있어 현재 탭에서만 보관됩니다.';
  }

  /* ── 18+ 연령 확인 ─────────────────────────────────────── */
  function askAge(action) {
    agePending = action || null;
    if (ageDialog.open) return;
    ageDialog.showModal();
    $('#age-no').focus({ preventScroll: true });
  }
  $('#age-yes').onclick = () => {
    ageVerified = true;
    try { localStorage.setItem(AGE_KEY, '1'); } catch (e) { /* storage off */ }
    const act = agePending; agePending = null;
    ageDialog.close();
    if (act) act(); else { savedOnly = false; filter = AGE; render(); }
  };
  $('#age-no').onclick = () => { agePending = null; ageDialog.close(); };
  ageDialog.addEventListener('close', () => { agePending = null; });

  /* ── 분류 필터 · 그리드 ───────────────────────────────── */
  groups.forEach((label, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.onclick = () => selectFilter(i);
    $('.filters').append(b);
  });

  function selectFilter(i) {
    if (i === AGE && !ageVerified) {
      askAge(() => { savedOnly = false; filter = AGE; render(); });
      return;
    }
    savedOnly = false; filter = i; render();
  }

  function seriesPlates(key) { return works.filter(w => w.series === key && w.kind === 'plate'); }
  function cardPool() { return works.filter(w => w.kind !== 'plate'); }
  function publicCards() { return cardPool().filter(w => w.group !== AGE); }

  function render() {
    let pool;
    if (savedOnly) pool = works.filter(w => liked.has(w.id) && (ageVerified || w.group !== AGE));
    else if (filter === AGE) pool = cardPool().filter(w => w.group === AGE);
    else if (filter === 0) pool = publicCards();
    else pool = publicCards().filter(w => w.group === filter);
    visible = pool;

    $('.shelf h2').innerHTML = (savedOnly ? '내 보관함' : '화보 컬렉션') + ' <sup>' + visible.length + '</sup>';
    $$('.filters button').forEach((b, i) => {
      b.hidden = savedOnly && i > 0;
      b.textContent = savedOnly ? '전체 화보 보기' : groups[i];
      b.setAttribute('aria-pressed', String(!savedOnly && i === filter));
      b.onclick = () => { if (savedOnly) { savedOnly = false; filter = 0; render(); } else selectFilter(i); };
    });
    $('.empty').hidden = !!visible.length;
    $('.hint').hidden = !savedOnly || !visible.length;
    lockBanner.hidden = savedOnly || filter !== AGE;
    grid.replaceChildren();

    for (const w of visible) {
      const article = document.createElement('article');
      article.dataset.id = w.id;
      const locked = !!w.locked;
      if (locked) article.classList.add('locked');
      const badge = w.badge ? '<span class="badge">' + esc(w.badge) + '</span>' : '';
      const lockBits = locked ? '<span class="lock-veil" aria-hidden="true"><svg><use href="#lock"/></svg></span><span class="lock-badge"><svg aria-hidden="true"><use href="#lock"/></svg>결제 후 열람</span>' : '';
      const category = w.category || groups[w.group];
      article.innerHTML = '<button class="card' + (locked ? ' locked' : '') + '" aria-label="' + esc(w.title + (locked ? ' — 결제 후 열람' : '')) + '"><span class="tile">' + badge + '<img loading="lazy" alt="">' + lockBits + '</span><span class="caption">' + esc(w.title) + icon('arrow') + '</span><span class="category">' + esc(category) + '</span></button><button class="heart">' + icon('heart') + '</button>';
      const img = article.querySelector('img');
      img.src = w.src; img.alt = w.alt || '';
      article.querySelector('.card').onclick = () => openCard(w);
      const heart = article.querySelector('.heart');
      press(heart, w.id);
      heart.onclick = () => toggleLike(w.id);
      grid.append(article);
    }
    updateCount();
  }

  function gallery(saved) {
    filter = 0; savedOnly = saved; render();
    $('#collection').scrollIntoView({ block: 'start' });
  }
  $('.saved').onclick = () => gallery(true);
  $('nav a[href="#collection"]').onclick = e => { e.preventDefault(); gallery(false); };
  $$('.browse').forEach(b => { b.onclick = () => { if (info.open) info.close(); gallery(false); }; });
  $('.about').onclick = () => info.showModal();

  /* ── 모바일 메뉴 ───────────────────────────────────────── */
  function nav(open) {
    $('nav').classList.toggle('open', open);
    $('.mobile').setAttribute('aria-expanded', open);
    $('.mobile').setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    $('.mobile path').setAttribute('d', open ? 'M4 4l16 16M4 20L20 4' : 'M2 7h20M2 17h20');
  }
  $('.mobile').onclick = () => nav(!$('nav').classList.contains('open'));
  document.addEventListener('click', e => { if (!e.target.closest('.mobile')) nav(false); });

  /* ── 뷰어 ─────────────────────────────────────────────── */
  function zoom(on) {
    frame.classList.toggle('zoom', on);
    $('.magnify').innerHTML = icon(on ? 'minus' : 'zoom');
    $('.magnify').setAttribute('aria-label', on ? '축소' : '확대');
    $('.magnify').title = on ? '축소' : '확대';
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2; frame.scrollTop = 0;
    if (on) play(false);
  }
  function play(on) {
    clearInterval(interval); interval = on ? setInterval(() => step(1), 4500) : null;
    $('.auto').innerHTML = icon(on ? 'pause' : 'play');
    $('.auto').title = on ? '자동 넘김 멈춤' : '자동 넘김 시작'; $('.auto').setAttribute('aria-label', $('.auto').title);
    if (on) zoom(false);
  }

  function linkBtn(item, cls, kind) {
    const price = item.price ? ' · ' + item.price : '';
    return '<a class="' + cls + '" href="' + esc(item.url) + '" target="_blank" rel="noopener" aria-label="' + esc(kind + ' ' + item.label + price + ' (새 창)') + '">' + esc(item.label) + '</a>';
  }
  function renderShop(w) {
    const s = w.series ? stores[w.series] : null;
    if (!s) { shopBox.hidden = true; shopBox.replaceChildren(); return; }
    shopBox.hidden = false;
    const main = (s.main || []).map((it, i) => linkBtn(it, i === 0 ? 'buy primary' : 'buy', '전체 화보 구매하기 —')).join('');
    const free = (s.free || []).length ? '<span class="shop-label">무료 샘플</span>' + s.free.map(it => linkBtn(it, 'buy free', '무료 샘플 —')).join('') : '';
    const blog = s.blog ? '<a class="shop-link" href="' + esc(s.blog.url) + '" target="_blank" rel="noopener">' + esc(s.blog.label || '블로그에서 보기') + ' ↗</a>' : '';
    shopBox.innerHTML =
      '<div class="shop-title"><b>STORE</b> 전체 화보 구매하기 <span>· ' + esc(s.code) + ' ' + esc(s.title) + ' — ' + esc(s.note || '') + '</span></div>' +
      '<div class="shop-buttons">' + main + free + blog + '</div>';
  }

  function show() {
    const w = queue[at]; zoom(false);
    const img = $('.frame img');
    img.src = w.src; img.alt = w.alt || ''; $('#name').textContent = w.title;
    $('.detail').textContent = w.line || ''; $('.count').textContent = num(at + 1) + ' / ' + num(queue.length);
    press($('.like'), w.id);
    $$('.bottom button,.auto').forEach(b => { b.disabled = queue.length < 2; });
    renderShop(w);
    animate(img);
  }
  function openViewer(id, list) {
    if (!list || !list.length) return;
    queue = list.slice(); at = queue.findIndex(w => w.id === id);
    if (at < 0) at = 0;
    show(); viewer.showModal(); $('#viewer .exit').focus({ preventScroll: true });
  }
  function step(d) {
    if (queue.length < 2) return;
    at = (at + d + queue.length) % queue.length; show();
  }
  /* ── 유료 잠금 스페셜 — 결제 안내 모달 ─────────────────── */
  function payLinks(w) {
    const s = stores[w.storeKey] || null;
    const find = key => (s && (s.main || []).find(x => x.id === key)) || null;
    const g = find('gumroad'), k = find('kofi');
    return { store: s, gumroad: (g && g.url) || PAY_FALLBACK.gumroad, kofi: (k && k.url) || PAY_FALLBACK.kofi };
  }
  function openPaywall(w) {
    const links = payLinks(w), s = links.store;
    const img = $('#pay-img');
    img.src = w.src; img.alt = w.alt || '';
    $('#pay-title').textContent = w.title;
    const series = s ? s.code + ' — ' + s.title : (w.category || '18+ 스페셜');
    const detail = w.category && /Plate/.test(w.category) ? w.category.replace(/^18\+ 스페셜 · /, '') : '';
    $('#pay-series').textContent = detail ? series + ' · ' + detail : series;
    $('#pay-price').innerHTML = '<b>' + esc(w.priceLabel || '$1.50 – $7.99') + '</b><span>단품 $1.50 · 세트 할인</span>';
    const g = $('#pay-gumroad'), k = $('#pay-kofi');
    g.href = links.gumroad; g.setAttribute('aria-label', 'Gumroad\uc5d0\uc11c \uacb0\uc81c\u00b7\ub2e4\uc6b4\ub85c\ub4dc (\uc0c8 \ucc3d)');
    k.href = links.kofi; k.setAttribute('aria-label', 'Ko-fi\uc5d0\uc11c \uacb0\uc81c\u00b7\ub2e4\uc6b4\ub85c\ub4dc (\uc0c8 \ucc3d)');
    paywall.showModal();
    $('#pay-close').focus({ preventScroll: true });
  }
  $('#pay-close').onclick = () => paywall.close();

  function openCard(w) {
    if (w.locked) {
      if (!ageVerified) { askAge(() => openPaywall(w)); return; }
      openPaywall(w); return;
    }
    if (w.kind === 'series') {
      const list = (w.plates || []).map(byId).filter(Boolean);
      if (list.length) openViewer(list[0].id, list);
    } else if (w.kind === 'plate') {
      openViewer(w.id, seriesPlates(w.series));
    } else if (w.kind === 'special') {
      if (!ageVerified) { askAge(() => openViewer(w.id, [w])); return; }
      openViewer(w.id, [w]);
    } else {
      const list = visible.filter(x => x.kind === 'photo' || (x.kind === 'special' && ageVerified));
      openViewer(w.id, list.length ? list : [w]);
    }
  }

  $('.auto').onclick = () => play(!interval);
  $('.like').onclick = () => toggleLike(queue[at].id);
  $('.magnify').onclick = frame.onclick = () => zoom(!frame.classList.contains('zoom'));
  swipe(frame, step); $('#viewer .next').onclick = () => step(1); $('#viewer .prev').onclick = () => step(-1);
  $$('dialog').forEach(d => {
    d.querySelector('.exit').onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };
  });
  viewer.addEventListener('close', () => { play(false); zoom(false); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) play(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') nav(false);
    if (info.open || ageDialog.open || paywall.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const d = e.key === 'ArrowLeft' ? -1 : 1;
      if (viewer.open && !frame.classList.contains('zoom')) { e.preventDefault(); step(d); }
      else if (!viewer.open && feature.getBoundingClientRect().bottom > innerHeight * .4) { e.preventDefault(); changeCover(d); }
    }
  });

  setSlide(0); render();
})();
