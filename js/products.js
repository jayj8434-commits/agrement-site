/* =========================================================
   아그레망 제품 데이터
   출처: 스마트스토어 상품목록 다운로드 (Product_20261208_202538.csv)
   - price: 판매가, sale: 할인가 (CSV 그대로)
   - sizes: 상품명에 적힌 사이즈 (사이즈별 가격은 CSV에 없음 → 구매 페이지에서 선택)
   - photos가 빈 제품은 사이트에 표시되지 않음 (사진 넣으면 자동 노출)
   ========================================================= */

const STORE = {
  // ⚠ 사장님 확인 필요: 상세페이지 스킬에 적힌 스토어 주소
  base: 'https://smartstore.naver.com/agrementj',
  productUrl: (no) => no ? `https://smartstore.naver.com/agrementj/products/${no}` : 'https://smartstore.naver.com/agrementj',
};

const COMPANY = {
  name: '아그레망',
  en: 'AGREMENT',
  slogan: '자연 그대로의 순수함, 정직한 만듦새.',
  tel: '010-4540-8434',
  email: 'jay1450@naver.com',
  // 도매 상담 채팅 주소 (카카오톡 오픈채팅, 예: 'https://open.kakao.com/o/sXXXXXX'). 비어 있으면 전화 안내로 대체
  chatUrl: 'https://open.kakao.com/o/sWUiDmjc',
  chatName: '카카오톡 오픈채팅',
  address: '서울 노원구 동일로173가길 68 1층',
  subway: '태릉입구역(6·7호선) 1번 출구에서 걸어서 5분',
  hours: [
    ['평일', '10:00 – 19:00'],
    ['토요일', '10:00 – 15:00'],
    ['일요일', '예약제 운영'],
  ],
};

/* 이불커버·이불솜 공통 크기 (가로×세로 cm) — 사장님 확인 2026-12-08
   콩섬유 차렵이불·패드·베개솜·베개커버는 상품명에 적힌 사이즈 그대로라 해당 없음
   '킹'으로 적혀 있던 사이즈는 라지킹(LK)으로 통일 — 사장님 확인 */
const DUVET_DIMS = { S: '150×200', SS: '160×210', Q: '200×230', LK: '220×240' };

/* 추가옵션 (스마트스토어와 동일) — 사장님 확인 2026-12-08: 이불커버(홑이불)에 솜부착 80,000원 */
const ADDON_FILL = [{ name: '솜부착', price: 80000, desc: '뒷판에 솜을 붙여 한 장으로 사계절 덮습니다. 지퍼는 그대로 있어, 겨울에는 이불솜을 따로 구매해 안에 더 넣어 쓸 수 있습니다.' }];
/* 이불커버(홑이불) 끈 위치 맞춤 안내 — 상세페이지와 같은 문구 (2026-12-10) */
const TIES_NOTE = '이불솜을 고정하는 끈 위치는 따로 연락 주시면 원하시는 위치에 모두 맞춰 달아 드립니다.';

const CATEGORIES = [
  { id: 'cover', name: '이불 베개커버 세트' },
  { id: 'quilt', name: '차렵이불' },
  { id: 'filling', name: '이불솜 · 베개솜' },
  { id: 'pad', name: '침대패드' },
  { id: 'pillow', name: '베개커버' },
];

const PRODUCTS = [
  {
    // 신상품 — 스마트스토어 캡처 확인 2026-12-11 (가격·옵션·무료배송)
    id: 'jacquard-stripe',
    no: '13940970754',
    cat: 'cover',
    addons: ADDON_FILL,
    ties: true,
    name: '순면 블랙 자카드 스트라이프 거즈면 이불 베개커버 세트',
    fullName: '아그레망 순면 블랙 자카드 스트라이프 거즈면 이불커버 베개커버 세트 싱글 슈퍼싱글 퀸 킹',
    material: '면 100% 거즈면 자카드',
    price: 220000, // 정가: 화면에 안 쓰임 (스토어 정가 변경 시 맞출 것)
    sale: 150000, // S 가격 (사장님 지정 2026-12-11)
    sizes: ['S', 'SS', 'Q', 'LK'],
    // 사장님 지정 가격 (2026-12-11, 스토어도 사장님이 같은 값으로 수정)
    sizePrices: { S: 150000, SS: 170000, Q: 190000, LK: 210000 },
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    // 베개커버 사이즈·형태 선택, 추가 금액 없음 (사장님 확인 2026-12-10)
    specs: [['베개커버', '50×70 · 40×60 사이즈와 지퍼형 · 자루형 선택, 추가 금액 없음']],
    dims: DUVET_DIMS,
    shipping: '무료배송',
    registered: '2026-12-11',
    photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `images/jacquard-cover-${n}.jpg`),
    hover: 'images/jacquard-cover-2.jpg',
    intro: '크림빛 거즈면에 블랙 줄과 실로 짠 자카드 줄을 넣은 이불 베개커버 세트입니다. 아그레망이 직접 디자인한 원단이라 아그레망에서만 만나실 수 있습니다.',
  },
  {
    // 신상품 — 신제품\워싱면_카키스트라이프_이불커버세트 기획안 기준 (가격·옵션 사장님 확정 2026-12-15)
    // ⚠ 스토어 상품번호 받으면 no에 넣기. 비어 있는 동안 구매하기 버튼은 스토어 첫 화면으로 연결됨
    id: 'khaki-stripe',
    no: '',
    cat: 'cover',
    addons: ADDON_FILL,
    ties: true,
    name: '순면 60수 워싱면 카키 스트라이프 이불 베개커버 세트',
    fullName: '아그레망 순면 60수 워싱면 카키 스트라이프 이불커버 베개커버 세트 싱글 슈퍼싱글 퀸 킹',
    material: '순면 60수 워싱면',
    price: 110000,
    sale: 110000,
    sizes: ['S', 'SS', 'Q', 'LK'],
    sizePrices: { S: 110000, SS: 120000, Q: 140000, LK: 160000 },
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    // 파이핑 때문에 베개커버는 지퍼형만 (12/15)
    specs: [['마감', '회색 파이핑'], ['베개커버', '지퍼형, 50×70 · 40×60 중 선택 (추가 금액 없음)']],
    dims: DUVET_DIMS,
    shipping: '무료배송', // 피치핑크 상품 복사 등록 기준
    registered: '2026-12-15',
    photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `images/khaki-stripe-${n}.jpg`),
    hover: 'images/khaki-stripe-2.jpg',
    intro: '아이보리 바탕에 은은한 카키 줄을 넣고 가장자리를 회색 파이핑으로 마감한 워싱면 이불 베개커버 세트입니다. 줄무늬와 파이핑 모두 아그레망이 직접 디자인해 아그레망에서만 만나실 수 있습니다.',
  },
  {
    id: 'tencel-cover',
    no: '10752367230',
    cat: 'cover',
    // 텐셀 홑이불만: 쌍침 두 줄 마감이 솜부착 시 없어짐 (사장님 확인 2026-12-08)
    addons: [{ ...ADDON_FILL[0], warn: '솜부착을 고르시면 가장자리 쌍침(두 줄 박음질) 마감이 없어집니다.' }],
    ties: true,
    name: '텐셀 100% 워싱 이불 베개커버 세트',
    fullName: '아그레망 텐셀 100% 워싱 이불커버 베개커버 세트 사계절 호텔침구 싱글 슈퍼싱글 퀸 킹',
    material: '텐셀 100%',
    price: 220000,
    sale: 200000,
    sizes: ['S', 'SS', 'Q', 'LK'],
    // 사이즈별 가격: 스마트스토어 옵션 캡처 (S 기준 + SS 1만 / Q 5만 / LK 10만, 사장님 확인 2026-12-08)
    sizePrices: { S: 200000, SS: 210000, Q: 250000, LK: 300000 },
    // 세트 구성 (사장님 확인 2026-12-08, 1·2번과 동일)
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    dims: DUVET_DIMS,
    shipping: '무료배송',
    registered: '2024-08-17',
    photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `images/tencel-cover-${n}.jpg`),
    hover: 'images/tencel-cover-6.jpg',
    intro: '텐셀 100% 원단을 워싱 가공한 이불커버·베개커버 세트입니다. 사계절 쓰는 호텔식 침구입니다.',
  },
  {
    id: 'cotton-peach',
    no: '13893515653',
    cat: 'cover',
    addons: ADDON_FILL,
    ties: true,
    name: '순면 60수 워싱면 이불 베개커버 세트 피치핑크',
    fullName: '아그레망 순면 60수 워싱면 피치 핑크 호텔 이불커버 베개커버 세트 싱글 슈퍼싱글 퀸 킹',
    material: '순면 60수 워싱면',
    price: 100000,
    sale: 90000,
    sizes: ['S', 'SS', 'Q', 'LK'], // 싱글: 사장님 요청으로 추가(2026-12-08), 싱글 90,000원
    // 사이즈별 가격 (사장님 확인 2026-12-08, 1번 줄무늬와 동일)
    sizePrices: { S: 90000, SS: 100000, Q: 120000, LK: 140000 },
    // 세트 구성: 사이즈별 베개커버 장수 (사장님 확인 2026-12-08)
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    // 베개커버 지퍼형·자루형 선택: 피치핑크만 해당 (스토어 추가옵션 캡처 확인 2026-12-09)
    specs: [['베개커버 형태', '지퍼형 · 자루형 선택 (40×60 · 50×70), 추가 금액 없음']],
    dims: DUVET_DIMS,
    shipping: '무료배송',
    registered: '2026-11-24',
    // cotton-peach-2.jpg는 344px 저해상도라 제외
    photos: [1, 3, 4, 5, 6, 7, 8].map((n) => `images/cotton-peach-${n}.jpg`),
    hover: 'images/cotton-peach-3.jpg',
    intro: '순면 60수 원단을 미리 빨아 처음부터 부드러운 워싱면 이불 베개커버 세트입니다. 자연스러운 구김이 있습니다.',
  },
  {
    id: 'tencel-quilt',
    no: '10752377693',
    cat: 'quilt',
    name: '텐셀 100% 워싱 콩섬유 차렵이불',
    fullName: '아그레망 텐셀 100% 워싱 콩섬유 차렵이불 사계절 얇은 간절기 여름이불 슈퍼싱글 퀸',
    material: '겉감 텐셀 100% 워싱 · 충전재 콩섬유',
    price: 180000,
    sale: 160000,
    sizes: ['SS', 'Q'],
    // 스마트스토어 옵션 캡처 (SS 기준 + Q 2만, 2026-12-08)
    sizePrices: { SS: 160000, Q: 180000 },
    dims: { SS: '160×210', Q: '200×230' },
    shipping: '무료배송',
    registered: '2024-08-17',
    photos: [1, 2, 3, 4, 5, 6, 7].map((n) => `images/tencel-quilt-${n}.jpg`),
    hover: 'images/tencel-quilt-3.jpg',
    intro: '워싱 가공한 텐셀 100% 겉감에 콩섬유 충전재를 넣은 얇은 차렵이불입니다. 간절기·여름에 좋고, 난방되는 실내에서는 사계절 쓸 수 있습니다.',
  },

  {
    id: 'cotton-stripe',
    no: '13921035818',
    cat: 'cover',
    addons: ADDON_FILL,
    ties: true,
    name: '순면 60수 워싱면 블루 스트라이프 이불 베개커버 세트',
    fullName: '아그레망 순면 60수 워싱면 블루 스트라이프 이불커버 베개커버 세트 싱글 슈퍼싱글 퀸 킹',
    material: '순면 60수 워싱면',
    price: 100000,
    sale: 90000, // S 가격 = 90,000원 (사장님 확인 2026-12-08)
    sizes: ['S', 'SS', 'Q', 'LK'],
    // 사이즈별 가격 (사장님 확인 2026-12-08)
    sizePrices: { S: 90000, SS: 100000, Q: 120000, LK: 140000 },
    // 세트 구성: 사이즈별 베개커버 장수 (사장님 확인 2026-12-08)
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    dims: DUVET_DIMS,
    shipping: '무료배송',
    registered: '2026-12-03',
    photos: [1, 2, 3, 4, 5].map((n) => `images/cotton-stripe-${n}.jpg`),
    hover: 'images/cotton-stripe-3.jpg',
    intro: '순면 60수 원단에 블루 스트라이프를 넣고 미리 빨아 부드럽게 만든 워싱면 이불 베개커버 세트입니다. 국내 공장에서 직접 만듭니다.',
  },
  {
    id: 'cotton-80',
    no: '5447615953',
    cat: 'cover',
    addons: ADDON_FILL,
    ties: true,
    name: '순면 80수 사틴 이불 베개커버 세트',
    fullName: '아그레망 순면 80수 사틴 호텔침구 산후조리원 이불커버 베개커버 세트 싱글 슈퍼싱글 퀸 킹',
    material: '순면 80수 사틴',
    price: 150000,
    sale: 100000, // S 가격 (스토어 변경 2026-12-08)
    sizes: ['S', 'SS', 'Q', 'LK'],
    // 사이즈별 가격: 스마트스토어 옵션 캡처 (S 10만 기준 + SS 2만 / Q 4만 / LK 6만, 2026-12-08)
    sizePrices: { S: 100000, SS: 120000, Q: 140000, LK: 160000 },
    // 세트 구성 (사장님 확인 2026-12-08, 1번과 동일)
    setPillows: { S: 1, SS: 1, Q: 2, LK: 2 },
    dims: DUVET_DIMS,
    shipping: '5만원 이상 무료배송 · 미만 시 3,000원',
    registered: '2021-03-11',
    photos: [1, 2, 3, 4, 5].map((n) => `images/cotton-80-${n}.jpg`),
    hover: 'images/cotton-80-3.jpg',
    intro: '은은한 윤기가 있는 순면 80수 사틴 원단으로 만든 화이트 이불 베개커버 세트입니다. 호텔식 침구로 쓰입니다.',
  },
  {
    id: 'micro-duvet',
    no: '5833513680',
    cat: 'filling',
    name: '마이크로화이바 사계절 이불솜',
    fullName: '아그레망 마이크로화이바 사계절 이불솜 호텔식 이불속통 물세탁 싱글 슈퍼싱글 퀸 킹',
    material: '마이크로화이바',
    price: 140000,
    sale: 120000,
    sizes: ['S', 'SS', 'Q', 'LK'],
    // 스마트스토어 옵션 캡처 (S 기준 + SS 1만 / Q 3만 / LK 5만, 2026-12-08)
    sizePrices: { S: 120000, SS: 130000, Q: 150000, LK: 170000 },
    dims: DUVET_DIMS,
    shipping: '5만원 이상 무료배송 · 미만 시 3,000원',
    registered: '2021-09-02',
    photos: [1, 2, 3, 4, 5].map((n) => `images/micro-duvet-${n}.jpg`),
    hover: 'images/micro-duvet-3.jpg',
    intro: '사계절 쓰는 호텔식 마이크로화이바 이불솜(이불속통)입니다. 물세탁할 수 있습니다.',
  },
  {
    id: 'micro-pillow',
    no: '5306306572',
    cat: 'filling',
    name: '마이크로화이바 베개솜',
    fullName: '아그레망 마이크로화이바 베개솜 호텔식 베개속 물세탁 50x70 40x60',
    material: '마이크로화이바',
    price: 20000,
    sale: 18000,
    sizes: ['40×60', '50×70'],
    // 스마트스토어 옵션 캡처 (40×60 기준 + 50×70 2천, 2026-12-08)
    sizePrices: { '40×60': 18000, '50×70': 20000 },
    shipping: '5만원 이상 무료배송 · 미만 시 3,000원',
    registered: '2020-12-31',
    photos: [1, 2, 3, 4, 5, 6].map((n) => `images/micro-pillow-${n}.jpg`),
    hover: 'images/micro-pillow-6.jpg',
    intro: '호텔식 마이크로화이바 베개솜(베개속)입니다. 물세탁할 수 있습니다.',
  },
  {
    id: 'pad-8mm',
    no: '5076017342',
    cat: 'pad',
    name: '순면 80수 8mm 누빔 침대패드 화이트',
    fullName: '아그레망 순면 80수 8mm 누빔 침대패드 밴딩 모션베드 산후조리원 맞춤 슈퍼싱글 퀸 킹',
    material: '순면 80수 평직',
    price: 90000,
    sale: 70000,
    // 패드 크기 (사장님 확인 2026-12-08): K는 가로 160~200 중 선택, 세로 모두 210
    sizes: ['S', 'SS', 'Q', 'K'],
    // [사이즈, 크기, 가격] 가격: 스마트스토어 옵션 캡처 (110×210 기준 7만, 사장님 S 7만 확인 2026-12-08)
    sizeList: [
      ['S·SS', '110×210', 70000], ['Q', '150×210', 80000], // 110×210 = S·SS 겸용 (사장님 2026-12-08)
      ['K', '160×210', 95000], ['K', '170×210', 100000], ['K', '180×210', 105000], ['K', '190×210', 110000], ['K', '200×210', 115000],
    ],
    // 추가 안내 (사장님 확인 2026-12-08)
    specs: [['마감', '와이드 · 슬림 중 선택 (가격 동일) · 둘 다 모션베드 사용 가능, 양면 사용은 슬림만'], ['밴딩', '모든 사이즈 고무밴딩 포함']],
    dimsNote: '크기 (가로×세로, cm) · K는 가로 160~200cm 중 고르실 수 있습니다.',
    shipping: '5만원 이상 무료배송 · 미만 시 3,000원',
    registered: '2020-08-23',
    photos: [1, 2, 3, 4, 5].map((n) => `images/pad-8mm-${n}.jpg`),
    hover: 'images/pad-8mm-4.jpg',
    intro: '순면 80수 원단을 8mm 두께로 누빈 화이트 침대패드입니다. 고무밴딩 방식입니다.',
  },

  /* ---- 사진 대기 중 (제품사진 폴더에 사진을 넣으면 추가) ---- */
  {
    // 신상품 — 신제품\워싱면_베개커버_그레이네이비 기획안·상세페이지 기준 (사장님 확인 2026-12-10)
    // 기존 스토어 상품(5076009437)을 수정해서 올림 — 사장님 확인 2026-12-11
    id: 'pillowcase',
    no: '5076009437',
    cat: 'pillow',
    name: '순면 60수 워싱면 지퍼 베개커버 라이트그레이 · 네이비',
    fullName: '아그레망 순면 60수 워싱 지퍼 베개커버 50x70 40x60 라이트그레이 네이비',
    material: '순면 100% (60수 워싱면)',
    price: 20000,
    sale: 18000, // 가장 낮은 가격 (40×60)
    sizes: ['50×70', '40×60'],
    // 판매가 20,000원 = 50×70, 40×60은 -2,000원 (기획안, 사장님 확인 12/10)
    sizePrices: { '50×70': 20000, '40×60': 18000 },
    specs: [['컬러', '라이트그레이 · 네이비'], ['형태', '지퍼형'], ['구성', '베개커버 1장 (베개솜 별도)']],
    shipping: '5만원 이상 무료배송 · 미만 시 3,000원',
    registered: '2026-12-11',
    photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `images/pillowcase-${n}.jpg`),
    hover: 'images/pillowcase-3.jpg',
    intro: '피치핑크·블루 스트라이프 세트와 같은 순면 60수 워싱면으로 만든 지퍼 베개커버입니다. 미리 빨아 처음부터 부드럽고, 자연스러운 구김이 있습니다. 네이비는 처음 몇 번 세탁할 때 물이 빠질 수 있어 따로 세탁해 주세요.',
  },
  // 라지킹 80수 침대패드(5076043353)는 판매중지(스마트스토어 '전시중지')라 제외 — 사장님 확인 2026-12-08
];

/* 진열 순서: 신상품 먼저, 그다음 이 배열 순서 */
const ORDER = ['khaki-stripe', 'jacquard-stripe', 'pillowcase', 'cotton-stripe', 'cotton-peach', 'tencel-cover', 'tencel-quilt', 'cotton-80', 'micro-duvet', 'micro-pillow', 'pad-8mm'];
PRODUCTS.sort((a, b) => (ORDER.indexOf(a.id) + 1 || 99) - (ORDER.indexOf(b.id) + 1 || 99));

/* 화면에 보일 제품만 */
const VISIBLE = PRODUCTS.filter((p) => p.photos && p.photos.length && !p.pending);

/* 등록 30일 이내 = NEW (2026-12-08 기준 계산이 아니라 오늘 날짜 기준) */
function isNew(p) {
  return (Date.now() - new Date(p.registered).getTime()) / 864e5 <= 30;
}
