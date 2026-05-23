'use strict';

/* ─────────────────────────────────────────────────
   Mock news data keyed by GNB tab name.
   Each item: { category, title, source, time,
                hot: bool, color: CSS colour string }
   `color` is used to generate the thumbnail gradient.
───────────────────────────────────────────────── */
const NEWS = {
  '뉴스': [
    { category:'정치',  title:'여야, 추경 협상 본격화…규모·용처 두고 이견 좁히나',                        source:'연합뉴스',   time:'5분 전',    hot:true,  color:'#667eea' },
    { category:'경제',  title:'한국은행, 기준금리 동결…"물가 안정세 지속 관찰 필요"',                      source:'한국경제',   time:'12분 전',   hot:false, color:'#764ba2' },
    { category:'사회',  title:'전국 미세먼지 비상저감조치 발령…수도권 오전까지 "나쁨"',                    source:'MBC뉴스',    time:'27분 전',   hot:false, color:'#f97316' },
    { category:'국제',  title:'G7 정상회의 개막…AI 규제·무역 갈등 의제 주목',                             source:'KBS뉴스',    time:'44분 전',   hot:false, color:'#0ea5e9' },
    { category:'과학',  title:'NASA, 화성 탐사 로버가 포착한 새로운 암석층 공개',                          source:'SBS뉴스',    time:'1시간 전',  hot:false, color:'#6366f1' },
    { category:'지역',  title:'서울시, 한강 수변 공원 대규모 리모델링 계획 발표',                          source:'서울신문',   time:'2시간 전',  hot:false, color:'#22c55e' },
  ],
  '연예': [
    { category:'음악',  title:'아이유, 신보 발매 첫날 음원 차트 전 부문 석권',                            source:'스타뉴스',   time:'8분 전',    hot:true,  color:'#ec4899' },
    { category:'드라마',title:'넷플릭스 한국 드라마, 글로벌 비영어권 1위…"역대급 흥행"',                   source:'뉴시스',     time:'22분 전',   hot:false, color:'#8b5cf6' },
    { category:'영화',  title:'봉준호 감독 신작, 칸 국제영화제 황금종려상 수상',                           source:'씨네21',     time:'35분 전',   hot:false, color:'#f59e0b' },
    { category:'방송',  title:'인기 예능 프로그램, 시청률 20% 돌파…"레전드 방영분"',                       source:'OSEN',       time:'1시간 전',  hot:false, color:'#14b8a6' },
    { category:'음악',  title:'BTS, 완전체 컴백 공식 확인…팬들 기대감 폭발',                               source:'마이데일리', time:'1시간 30분 전', hot:false, color:'#3b82f6' },
    { category:'공연',  title:'블랙핑크 월드투어 서울 공연, 티켓 오픈 1분 만에 매진',                     source:'텐아시아',   time:'2시간 전',  hot:false, color:'#f43f5e' },
  ],
  '스포츠': [
    { category:'축구',     title:'손흥민, 챔피언스리그 결승 골 폭발…"환상적인 플레이"',                    source:'스포츠조선', time:'10분 전',   hot:true,  color:'#16a34a' },
    { category:'야구',     title:'KBO 리그, 오늘 전 경기 우천 취소…내일 더블헤더 예정',                    source:'스포츠서울', time:'30분 전',   hot:false, color:'#2563eb' },
    { category:'농구',     title:'현대모비스, NBA 드래프트 1순위 지명 협약 체결 추진',                      source:'SPOTV',      time:'45분 전',   hot:false, color:'#dc2626' },
    { category:'골프',     title:'김주형, US 오픈 최종 라운드서 역전 우승…한국 남자 골프 새 역사',          source:'골프조선',   time:'1시간 전',  hot:false, color:'#65a30d' },
    { category:'배구',     title:'대한민국 여자 배구 대표팀, 올림픽 최종 예선 진출 확정',                   source:'스포츠월드', time:'2시간 전',  hot:false, color:'#7c3aed' },
    { category:'e스포츠',  title:'T1, 세계대회 16강에서 역대급 역전승…"또 한 번의 기적"',                   source:'게임조선',   time:'3시간 전',  hot:false, color:'#d97706' },
  ],
  '쇼핑': [
    { category:'패션',    title:'올 여름 트렌드 키워드는 "코발트 블루"…브랜드들 앞다퉈 출시',              source:'패션포스트', time:'15분 전',   hot:false, color:'#1d4ed8' },
    { category:'가전',    title:'삼성 신형 OLED TV, 역대 최고 화질 기록…사전 예약 폭주',                   source:'디지털타임스',time:'40분 전',  hot:true,  color:'#374151' },
    { category:'식품',    title:'편의점 신상 콜라보 아이스크림, 출시 하루 만에 품절 대란',                  source:'식품음료신문',time:'1시간 전', hot:false, color:'#b45309' },
    { category:'뷰티',    title:'국내 화장품 브랜드, 유럽 세포라 입점 확대…K뷰티 열풍',                    source:'데일리코스메틱',time:'1시간 30분 전', hot:false, color:'#be185d' },
    { category:'가구',    title:'미니멀 인테리어 열풍…원목 소파 판매량 전년 대비 300% 급증',               source:'리빙TV',     time:'2시간 전',  hot:false, color:'#92400e' },
    { category:'자동차',  title:'현대차 전기차 신모델, 1회 충전 600km 주행…사전예약 돌풍',                  source:'오토뉴스',   time:'3시간 전',  hot:false, color:'#1e40af' },
  ],
  '라이프': [
    { category:'건강',    title:'매일 30분 걷기, 심혈관 질환 위험 40% 낮춰준다는 연구 결과',               source:'헬스조선',   time:'20분 전',   hot:false, color:'#16a34a' },
    { category:'음식',    title:'제철 맞은 제주 은갈치, 올해는 유난히 풍어…시장 가격도 안정',              source:'맛있는TV',   time:'50분 전',   hot:false, color:'#ea580c' },
    { category:'여행',    title:'여름 휴가 선호지 1위는 제주도…항공권 예약률 전년 대비 25% 증가',           source:'트래블조선', time:'1시간 전',  hot:true,  color:'#06b6d4' },
    { category:'교육',    title:'2027 수능 개편안 공청회…"선택과목 폐지 논의"',                             source:'에듀동아',   time:'1시간 20분 전', hot:false, color:'#7c3aed' },
    { category:'반려동물',title:'고양이와 함께하는 명상, 스트레스 지수 크게 낮춘다',                        source:'펫저널',     time:'2시간 전',  hot:false, color:'#f59e0b' },
    { category:'환경',    title:'제로웨이스트 실천 가구 증가…생활 속 플라스틱 사용 30% 감소',              source:'그린포스트', time:'3시간 전',  hot:false, color:'#15803d' },
  ],
  '웹툰': [
    { category:'판타지',  title:'"나 혼자만 레벨업" 시즌3 연재 시작…첫화부터 조회수 500만 돌파',           source:'네이버웹툰', time:'7분 전',    hot:true,  color:'#7c3aed' },
    { category:'로맨스',  title:'인기 로맨스 웹툰, 드라마 제작 확정…주연 배우 누구?',                      source:'웹툰인사이트',time:'25분 전',  hot:false, color:'#ec4899' },
    { category:'액션',    title:'신인 작가 데뷔작, 독자 별점 9.9점…"10년에 한 번 나올 작품"',              source:'네이버웹툰', time:'1시간 전',  hot:false, color:'#dc2626' },
    { category:'일상',    title:'일상툰의 끝판왕, 누적 구독자 1000만 돌파…작가 인터뷰 공개',               source:'카카오웹툰', time:'2시간 전',  hot:false, color:'#f59e0b' },
    { category:'스릴러',  title:'실화를 바탕으로 한 스릴러 웹툰, 완결 발표에 독자들 아쉬움',               source:'네이버웹툰', time:'3시간 전',  hot:false, color:'#374151' },
    { category:'무협',    title:'한국 무협 웹툰 해외 정식 연재 시작…17개국 동시 서비스',                   source:'레진코믹스', time:'4시간 전',  hot:false, color:'#b45309' },
  ],
  'TV': [
    { category:'예능',    title:'무한도전 부활설?…"PD와 멤버들 비밀 회동" 목격담 화제',                    source:'MBC',        time:'3분 전',    hot:true,  color:'#2563eb' },
    { category:'드라마',  title:'"사랑의 불시착2" 촬영 시작…남북한 로맨스 다시 온다',                     source:'tvN',        time:'18분 전',   hot:false, color:'#db2777' },
    { category:'다큐',    title:'KBS 창사 특집 다큐, 한반도 야생동물 30년 기록 공개',                      source:'KBS',        time:'42분 전',   hot:false, color:'#0f766e' },
    { category:'뉴스',    title:'종합편성채널 시청률 4강 체제 굳히기…각 채널 전략은?',                     source:'JTBC',       time:'1시간 전',  hot:false, color:'#6366f1' },
    { category:'오디션',  title:'K팝 서바이벌 프로그램 시즌4, 역대 최다 지원자 기록',                      source:'Mnet',       time:'2시간 전',  hot:false, color:'#f97316' },
    { category:'스포츠',  title:'프리미어리그 중계권 입찰 결과 발표…국내 방영 어디서?',                    source:'SPOTV',      time:'3시간 전',  hot:false, color:'#7c3aed' },
  ],
  '뮤직': [
    { category:'K-POP',  title:'뉴진스, 새 앨범 "Attention 2" 발매…글로벌 팬들 열광',                     source:'빌보드코리아',time:'12분 전',  hot:true,  color:'#8b5cf6' },
    { category:'국내',    title:'멜론 연간 차트 중간 집계…아이유·방탄소년단 상위권 유지',                  source:'뮤직뱅크',   time:'35분 전',   hot:false, color:'#f43f5e' },
    { category:'해외',    title:'테일러 스위프트 내한 공연 확정…"2026년 5월 서울 잠실"',                   source:'빌보드코리아',time:'1시간 전', hot:false, color:'#7c3aed' },
    { category:'공연',    title:'지드래곤 단독 콘서트, 전석 매진…암표 가격 100만원 돌파',                  source:'스타뉴스',   time:'1시간 30분 전', hot:false, color:'#1a1a2e' },
    { category:'클래식',  title:'조성진, 쇼팽 콩쿠르 2연패…세계 음악계 극찬 쏟아져',                      source:'클래식코리아',time:'2시간 전', hot:false, color:'#c2410c' },
    { category:'인디',    title:'인디밴드 "새소년", 해외 페스티벌 헤드라이너 확정…K인디 위상↑',           source:'인디포스트', time:'4시간 전',  hot:false, color:'#059669' },
  ],
};

/* ─────────────────────────────────────────────────
   Render cards for the given tab name
───────────────────────────────────────────────── */
function renderCards(tab) {
  const grid = document.getElementById('newsGrid');
  const items = NEWS[tab] ?? [];

  // Build fragment to minimise reflows
  const frag = document.createDocumentFragment();

  items.forEach((item) => {
    const card = el('article', 'news-card', { tabindex: '0', role: 'article' });

    // Thumbnail
    const thumb = el('div', 'news-card__thumb');
    const ph    = el('div', 'news-card__thumb-placeholder');
    ph.style.background = `linear-gradient(135deg, ${item.color}ee 0%, ${item.color}77 100%)`;
    thumb.appendChild(ph);

    // Body
    const body     = el('div',  'news-card__body');
    const category = el('span', 'news-card__category');
    const title    = el('h3',   'news-card__title');
    const meta     = el('div',  'news-card__meta');
    const source   = el('span', 'news-card__source');
    const time     = el('span', 'news-card__time');

    category.textContent = item.category;
    title.textContent    = item.title;
    source.textContent   = item.source;
    time.textContent     = item.time;

    meta.append(source, time);

    if (item.hot) {
      const hot = el('span', 'news-card__hot');
      hot.textContent = 'HOT';
      meta.appendChild(hot);
    }

    body.append(category, title, meta);
    card.append(thumb, body);
    frag.appendChild(card);
  });

  grid.replaceChildren(frag);
}

/* ─────────────────────────────────────────────────
   GNB tab switching
   Single delegated click listener on #gnbList
───────────────────────────────────────────────── */
function initTabs() {
  const gnbList = document.getElementById('gnbList');

  gnbList.addEventListener('click', (e) => {
    const btn = e.target.closest('.gnb__item');
    if (!btn) return;

    gnbList.querySelectorAll('.gnb__item').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    renderCards(btn.dataset.tab);

    // On mobile, scroll grid into view after switching tabs
    if (window.innerWidth < 640) {
      document.getElementById('newsGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

/* ─────────────────────────────────────────────────
   Dark-mode toggle
   Theme persisted in localStorage; falls back to
   prefers-color-scheme on first visit.
───────────────────────────────────────────────── */
function initDarkMode() {
  const html   = document.documentElement;
  const toggle = document.getElementById('darkToggle');

  const saved = localStorage.getItem('theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

/* ─────────────────────────────────────────────────
   Search — submits to real Naver search in new tab
───────────────────────────────────────────────── */
function initSearch() {
  document.getElementById('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();
    if (q) {
      window.open(
        `https://search.naver.com/search.naver?query=${encodeURIComponent(q)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  });
}

/* ─────────────────────────────────────────────────
   Tiny helper: document.createElement + className + attrs
───────────────────────────────────────────────── */
function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/* ─────────────────────────────────────────────────
   Bootstrap
───────────────────────────────────────────────── */
(function init() {
  renderCards('뉴스');
  initTabs();
  initDarkMode();
  initSearch();
}());
