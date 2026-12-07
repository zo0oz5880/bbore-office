/* ============================================================
   뽈이 비서실 · assets/app.js (v2)
   - Firebase Realtime Database(bbore-office)의 bbori-office 경로에
     tasks · minutes · notes · theme · motion · sponsors · reviews · bueop 를 함께 저장합니다.
   - 기존 tasks/minutes/notes/theme/motion 동작은 그대로 두고, 저장은 키 단위 update로
     바꿔 다른 노드를 지우지 않습니다.
   - 연결이 끊기면 이 브라우저(localStorage)에 먼저 저장했다가 다시 올립니다.
   ============================================================ */

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBtXUbHg9KQ0jdVPXYF7TBFgwkhBacgtMs',
  authDomain: 'bbore-office.firebaseapp.com',
  databaseURL: 'https://bbore-office-default-rtdb.firebaseio.com',
  projectId: 'bbore-office',
  storageBucket: 'bbore-office.firebasestorage.app',
  messagingSenderId: '230197918413'.replace('230197918413', '230117918413'),
  appId: '1:230117918413:web:cac0f33b322637f49c0b84'
};
const FIREBASE_PATH = 'bbori-office';
const STORAGE_KEY = 'bbori-office-v1';
const SYNC_KEYS = ['theme', 'motion', 'tasks', 'minutes', 'notes', 'sponsors', 'reviews', 'bueop', 'entries'];
const TABS = ['map', 'sponsor', 'review', 'entries', 'bueop', 'meeting', 'work', 'memo'];

const CATS = [
  { id: 'deal', emoji: '🛍️', name: '체험단 · 리뷰' },
  { id: 'publish', emoji: '✍️', name: '뽈로그 · 스레드 · 릴스' },
  { id: 'entry', emoji: '🎁', name: '핫딜헌터 · 응모' },
  { id: 'routine', emoji: '🌿', name: '일상 · 루틴' }
];

/* ---------- 시드 (2026-12-02 기준) ---------- */

const SEED = {
  theme: 'cream',
  motion: true,
  tasks: [
    { id: 's1', cat: 'deal', text: '쿠팡 미작성 리뷰 정리 (사진 있는 것부터)', done: false },
    { id: 's2', cat: 'deal', text: '스타일씨 체험단 2건(비타민C·애사비) 11/28 도착 후 리뷰', done: true },
    { id: 's3', cat: 'deal', text: '단하나 속눈썹펌 일정 확인 (12/3 오전 10시)', done: false },
    { id: 's4', cat: 'publish', text: '뽈로그: 사진 먼저 → 글 순서로 점검', done: false },
    { id: 's5', cat: 'publish', text: '스레드 @homebody_memo 오늘 1포', done: false },
    { id: 's6', cat: 'publish', text: '릴스 자막 대본 붙이기', done: false },
    { id: 's7', cat: 'entry', text: '핫딜헌터 오늘 응모 목록 훑기', done: true },
    { id: 's8', cat: 'entry', text: '인스타 이벤트 캡처 응모 (스토리·리포스트는 직접)', done: true },
    { id: 's9', cat: 'routine', text: '저녁 18:00 안약 (후루손 → 크릭스)', done: false },
    { id: 's10', cat: 'routine', text: 'SJPT 20시 즉답 10문항', done: false },
    { id: 's11', cat: 'routine', text: '12/4 14:00 안과 검진 알림 확인', done: false }
  ],
  minutes: [
    {
      id: 'm1',
      text: '@미니 이번 주는 체험단 후기 마감이 먼저야. 쿠팡 리뷰는 사진 있는 것부터 정리해 줘.',
      author: '보람 님',
      at: null
    }
  ],
  notes: [
    { id: 'n1', text: '12월 콘텐츠 캘린더: 월 4개만. 무리하지 않기.' }
  ],
  sponsors: [
    { id: 'sp1', brand: '스타일씨', title: '당연구소 귀리 뻥튀기', cash: 4500, unit: 'C', status: 'buy', buy: '2026-12-02', review: '2026-12-06' },
    { id: 'sp2', brand: '스타일씨', title: '당연구소 카사바칩', cash: 4500, unit: 'C', status: 'buy', buy: '2026-12-02', review: '2026-12-06' },
    { id: 'sp3', brand: '스타일씨', title: '오라덴스 치약', cash: 9680, unit: 'C', status: 'buy', buy: '2026-12-04', review: '2026-12-08' },
    { id: 'sp4', brand: '스타일씨', title: '크라소우 핸드솔', cash: 16900, unit: 'C', status: 'buy', buy: '2026-12-04', review: '2026-12-08' },
    { id: 'sp5', brand: '스타일씨', title: '센토 디퓨저', cash: 15960, unit: 'C', status: 'check', approve: '2026-12-21' },
    { id: 'sp6', brand: '스타일씨', title: '글로소울 섬유향수', cash: 8200, unit: 'C', status: 'check', approve: '2026-12-19' },
    { id: 'sp7', brand: '레뷰', title: '신라명과 통밀 깜빠뉴', cash: 8900, unit: 'P', status: 'other', period: '2026-12-02~2026-12-15', photos: 15 }
  ],
  reviews: {
    updated: '2026-12-02',
    written: 695,
    points: 13942,
    target: 25000,
    pending: 89,
    rank: '331,423',
    helpful: 16,
    recent: [
      { name: '센토 디퓨저', gain: 809, note: '구매평' },
      { name: '커튼봉 · 방한커튼', gain: 648, note: '구매평' },
      { name: '글로소울 섬유향수', gain: 426, note: '구매평' }
    ],
    queue: [
      { name: 'COSRX 모이스처라이저', note: '제형 사진 대기' }
    ]
  },
  bueop: [
    {
      id: 'blog', icon: '✍️', name: '뽈로그', sub: 'blog.naver.com/hwah0098',
      link: 'https://blog.naver.com/hwah0098',
      rows: [
        { k: '애드포스트', v: '재검수중', sub: '12/1 신청' },
        { k: 'AI 브리핑', v: '1.3천 회 인용', sub: '네이버 누적' },
        { k: '발행', v: '독수리한마당 1·2편', sub: '일상·취미' },
        { k: '임시저장', v: '다이소 블록', sub: '사진 → 글 순서로 마무리' }
      ]
    },
    {
      id: 'inpock', icon: '🔗', name: '인포크링크', sub: 'link.inpock.co.kr/homebody_memo',
      link: 'https://link.inpock.co.kr/homebody_memo',
      rows: [
        { k: '운영 블록', v: '13개', sub: '들꽃잠 OFF 완료' },
        { k: '최신 등록', v: '알티스트 핫초코', sub: '바다가 등록' },
        { k: '채널', v: '@homebody_memo', sub: '쿠팡 파트너스' }
      ]
    },
    {
      id: 'threads', icon: '🧵', name: '스레드', sub: '@homebody_memo',
      link: 'https://www.threads.net/@homebody_memo',
      rows: [
        { k: '팔로워', v: '940명대', sub: '천 명까지' },
        { k: '오늘', v: '1일 1포', sub: '비광고 일상 글만' }
      ]
    }
  ],
  wish: { pending: 116, announceToday: 7, date: '2026-12-02' },
  entries: {
    date: '2026-12-02',
    source: '핫딜헌터',
    total: 54,
    done: [
      { id: 'e1', name: '윌라스토리', prize: '스타벅스 아메리카노', how: '댓글', link: 'https://www.instagram.com/p/Df3K3Y3hxnO/' },
      { id: 'e2', name: '삼척시 관광', prize: 'GS25 상품권 1만원', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/Df3YU3wP4Ra/' },
      { id: 'e3', name: '한국장례문화진흥원', prize: 'GS25 상품권 5천원', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/Df3Oj_dkyL3/' },
      { id: 'e4', name: '한끼애', prize: '반찬 4종 랜덤박스', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/Df5wBvUkquy/' },
      { id: 'e5', name: '인천광역새일센터', prize: '배스킨라빈스', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/DgJQbn1k1eH' },
      { id: 'e6', name: '카카오뱅크', prize: 'BBQ 치킨', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/DgL-30rFgWP' },
      { id: 'e7', name: '문화체육관광부', prize: '문화상품권', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/Df1d9pcj-uY' },
      { id: 'e8', name: '노사발전재단', prize: '다이소 상품권', how: '팔로우·좋아요·댓글', link: 'https://www.instagram.com/p/DgH8AiVIxpN' },
      { id: 'e9', name: '신협중앙회', prize: '키링·볼펜·핫팩 세트', how: '댓글 + 구글폼 제출', link: 'https://www.instagram.com/p/DgMuY7NMKgc/', done: true },
      { id: 'e10', name: '서울역사편찬원', prize: '2027 서울 역사 달력', how: '댓글 완료 · 캡처 폼 남음', link: 'https://www.instagram.com/p/DgJTNPRh4re', partial: true },
      { id: 'e11', name: '한국석유공사', prize: '편의점 상품권', how: '댓글 완료 · 캡처 폼 남음', link: 'https://www.instagram.com/p/DgL-2mDh8pN', partial: true },
      { id: 'e12', name: '한국농수산식품유통공사', prize: '새우젓 1kg', how: '댓글 완료 · 캡처 폼 남음', link: 'https://www.instagram.com/p/DgPQEtKPUED', partial: true }
    ],
    keyring: [
      { id: 'k1', name: '부천아트센터', prize: 'BHC 치킨·도미노피자·메가커피', via: '프로필 링크 만족도 조사', link: 'https://www.instagram.com/bucheonarts/p/Df4Me41RjN9/' },
      { id: 'k2', name: '세종특별자치시교육청', prize: '신세계상품권 5만원·도미노피자', via: '네이버폼 설문', link: 'https://www.instagram.com/sejong_edu_/p/Df3KwrbJYLd/' },
      { id: 'k3', name: '부천문화재단', prize: '치킨·커피', via: '블로그 글 만족도 설문', link: 'https://blog.naver.com/mybcf/224491898925' },
      { id: 'k4', name: '경북봐야지', prize: '네이버페이', via: '만족도 조사 폼', link: 'https://gb-voyage.com/event/229' },
      { id: 'k5', name: '한국산업기술진흥원', prize: '네이버페이', via: '기관 SNS 만족도 설문', link: 'https://www.instagram.com/p/DgJdWFWk7jJ' },
      { id: 'k6', name: '한아세안센터', prize: '올리브영 상품권', via: '여행글 읽고 설문', link: 'https://www.instagram.com/p/DgJfgzxhhRO' },
      { id: 'k7', name: '한국중소벤처기업유통원', prize: '네이버페이', via: '판로지원 인지도 설문', link: 'https://www.instagram.com/p/DgKIohKkokG' },
      { id: 'k8', name: '행복밥심', prize: '메가커피', via: '쌀 캠페인 설문', link: 'https://www.instagram.com/p/DgKDQ8bk-b6' }
    ],
    user: [
      { id: 'u1', name: '대구광역시', prize: '아메리카노 1잔', due: '오늘 18:00 마감', how: '설문 · 본인확인', link: 'https://www.daegu.go.kr/index.do?menu_id=00000854&menu_link=/icms/bbs/selectBoardArticle.do&bbsId=BBS_00029&nttId=832738', hot: true },
      { id: 'u2', name: '자이', prize: '다이슨', due: '오늘 마감', how: '스토리 공유', link: 'https://xi.co.kr/dp_event/?event_seq=5385' },
      { id: 'u3', name: '도박문제예방치유원', prize: '문화상품권 10만원', due: '오늘 마감', how: '폼 + 스토리 공유', link: 'https://form.naver.com/response/H6zEUYRuyH8' },
      { id: 'u4', name: '부천시', prize: '투썸 케이크', due: '오늘 마감', how: '스토리 공유', link: 'https://www.instagram.com/p/DgHegSWj1Ep' },
      { id: 'u5', name: '행정안전부', prize: '온누리상품권 5만원', due: '오늘 마감', how: '로그인 후 투표', link: 'https://modu.go.kr/front/qustnrNew/qustnrNewListPage.do?menu_id=421' },
      { id: 'u6', name: '문화포털', prize: '연극 오백에 삼십 초대권', due: '오늘 마감', how: '로그인 후 기대평', link: 'https://www.culture.go.kr/portal/cltInfo/oneCltInfo/oneCltInfoView.do?menuNo=200010&pblprfrSn=393376' },
      { id: 'u7', name: '광양시', prize: '케이크 쿠폰 6,800원', due: '오늘 마감', how: '회원가입 후 설문', link: 'https://job.gwangyang.go.kr/view.do?no=265&pageIndex=1&pstSn=2924&sv=&sw=&view=view' }
    ],
    youtube: [
      { id: 'y1', name: '한강유역환경청', prize: '네이버페이 1만원권', link: 'https://forms.gle/g3BRHbQkmXdHBngr9' },
      { id: 'y2', name: '서울시자살예방센터', prize: '커피 기프티콘', link: 'https://blog.naver.com/maum2eum/224474064945' },
      { id: 'y3', name: '경북신용보증재단', prize: '배민 상품권', link: 'https://www.youtube.com/post/UgkxhFB07jwaIAOaMaUjqOFdcFHa-3Oh1i2w' },
      { id: 'y4', name: '코웨이', prize: '투썸플레이스', link: 'https://www.youtube.com/watch?v=NlblVpvK8Z8' },
      { id: 'y5', name: '기상청', prize: '치킨', link: 'https://www.youtube.com/watch?v=quC9T76x5sA' },
      { id: 'y6', name: '동원그룹', prize: '치킨', link: 'https://www.youtube.com/watch?v=B0wOoh7_r5k' },
      { id: 'y7', name: '제주교통약자지원센터', prize: '편의점 상품권', link: 'https://www.youtube.com/post/UgkxxmdOzm4iZEEYQ2Ufz4wwxYi2V5tjXuBB' },
      { id: 'y8', name: '코오롱', prize: '네이버페이', link: 'https://www.youtube.com/watch?v=IFI4S3PSU3c' },
      { id: 'y9', name: '전력거래소', prize: '아메리카노', link: 'https://www.youtube.com/watch?v=EihawpobSaA' }
    ]
  }
};

/* ---------- 작은 도구들 ---------- */

const $ = sel => document.querySelector(sel);
const clone = v => JSON.parse(JSON.stringify(v));
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = n => Number(n || 0).toLocaleString('ko-KR');

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkMentions(str) {
  return esc(str).replace(/(@[\w가-힣]+)/g, '<span class="mention-tag">$1</span>');
}

function toList(value) {
  if (Array.isArray(value)) return value.filter(v => v && typeof v === 'object');
  if (value && typeof value === 'object') return Object.values(value).filter(v => v && typeof v === 'object');
  return [];
}

function today0() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function daysUntil(iso) {
  if (!iso) return null;
  const [y, m, d] = String(iso).split('-').map(Number);
  return Math.round((new Date(y, m - 1, d) - today0()) / 86400000);
}
function md(iso) {
  if (!iso) return '';
  const [, m, d] = String(iso).split('-').map(Number);
  return `${m}/${d}`;
}
function buyLabel(iso) {
  const n = daysUntil(iso);
  if (n === null) return '구매 마감 확인';
  if (n === 0) return `오늘 ${md(iso)} 구매 마감`;
  if (n === 1) return `내일 ${md(iso)} 구매 마감`;
  if (n > 1) return `D-${n} · ${md(iso)} 구매 마감`;
  return `${md(iso)} 마감 지남`;
}

function timeLabel(ts) {
  if (!ts) return '처음 열 때';
  if (typeof ts === 'string') return ts;
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const today = new Date();
  const same = d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth() && d.getDate() === today.getDate();
  return (same ? '오늘 ' : `${d.getMonth() + 1}/${d.getDate()} `) + `${hh}:${mm}`;
}

let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

/* ---------- 저장소 ---------- */

const Store = {
  state: null,
  remoteRef: null,
  remoteOn: false,
  ready: false,
  localFallback: false,
  saveTimer: null,

  normalize(raw) {
    const out = Object.assign(clone(SEED), raw || {});
    out.tasks = toList(out.tasks);
    out.minutes = toList(out.minutes);
    out.notes = toList(out.notes);
    out.sponsors = toList(out.sponsors);
    if (!out.sponsors.length) out.sponsors = clone(SEED.sponsors);
    out.reviews = Object.assign(clone(SEED.reviews), out.reviews && typeof out.reviews === 'object' ? out.reviews : {});
    out.reviews.recent = toList(out.reviews.recent);
    out.reviews.queue = toList(out.reviews.queue);
    if (!Array.isArray(out.bueop) || !out.bueop.length) out.bueop = clone(SEED.bueop);
    out.wish = Object.assign(clone(SEED.wish), out.wish && typeof out.wish === 'object' ? out.wish : {});
    /* entries 는 DB에 있는 묶음만 그대로 쓰고, 없을 때만 시드로 채웁니다.
       (원격에 없는 user·youtube 를 시드로 되살려 옛 응모가 섞이는 것을 막습니다) */
    const rawEntries = out.entries && typeof out.entries === 'object' ? out.entries : null;
    out.entries = rawEntries ? Object.assign({}, rawEntries) : clone(SEED.entries);
    ENTRY_KEYS.forEach(k => { out.entries[k] = toList(out.entries[k]); });
    if (out.theme !== 'night') out.theme = 'cream';
    out.motion = out.motion !== false;
    return out;
  },

  load() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch (e) {
      saved = null;
    }
    this.state = this.normalize(saved);
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      /* 저장 공간이 막힌 브라우저에서는 조용히 넘어갑니다 */
    }
    if (!this.remoteOn || !this.ready) return;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      const payload = {};
      SYNC_KEYS.forEach(k => { payload[k] = this.state[k]; });
      try {
        this.remoteRef
          .update(clone(payload))
          .catch(e => console.warn('[뽈이 비서실] 원격 저장 실패', e));
      } catch (e) {
        console.warn('[뽈이 비서실] 원격 저장 실패', e);
      }
    }, 350);
  },

  async initRemote() {
    const cfg = FIREBASE_CONFIG;
    if (!cfg || !cfg.databaseURL) return;
    const el = $('#saveState');
    setTimeout(() => {
      if (!this.ready) {
        this.localFallback = true;
        renderAll();
        if (el) el.textContent = '이 브라우저 저장본으로 보는 중 (연결 대기)';
      }
    }, 12000);
    try {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js');
      /* global firebase */
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      const db = firebase.database();
      const ref = db.ref(FIREBASE_PATH);
      this.remoteRef = ref;
      this.remoteOn = true;

      const first = await ref.once('value');
      if (!first.exists()) {
        await ref.set(clone(this.state));
      } else {
        /* 기존 tasks/minutes/notes 는 건드리지 않고, 비어 있는 새 노드만 채웁니다. */
        const fill = {};
        ['sponsors', 'reviews', 'bueop', 'wish', 'entries'].forEach(k => {
          if (first.child(k).val() == null) fill[k] = clone(this.state[k] != null ? this.state[k] : SEED[k]);
        });
        if (Object.keys(fill).length) await ref.update(fill);
      }

      ref.on('value', snap => {
        const value = snap.val();
        /* 첫 원격 값을 받기 전에는 DB로 쓰지 않습니다(로컬 시드로 덮어쓰기 방지). */
        this.ready = true;
        if (!value) return;
        /* 이 기기에서 아직 못 올린 변경이 있으면 원격 값으로 덮지 않습니다. */
        if (this.saveTimer) return;
        this.state = this.normalize(value);
        renderAll();
      });

      db.ref('.info/connected').on('value', s => {
        const on = s.val() === true;
        if (el) el.textContent = on ? '실시간으로 함께 저장 중' : '연결 기다리는 중 (이 브라우저에도 저장)';
        const fold = $('#syncFoldState');
        if (fold) fold.textContent = on ? '연결됨' : '연결 대기';
      });
    } catch (e) {
      console.warn('[뽈이 비서실] Firebase 연결 실패 — 브라우저 저장으로 계속합니다', e);
      if (el) el.textContent = '이 브라우저에만 저장 중';
    }
  }
};

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

/* ---------- 계산 ---------- */

const syncPending = () => !Store.ready && !Store.localFallback;

function counts() {
  const s = Store.state;
  const total = s.tasks.length;
  const done = s.tasks.filter(t => t.done).length;
  return {
    total,
    done,
    open: total - done,
    minutes: s.minutes.length,
    notes: s.notes.length,
    rate: total ? Math.round((done / total) * 100) : 0,
    cats: CATS.map(c => ({
      ...c,
      items: s.tasks.filter(t => t.cat === c.id),
      open: s.tasks.filter(t => t.cat === c.id && !t.done).length
    }))
  };
}

function sponsorGroups() {
  const list = Store.state.sponsors;
  return {
    buy: list.filter(s => s.status === 'buy').sort((a, b) => String(a.buy || '').localeCompare(String(b.buy || ''))),
    check: list.filter(s => s.status === 'check'),
    other: list.filter(s => s.status === 'other')
  };
}

/* ---------- 파트 요약 카드 ---------- */

let selectedPart = 'review';

function partData(id) {
  const c = counts();
  const g = sponsorGroups();
  const rv = Store.state.reviews;
  const wish = Store.state.wish;
  const bueop = Store.state.bueop;
  const bp = bueop.find(b => b.id === 'blog') || {};
  const ip = bueop.find(b => b.id === 'inpock') || {};
  const th = bueop.find(b => b.id === 'threads') || {};
  const rowVal = (card, k) => {
    const row = (card.rows || []).find(x => x.k === k);
    return row ? row.v : '-';
  };
  const open = c.open;
  const buyToday = g.buy.filter(s => daysUntil(s.buy) === 0).length;

  if (id === 'meeting') {
    return {
      title: '회의실', tag: '안건 · 지시', goto: 'meeting', btn: '회의실 열기',
      sub: c.minutes ? `안건 ${c.minutes}건이 올라와 있어요.` : '아직 안건이 없어요. 회의실에 한 줄만 올려 두세요.',
      stats: [
        { v: c.minutes, l: '안건' },
        { v: open, l: '진행 중' },
        { v: c.done, l: '끝냄' }
      ],
      note: '한 줄에 하나씩 · 급한 일은 @미니'
    };
  }
  if (id === 'command') {
    return {
      title: '지휘실', tag: '오늘 할 일', goto: 'work', btn: '작업실 열기',
      sub: open ? `남은 일 ${open}개를 미니가 챙기고 있어요.` : '오늘 할 일을 다 끝냈어요.',
      stats: [
        { v: open, l: '남은 일', hl: false },
        { v: c.done, l: '끝낸 일' },
        { v: c.rate + '%', l: '완료율' }
      ],
      note: '체크하면 회의실·작업실에 바로 반영돼요'
    };
  }
  if (id === 'sponsor') {
    return {
      title: '협찬실', tag: '스타일씨 · 레뷰', goto: 'sponsor', btn: '협찬실 열기',
      sub: buyToday ? `오늘 구매 마감 ${buyToday}건이 있어요.` : '오늘 구매 마감은 없어요.',
      stats: [
        { v: g.buy.length, l: '마감 임박', warn: true },
        { v: g.check.length, l: '검수중' },
        { v: num(wish.pending), l: '위시 대기' }
      ],
      note: '구매 마감을 넘기면 리뷰 기한만 남아요'
    };
  }
  if (id === 'review') {
    const left = Math.max(0, Number(rv.target || 25000) - Number(rv.points || 0));
    return {
      title: '리뷰·포인트', tag: '쿠팡', goto: 'review', btn: '리뷰실 열기',
      sub: `${num(rv.target || 25000)}점까지 ${num(left)}점 남았어요.`,
      stats: [
        { v: num(rv.written), l: '리뷰(건)' },
        { v: num(rv.points), l: '포인트', hl: true },
        { v: num(rv.pending), l: '미작성', warn: true }
      ],
      note: `랭킹 ${rv.rank}등 · 도움 ${rv.helpful}명`
    };
  }
  if (id === 'bueop') {
    return {
      title: '부업·블로그', tag: '뽈로그 · 인포크링크 · 스레드', goto: 'bueop', btn: '부업 열기',
      sub: `애드포스트 ${rowVal(bp, '애드포스트')} · 스레드 ${rowVal(th, '팔로워')}`,
      stats: [
        { v: rowVal(bp, 'AI 브리핑').replace(' 회 인용', ''), l: 'AI 브리핑' },
        { v: rowVal(ip, '운영 블록'), l: '인포크링크' },
        { v: rowVal(th, '팔로워'), l: '스레드' }
      ],
      note: '블로그는 사진 → 글, 스레드는 비광고 일상만'
    };
  }
  if (id === 'entries') {
    const en = Store.state.entries;
    const items = collectEntries();
    const open = items.filter(i => i.state === 'open').length;
    const applied = items.filter(i => i.applied).length;
    const mine = items.filter(i => i.owner === 'me' && i.state === 'open').length;
    return {
      title: '응모방', tag: `${en.source || '핫딜헌터'} · ${md(en.date)}`, goto: 'entries', btn: '응모방 열기',
      sub: open ? `미신청 ${open}건, 응모완료 ${applied}건이에요.` : `응모 ${applied}건을 다 마쳤어요.`,
      stats: [
        { v: open, l: '미신청', warn: true },
        { v: applied, l: '응모완료', hl: true },
        { v: mine, l: '내 몫' }
      ],
      note: mine ? `막힌 ${mine}건은 직접 열어야 해요` : '남은 건 마감 순서대로'
    };
  }
  if (id === 'keyring') {
    const items = collectEntries().filter(i => i.owner === 'keyring');
    const keyDone = items.filter(i => i.applied).length;
    return {
      title: '키링', tag: '보조 · 비로그인 설문', goto: 'entries', btn: '응모방 열기',
      sub: keyDone ? `${keyDone}건 했고 ${items.length - keyDone}건 남았어요.` : `설문·폼 ${items.length}건을 맡고 있어요.`,
      stats: [
        { v: items.length, l: '할당' },
        { v: keyDone, l: '완료', hl: true },
        { v: items.length - keyDone, l: '남음' }
      ],
      note: '설문·폼은 키링, 인스타 로그인 응모는 미니'
    };
  }
  return {
    title: '작업실', tag: '할 일 보드', goto: 'work', btn: '작업실 열기',
    sub: `보드 4칸에 할 일 ${c.total}개가 정리돼 있어요.`,
    stats: [
      { v: open, l: '남은 일' },
      { v: c.done, l: '끝낸 일' },
      { v: c.cats.length, l: '보드' }
    ],
    note: '한 기기에서 고치면 다른 피클 화면에도 바로 반영돼요'
  };
}

function renderPartCard() {
  const wrap = $('#partCard');
  if (!wrap) return;
  if (!selectedPart) {
    wrap.innerHTML = '';
    return;
  }
  const d = partData(selectedPart);
  wrap.innerHTML = `
    <div class="card part-card">
      <div class="part-top">
        <div>
          <h3 class="part-title">${esc(d.title)} <small>· ${esc(d.tag)}</small></h3>
          <p class="part-sub">${esc(d.sub)}</p>
        </div>
        <button class="part-close" type="button" id="partClose" aria-label="요약 카드 닫기">✕</button>
      </div>
      <div class="stat-grid">
        ${d.stats.map(st => `
          <div class="stat ${st.hl ? 'hl' : ''} ${st.warn ? 'warn' : ''}">
            <div class="v">${esc(st.v)}</div>
            <div class="l">${esc(st.l)}</div>
          </div>`).join('')}
      </div>
      <div class="part-foot">
        <span class="note">${esc(d.note)}</span>
        <button class="btn ghost" type="button" data-goto="${esc(d.goto)}">${esc(d.btn)}</button>
      </div>
    </div>`;
}

/* ---------- 렌더 ---------- */

function renderToggles() {
  const night = Store.state.theme === 'night';
  document.documentElement.dataset.theme = night ? 'night' : 'cream';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', night ? '#0d1220' : '#eef0f5');
  const themeBtn = $('#themeToggle');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(night));
    themeBtn.textContent = night ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', night ? '낮 테마로 바꾸기' : '밤 테마로 바꾸기');
  }
  const motion = Store.state.motion !== false;
  const motionBtn = $('#motionToggle');
  if (motionBtn) motionBtn.setAttribute('aria-pressed', String(motion));
  const label = $('#motionLabel');
  if (label) label.textContent = motion ? '모션 ON' : '모션 OFF';
  const map = $('#mapWrap');
  if (map) map.classList.toggle('motion', motion);
}

function renderHeroStats() {
  const rv = Store.state.reviews;
  const chip = $('#chipPoints');
  if (chip) chip.textContent = `${num(rv.points)}점`;
  const sub = $('#topSub');
  if (sub) sub.textContent = '미니 & 바다 · 4개 파트 가동 중';
}

function sponsorItem(s) {
  const urgent = s.status === 'buy' && (daysUntil(s.buy) !== null && daysUntil(s.buy) <= 1);
  const tags = [];
  if (s.status === 'buy') {
    tags.push(`<span class="tag ${urgent ? 'hot' : 'soon'}">${esc(buyLabel(s.buy))}</span>`);
    if (s.review) tags.push(`<span class="tag">리뷰 ${esc(md(s.review))}</span>`);
  } else if (s.status === 'check') {
    if (s.approve) tags.push(`<span class="tag soon">${esc(md(s.approve))} 승인 예정</span>`);
    tags.push('<span class="tag">검수 대기</span>');
  } else {
    if (s.period) tags.push(`<span class="tag">등록 ${esc(String(s.period).split('~').map(p => md(p.trim())).join('~'))}</span>`);
    if (s.photos) tags.push(`<span class="tag">사진 ${esc(s.photos)}장</span>`);
  }
  return `
    <div class="spon ${urgent ? 'urgent' : ''}">
      <div class="spon-top">
        <span class="brand">${esc(s.brand || '체험단')}</span>
        <span class="cash">${num(s.cash)}${esc(s.unit || 'C')}</span>
      </div>
      <p class="spon-title">${esc(s.title)}</p>
      <div class="tags">${tags.join('')}</div>
    </div>`;
}

function renderSponsors() {
  const g = sponsorGroups();
  const buy = $('#sponsorBuyList');
  const check = $('#sponsorCheckList');
  const other = $('#sponsorOtherList');
  if (!buy) return;
  buy.innerHTML = g.buy.length ? g.buy.map(sponsorItem).join('') : '<p class="empty">마감 임박한 구매가 없어요.</p>';
  check.innerHTML = g.check.length ? g.check.map(sponsorItem).join('') : '<p class="empty">검수중인 건이 없어요.</p>';
  other.innerHTML = g.other.length ? g.other.map(sponsorItem).join('') : '<p class="empty">진행 중인 체험단이 없어요.</p>';

  const count = $('#sponsorCheckCount');
  if (count) count.textContent = `${g.buy.length ? (g.buy[0].brand || '스타일씨') : '스타일씨'} ${g.check.length}건`;

  const today = g.buy.filter(s => daysUntil(s.buy) === 0);
  const sub = $('#sponsorAlertSub');
  if (sub) {
    sub.textContent = today.length
      ? `오늘 ${md(today[0].buy)} 구매 마감 ${today.length}건이 있어요. 구매하면 리뷰 기한까지 남아요.`
      : '오늘 바로 구매해야 하는 건은 없어요. 가까운 마감부터 보면 돼요.';
  }
  const wish = Store.state.wish;
  const wp = $('#wishPending');
  if (wp) wp.textContent = num(wish.pending);
  const wn = $('#wishNote');
  if (wn) {
    wn.textContent = wish.announceToday
      ? `오늘 ${md(wish.date || '2026-12-02')} 발표 ${wish.announceToday}건 예정이에요. 발표 나오면 위시 목록을 정리할게요.`
      : `대기 ${num(wish.pending)}건이에요. 발표가 나오면 위시 목록을 정리할게요.`;
  }
}

function renderReviews() {
  const rv = Store.state.reviews;
  const stats = $('#reviewStats');
  if (!stats) return;
  const items = [
    { v: num(rv.written), l: '작성', cls: 'span2' },
    { v: num(rv.points), l: '리뷰어 점수', hl: true, cls: 'span2' },
    { v: num(rv.pending), l: '미작성', warn: true, cls: 'span2' },
    { v: esc(rv.rank) + '등', l: '랭킹', cls: 'span3' },
    { v: num(rv.helpful) + '명', l: '도움', cls: 'span3' }
  ];
  stats.classList.add('six');
  stats.innerHTML = items.map(s => `
    <div class="stat ${s.hl ? 'hl' : ''} ${s.warn ? 'warn' : ''} ${s.cls || ''}">
      <div class="v">${s.v}</div><div class="l">${esc(s.l)}</div>
    </div>`).join('');

  const target = Number(rv.target || 25000);
  const pct = Math.max(2, Math.min(100, Math.round((Number(rv.points || 0) / target) * 100)));
  const bar = $('#pointBar');
  if (bar) bar.style.width = pct + '%';
  const note = $('#reviewNote');
  if (note) note.textContent = `${num(target)}점까지 ${num(Math.max(0, target - Number(rv.points || 0)))}점 남았어요.`;
  const up = $('#reviewUpdated');
  if (up) up.textContent = rv.updated ? `${md(rv.updated)} 업데이트` : '업데이트';

  const recent = $('#reviewRecent');
  if (recent) {
    recent.innerHTML = rv.recent.length
      ? rv.recent.map(r => `
        <div class="done-row">
          <div class="name">${esc(r.name)}<small>${esc(r.note || '구매평')}</small></div>
          <span class="gain">+${num(r.gain)}점</span>
        </div>`).join('')
      : '<p class="empty">최근 완료 내역이 없어요.</p>';
  }
  const queue = $('#reviewQueue');
  if (queue) {
    queue.innerHTML = rv.queue.length
      ? rv.queue.map(q => `
        <div class="done-row">
          <div class="name">${esc(q.name)}<small>${esc(q.note || '대기')}</small></div>
          <span class="gain flat">대기</span>
        </div>`).join('')
      : '<p class="empty">대기 중인 리뷰가 없어요.</p>';
  }
}

/* ---------- 응모방 (응모 보드) ---------- */

const ENTRY_KEYS = ['blocked', 'user', 'youtube', 'keyring', 'bada', 'done'];

const ENTRY_GROUPS = [
  { key: 'blocked', label: '막힘', cls: 'blocked', owner: 'me' },
  { key: 'user', label: '내 몫', cls: 'self', owner: 'me' },
  { key: 'youtube', label: '유튜브', cls: 'self', owner: 'me' },
  { key: 'keyring', label: '키링·바다', cls: 'keyring', owner: 'keyring' },
  { key: 'bada', label: '바다', cls: 'keyring', owner: 'keyring' },
  { key: 'done', label: '응모완료', cls: 'mini', owner: 'mini' }
];

const ENTRY_FILTERS = [
  { id: 'all', label: '전체', test: () => true },
  { id: 'open', label: '미신청', test: i => i.state === 'open' },
  { id: 'mine', label: '내 몫', test: i => i.owner === 'me' },
  { id: 'blocked', label: '막힘', test: i => i.group === 'blocked' },
  { id: 'keyring', label: '키링·바다', test: i => i.owner === 'keyring' },
  { id: 'done', label: '완료', test: i => i.applied },
  { id: 'result', label: '결과', test: i => i.state === 'wait' || i.state === 'won' || i.state === 'lost' }
];

let entryFilter = 'all';

function collectEntries() {
  const en = Store.state.entries || {};
  const out = [];
  ENTRY_GROUPS.forEach(g => {
    toList(en[g.key]).forEach(it => {
      if (!it || it.id == null) return;
      const applied = g.key === 'done' ? true : !!it.done;
      let state = applied ? 'applied' : 'open';
      if (applied && (it.result === 'wait' || it.result === 'won' || it.result === 'lost')) state = it.result;
      out.push({
        id: String(it.id),
        name: it.name || '(제목 없음)',
        prize: it.prize || '',
        how: it.how || it.via || '',
        link: it.link || '',
        due: it.due || '',
        deadline: it.deadline || '',
        done: !!it.done,
        result: it.result || '',
        appliedAt: it.appliedAt || '',
        hot: !!it.hot,
        partial: !!it.partial,
        group: g.key,
        groupLabel: g.label,
        groupCls: g.cls,
        owner: g.owner,
        applied,
        state
      });
    });
  });
  const order = { open: 0, applied: 1, wait: 2, won: 3, lost: 4 };
  out.sort((a, b) => (order[a.state] == null ? 5 : order[a.state]) - (order[b.state] == null ? 5 : order[b.state]));
  return out;
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* 항목의 완료·결과를 DB에 저장합니다(기존 필드 묶음은 그대로 두고 항목만 갱신). */
function applyEntryPatch(id, patch) {
  const en = Store.state.entries || {};
  let hit = null;
  Object.keys(en).forEach(k => {
    if (!Array.isArray(en[k])) return;
    en[k].forEach(it => {
      if (it && String(it.id) === String(id)) {
        Object.assign(it, patch);
        hit = it;
      }
    });
  });
  if (!hit) return false;
  Store.save();
  renderAll();
  return true;
}

function deadlineBadge(it, en) {
  if (it.state !== 'open') return '';
  if (it.due) return `<span class="eb dday">${esc(it.due)}</span>`;
  const own = it.deadline;                      /* 항목 자체 마감일이 있을 때만 '지남'을 말합니다 */
  const d = own || en.date;
  const n = daysUntil(d);
  if (n === null) return '';
  if (n < 0) return own ? '<span class="eb">마감 지남</span>' : `<span class="eb">목록 ${esc(md(en.date))} 기준</span>`;
  if (n === 0) return '<span class="eb dday">오늘 마감</span>';
  if (n === 1) return '<span class="eb dday soon">내일 마감</span>';
  if (n <= 7) return `<span class="eb dday soon">D-${n}</span>`;
  return `<span class="eb">~${esc(md(d))}</span>`;
}

function entryCard(it, en) {
  const badges = [`<span class="eb ${it.groupCls}">${esc(it.groupLabel)}</span>`];
  if (it.partial) badges.push('<span class="eb dday soon">일부 남음</span>');
  badges.push(deadlineBadge(it, en));
  const dateText = it.appliedAt
    ? `${md(it.appliedAt)} 응모`
    : (it.state === 'open' && (it.deadline || en.date)) ? `~${md(it.deadline || en.date)}` : '';
  const results = it.applied ? `
      <div class="ec-results">
        <span class="lbl">결과</span>
        <button class="rchip wait" type="button" data-entry-result="wait" data-entry-id="${esc(it.id)}" aria-pressed="${it.result === 'wait'}">발표대기</button>
        <button class="rchip won" type="button" data-entry-result="won" data-entry-id="${esc(it.id)}" aria-pressed="${it.result === 'won'}">당첨</button>
        <button class="rchip lost" type="button" data-entry-result="lost" data-entry-id="${esc(it.id)}" aria-pressed="${it.result === 'lost'}">미당첨</button>
      </div>` : '';
  const doneBtn = it.group === 'done'
    ? '<span class="ec-done on">✓ 완료</span>'
    : `<button class="ec-done" type="button" data-entry-done="${esc(it.id)}" aria-pressed="${it.applied}" aria-label="${it.applied ? '응모 완료 취소' : '응모 완료로 표시'}">${it.applied ? '✓ 완료' : '완료'}</button>`;
  const openBtn = it.link
    ? `<a class="ec-open" href="${esc(it.link)}" target="_blank" rel="noopener">바로 열기 ↗</a>`
    : '<span class="ec-open" aria-disabled="true">링크 없음</span>';
  return `
    <article class="entry-card ${it.applied ? 'is-done' : ''}" data-entry-id="${esc(it.id)}">
      <div class="ec-head">${badges.join('')}<span class="ec-date">${esc(dateText)}</span></div>
      <h3 class="ec-title">${esc(it.name)}</h3>
      ${it.prize ? `<p class="ec-prize"><i>🎁</i><span>${esc(it.prize)}</span></p>` : ''}
      ${it.how ? `<p class="ec-how">${esc(it.how)}</p>` : ''}
      <div class="ec-foot">${openBtn}${doneBtn}</div>
      ${results}
    </article>`;
}

function renderEntries() {
  const board = $('#entryCards');
  if (!board) return;
  const en = Store.state.entries || {};
  const items = collectEntries();
  const counts = { open: 0, applied: 0, wait: 0, won: 0 };
  items.forEach(i => {
    if (i.state === 'open') counts.open += 1;
    if (i.applied) counts.applied += 1;
    if (i.state === 'wait') counts.wait += 1;
    if (i.state === 'won') counts.won += 1;
  });

  const stats = $('#entryStats');
  if (stats) {
    stats.innerHTML = [
      { cls: 'open', v: counts.open, l: '미신청' },
      { cls: 'applied', v: counts.applied, l: '응모완료' },
      { cls: 'wait', v: counts.wait, l: '발표대기' },
      { cls: 'won', v: counts.won, l: '당첨' }
    ].map(s => `<div class="es ${s.cls}"><b>${num(s.v)}</b><span>${esc(s.l)}</span></div>`).join('');
  }

  const sub = $('#entryHeroSub');
  if (sub) {
    const weekday = en.date ? '일월화수목금토'[new Date(en.date + 'T00:00:00').getDay()] : '';
    sub.textContent = [
      en.source || '핫딜헌터',
      en.date ? `${md(en.date)} ${weekday} 마감 ${num(en.total || items.length)}건` : `${items.length}건`,
      counts.open ? `${counts.open}건 남음` : '다 끝냈어요'
    ].join(' · ');
  }

  const pts = $('#entryPoints');
  if (pts) {
    const rv = Store.state.reviews || {};
    pts.textContent = `${num(rv.points)}P`;
  }
  const note = $('#entryNote');
  if (note && en.note) note.textContent = en.note;

  const chips = $('#entryChips');
  if (chips) {
    chips.innerHTML = ENTRY_FILTERS.map(f => {
      const n = items.filter(f.test).length;
      return `<button class="echip" type="button" data-efilter="${f.id}" aria-pressed="${entryFilter === f.id}">${esc(f.label)}<em>${num(n)}</em></button>`;
    }).join('');
  }

  const activeChip = chips && chips.querySelector('[aria-pressed="true"]');
  if (activeChip) {
    const target = activeChip.offsetLeft - (chips.clientWidth - activeChip.offsetWidth) / 2;
    chips.scrollLeft = Math.max(0, target);
  }

  const active = ENTRY_FILTERS.find(f => f.id === entryFilter) || ENTRY_FILTERS[0];
  const shown = items.filter(active.test);
  board.innerHTML = shown.length
    ? shown.map(it => entryCard(it, en)).join('')
    : `<div class="ec-empty"><b>🍃</b>${entryFilter === 'all' ? '오늘 올라온 응모가 없어요.' : `‘${esc(active.label)}’에 해당하는 응모가 없어요.`}</div>`;
}

function renderBueop() {
  const wrap = $('#bueopCards');
  if (!wrap) return;
  wrap.innerHTML = Store.state.bueop.map(card => `
    <div class="card">
      <div class="bueop-top">
        <span class="bueop-icon" aria-hidden="true">${esc(card.icon || '📌')}</span>
        <div>
          <h3>${esc(card.name)}</h3>
          <p class="sub">${esc(card.sub || '')}</p>
        </div>
      </div>
      ${(card.rows || []).map(r => `
        <div class="link-row">
          <span class="k">${esc(r.k)}</span>
          <span class="v">${esc(r.v)}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span>
        </div>`).join('')}
      ${card.link ? `<div style="margin-top:12px;"><a class="btn ghost wide" style="display:block;text-align:center;" href="${esc(card.link)}" target="_blank" rel="noopener">열어 보기</a></div>` : ''}
    </div>`).join('');
}

function renderBoard() {
  const c = counts();
  const board = $('#board');
  if (!board) return;
  const pending = syncPending();
  board.innerHTML = c.cats.map(cat => `
    <section class="column" aria-label="${esc(cat.name)}">
      <div class="column-head">
        <span class="title">${cat.emoji} ${esc(cat.name)}</span>
        <span class="count">${pending ? '·' : cat.open}</span>
      </div>
      <ul class="tasks">
        ${pending ? '<li class="empty">불러오는 중…</li>' : cat.items.length ? cat.items.map(t => `
          <li class="task ${t.done ? 'done' : ''}" data-id="${esc(t.id)}">
            <button class="check" type="button" data-act="toggle" data-id="${esc(t.id)}"
                    aria-label="${t.done ? '완료 취소' : '완료로 표시'}" aria-pressed="${t.done}">✓</button>
            <span class="text">${esc(t.text)}</span>
            <button class="del" type="button" data-act="del" data-id="${esc(t.id)}" aria-label="삭제">✕</button>
          </li>`).join('') : '<li class="empty">아직 없어요</li>'}
      </ul>
      <form class="add-row" data-cat="${cat.id}">
        <input type="text" name="text" placeholder="할 일 추가" maxlength="120" aria-label="${esc(cat.name)} 할 일 추가" />
        <button type="submit" aria-label="추가">＋</button>
      </form>
    </section>`).join('');
  const sum = $('#workSummary');
  if (sum) sum.textContent = pending ? 'DB에서 불러오는 중…' : `남은 일 ${c.open}개 · 끝낸 일 ${c.done}개`;
}

function renderMinutes() {
  const list = Store.state.minutes;
  const el = $('#minuteList');
  if (!el) return;
  if (syncPending()) { el.innerHTML = '<p class="empty">불러오는 중…</p>'; return; }
  el.innerHTML = list.length
    ? list.map(m => `
      <article class="minute" data-id="${esc(m.id)}">
        <span class="mini-avatar" aria-hidden="true">🗣️</span>
        <div class="body">
          <div class="meta"><b>${esc(m.author || m.sender || '보람 님')}</b><span>${timeLabel(m.at || m.time)}</span></div>
          <p>${linkMentions(m.text)}</p>
        </div>
        <button class="del" type="button" data-act="del-minute" data-id="${esc(m.id)}" aria-label="안건 삭제">✕</button>
      </article>`).join('')
    : '<p class="empty">아직 올린 안건이 없어요.</p>';
}

function renderNotes() {
  const list = Store.state.notes;
  const el = $('#noteList');
  if (!el) return;
  if (syncPending()) { el.innerHTML = '<p class="empty">불러오는 중…</p>'; return; }
  el.innerHTML = list.length
    ? list.map(n => `
      <article class="note" data-id="${esc(n.id)}">${esc(n.text)}
        <span class="note-meta">${timeLabel(n.at)}</span>
        <span class="note-actions"><button type="button" data-act="del-note" data-id="${esc(n.id)}">삭제</button></span>
      </article>`).join('')
    : '<p class="empty">첫 메모를 붙여 보세요.</p>';
}

function renderPins() {
  document.querySelectorAll('.pin').forEach(p => {
    p.setAttribute('aria-pressed', String(p.dataset.part === selectedPart));
  });
}

function renderAll() {
  renderToggles();
  renderHeroStats();
  renderPins();
  renderPartCard();
  renderSponsors();
  renderReviews();
  renderEntries();
  renderBueop();
  renderBoard();
  renderMinutes();
  renderNotes();
}

/* ---------- 동작 ---------- */

function switchTab(id, opts) {
  if (!TABS.includes(id)) id = 'map';
  document.querySelectorAll('.tab').forEach(t => {
    t.setAttribute('aria-selected', String(t.id === 'tab-' + id));
  });
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + id));
  if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  const activeTab = document.getElementById('tab-' + id);
  if (!opts || !opts.keepScroll) {
    if (activeTab && activeTab.scrollIntoView) {
      activeTab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function selectPart(id) {
  selectedPart = id;
  renderPins();
  renderPartCard();
  const card = document.querySelector('.part-card');
  if (card && card.scrollIntoView) {
    setTimeout(() => card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 40);
  }
}

function initEvents() {
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.id.replace('tab-', '')));
  });

  document.querySelectorAll('.pin').forEach(pin => {
    pin.addEventListener('click', () => selectPart(pin.dataset.part));
  });

  document.addEventListener('click', e => {
    const close = e.target.closest('#partClose');
    if (close) {
      selectedPart = null;
      renderPins();
      renderPartCard();
      return;
    }
    const go = e.target.closest('[data-goto]');
    if (go) switchTab(go.dataset.goto);
  });

  $('#motionToggle').addEventListener('click', () => {
    Store.state.motion = Store.state.motion === false;
    Store.save();
    renderToggles();
    toast(Store.state.motion ? '모션을 켰어요' : '모션을 껐어요');
  });

  $('#themeToggle').addEventListener('click', () => {
    Store.state.theme = Store.state.theme === 'night' ? 'cream' : 'night';
    Store.save();
    renderToggles();
    toast(Store.state.theme === 'night' ? '밤 테마로 바꿨어요' : '낮 테마로 바꿨어요');
  });

  /* 작업실 */
  $('#board').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.act === 'toggle') {
      const t = Store.state.tasks.find(x => x.id === id);
      if (t) { t.done = !t.done; Store.save(); renderAll(); }
    } else if (btn.dataset.act === 'del') {
      Store.state.tasks = Store.state.tasks.filter(x => x.id !== id);
      Store.save(); renderAll(); toast('할 일을 지웠어요');
    }
  });

  $('#board').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target.closest('form[data-cat]');
    if (!form) return;
    const input = form.querySelector('input[name="text"]');
    const text = (input.value || '').trim();
    if (!text) return;
    Store.state.tasks.push({ id: uid(), cat: form.dataset.cat, text, done: false });
    Store.save(); renderAll();
    const again = document.querySelector(`form[data-cat="${form.dataset.cat}"] input`);
    if (again) again.focus();
    toast('할 일을 추가했어요');
  });

  /* 회의실 */
  document.querySelectorAll('.mention').forEach(b => {
    b.addEventListener('click', () => {
      const ta = $('#minuteInput');
      const tag = b.dataset.mention + ' ';
      const start = ta.selectionStart || ta.value.length;
      ta.value = ta.value.slice(0, start) + tag + ta.value.slice(ta.selectionEnd || start);
      ta.focus();
      ta.selectionStart = ta.selectionEnd = start + tag.length;
    });
  });

  $('#addMinute').addEventListener('click', () => {
    const ta = $('#minuteInput');
    const text = ta.value.trim();
    if (!text) { toast('안건을 먼저 적어 주세요'); ta.focus(); return; }
    Store.state.minutes.unshift({ id: uid(), text, author: '보람 님', at: Date.now() });
    ta.value = '';
    Store.save(); renderAll();
    toast(
      text.includes('@바다')
        ? '@바다에게 전달할 안건으로 올렸어요'
        : text.includes('@미니')
          ? '@미니에게 전달할 안건으로 올렸어요'
          : '회의실에 안건을 올렸어요'
    );
  });

  $('#minuteList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act="del-minute"]');
    if (!btn) return;
    Store.state.minutes = Store.state.minutes.filter(m => m.id !== btn.dataset.id);
    Store.save(); renderAll();
  });

  /* 메모 */
  $('#addMemo').addEventListener('click', () => {
    const ta = $('#memoInput');
    const text = ta.value.trim();
    if (!text) { toast('메모를 먼저 적어 주세요'); ta.focus(); return; }
    Store.state.notes.unshift({ id: uid(), text, at: Date.now() });
    ta.value = '';
    Store.save(); renderAll();
    toast('메모를 붙였어요');
  });

  $('#noteList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act="del-note"]');
    if (!btn) return;
    Store.state.notes = Store.state.notes.filter(n => n.id !== btn.dataset.id);
    Store.save(); renderAll();
  });

  /* 응모방 */
  const entryPanel = $('#panel-entries');
  if (entryPanel) {
    entryPanel.addEventListener('click', e => {
      const chip = e.target.closest('[data-efilter]');
      if (chip) {
        entryFilter = chip.dataset.efilter;
        renderEntries();
        return;
      }
      const doneBtn = e.target.closest('[data-entry-done]');
      if (doneBtn) {
        const id = doneBtn.dataset.entryDone;
        const it = collectEntries().find(x => x.id === id);
        if (!it) return;
        const next = !it.applied;
        applyEntryPatch(id, {
          done: next,
          appliedAt: next ? todayISO() : null,
          result: next ? (it.result || null) : null
        });
        toast(next ? '응모 완료로 표시했어요' : '완료를 풀었어' );
        return;
      }
      const resBtn = e.target.closest('[data-entry-result]');
      if (resBtn) {
        const id = resBtn.dataset.entryId;
        const value = resBtn.dataset.entryResult;
        const on = resBtn.getAttribute('aria-pressed') === 'true';
        applyEntryPatch(id, { result: on ? null : value });
        toast(on ? '결과를 지웠어요'
          : value === 'won' ? '당첨으로 남겼어요 🎉'
            : value === 'wait' ? '발표대기로 남겼어요'
              : '미당첨으로 남겼어요');
      }
    });
  }

  /* 탭 링크(#work 같은 주소)로 바로 열기 */
  window.addEventListener('hashchange', () => {
    const raw = location.hash.slice(1);
    const id = raw === 'team' ? 'map' : raw;
    if (TABS.includes(id)) switchTab(id);
  });
}

/* ---------- 시작 ---------- */

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

Store.load();
renderAll();
initEvents();
Store.initRemote();

const initialTab = (() => {
  const raw = location.hash.slice(1);
  if (raw === 'team') return 'map';
  return TABS.includes(raw) ? raw : 'map';
})();
switchTab(initialTab, { keepScroll: true });
