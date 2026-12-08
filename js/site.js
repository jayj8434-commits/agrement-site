/* 공통: 안내 띠 · 헤더 · 메가메뉴 · 모바일 메뉴 · 푸터 · 카드 */

const won = (n) => n.toLocaleString('ko-KR') + '원';
const qs = (k) => new URLSearchParams(location.search).get(k);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* 사진이 있는 카테고리만 메뉴에 노출 */
const LIVE_CATS = CATEGORIES.filter((c) => VISIBLE.some((p) => p.cat === c.id));

function header(active) {
  const cats = LIVE_CATS.map((c) => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join('');
  const mats = [...new Set(VISIBLE.map((p) => p.material).filter(Boolean))]
    .map((m) => `<li><a href="shop.html?m=${encodeURIComponent(m)}">${m}</a></li>`).join('');
  const pick = VISIBLE.slice(0, 2).map((p) => `
      <a href="product.html?id=${p.id}"><img src="${p.photos[0]}" alt="" loading="lazy">${esc(p.name)}</a>`).join('');
  const on = (k) => (active === k ? ' class="is-active"' : '');

  return `
  <div class="ann">
    <span>공장 직접 제작 · 사이즈 맞춤 가능</span>
    <span>서울 공릉동 직영 매장 · 평일 10–19시 · 토 10–15시</span>
    <span>산후조리원 · 숙박업 도매 문의 ${COMPANY.tel}</span>
  </div>
  <header class="hd" id="hd">
    <button class="menu-btn" aria-label="메뉴 열기" onclick="document.body.classList.toggle('menu-open')"></button>
    <a class="logo" href="index.html">AGREMENT</a>
    <nav class="nav" aria-label="주 메뉴">
      <a href="shop.html?new=1"${on('new')}>신상품</a>
      <div class="nav-item">
        <a href="shop.html"${on('shop')}>쇼핑</a>
        <div class="mega">
          <div><h4>카테고리</h4><ul><li><a href="shop.html">전체 보기</a></li>${cats}</ul></div>
          <div><h4>소재</h4><ul>${mats}</ul></div>
          <div><h4>아그레망</h4><ul>
            <li><a href="about.html">브랜드 이야기</a></li>
            <li><a href="about.html#store">매장 안내</a></li>
            <li><a href="wholesale.html">도매 문의</a></li>
            <li><a href="${STORE.base}" target="_blank" rel="noopener">스마트스토어</a></li>
          </ul></div>
          <div class="mega-img">${pick}</div>
        </div>
      </div>
      <a href="about.html"${on('about')}>브랜드</a>
      <a href="wholesale.html"${on('trade')}>도매 문의</a>
    </nav>
    <div class="hd-right">
      <a class="hide-m" href="tel:${COMPANY.tel}">${COMPANY.tel}</a>
      <a href="${STORE.base}" target="_blank" rel="noopener">스토어 ↗</a>
    </div>
  </header>
  <nav class="mnav" aria-label="모바일 메뉴">
    <a href="shop.html?new=1">신상품</a>
    <a href="shop.html">쇼핑</a>
    <div class="sub">${LIVE_CATS.map((c) => `<a href="shop.html?cat=${c.id}">${c.name}</a>`).join('')}</div>
    <a href="about.html">브랜드</a>
    <a href="wholesale.html">도매 문의</a>
    <a href="${STORE.base}" target="_blank" rel="noopener">스마트스토어 ↗</a>
  </nav>`;
}

function footer() {
  return `
  <footer class="ft">
    <div class="ft-cols">
      <div>
        <div class="ft-logo">AGREMENT</div>
        <p style="color:var(--sub)">${COMPANY.slogan}</p>
      </div>
      <div><h4>고객 안내</h4><ul>
        <li><a href="tel:${COMPANY.tel}">${COMPANY.tel}</a></li>
        <li><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
        ${COMPANY.hours.map(([d, t]) => `<li>${d} ${t}</li>`).join('')}
      </ul></div>
      <div><h4>아그레망</h4><ul>
        <li><a href="about.html">브랜드 이야기</a></li>
        <li><a href="about.html#store">매장 안내</a></li>
        <li><a href="wholesale.html">도매 문의</a></li>
      </ul></div>
      <div><h4>쇼핑</h4><ul>
        <li><a href="shop.html">전체 제품</a></li>
        <li><a href="${STORE.base}" target="_blank" rel="noopener">네이버 스마트스토어 ↗</a></li>
        <li><a href="https://jally7060.cafe24.com/myshop/order/list.html" target="_blank" rel="noopener">이전 홈페이지 주문 조회 ↗</a></li>
      </ul></div>
    </div>
    <div class="ft-biz">
      상호 아그레망 · 대표자 유병익 · 사업자등록번호 217-24-69414 · 통신판매업신고 2019-서울노원-0115호<br>
      업태 도소매 · 종목 포대침구 · 서울특별시 노원구 동일로173가길 68 (공릉동) 준빌딩 · 전화 ${COMPANY.tel} · ${COMPANY.email}
    </div>
    <div class="ft-bottom">
      <span>${COMPANY.address} · ${COMPANY.subway}</span>
      <span><a href="privacy.html">개인정보처리방침</a> · © ${new Date().getFullYear()} AGREMENT</span>
    </div>
  </footer>`;
}

function card(p) {
  const badge = isNew(p) ? '<span class="badge">NEW</span>' : '';
  const alt = p.hover && p.hover !== p.photos[0] ? `<img class="alt" src="${p.hover}" alt="" loading="lazy">` : '';
  const strike = p.price > p.sale ? `<s>${won(p.price)}</s>` : '';
  return `
  <a class="card fade" href="product.html?id=${p.id}">
    <div class="card-img">${badge}<img src="${p.photos[0]}" alt="${esc(p.name)}" loading="lazy">${alt}</div>
    <div class="card-txt"><span class="nm">${esc(p.name)}</span><span class="pr">${won(p.sale)}~${strike}</span></div>
  </a>`;
}

function mount(active) {
  document.body.insertAdjacentHTML('afterbegin', header(active));
  document.body.insertAdjacentHTML('beforeend', footer());
  const hd = document.getElementById('hd');
  const onScroll = () => hd.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  observeFade();
}

function observeFade() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.fade:not(.in)').forEach((el) => io.observe(el));
}
