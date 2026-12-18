/* =========================================================
   설정값 (README에 명시)
   ========================================================= */
const CONFIG = {
  GITHUB_USERNAME: 'dongsoo-seol', // GitHub 사용자 이름
  SCROLL_TOP_THRESHOLD: 300,    // 이 값(px) 이상 스크롤 시 스크롤 탑 버튼 표시
  NAV_SCROLL_THRESHOLD: 60,     // 이 값(px) 이상 스크롤 시 네비게이션 배경 변경
  REVEAL_THRESHOLD: 0.2,        // 요소가 20% 보이면 등장 애니메이션
  MAX_PROJECTS: 12,             // 최대 표시할 저장소 개수
};

/* =========================================================
   상태 (State) — 화면은 항상 이 상태를 "그려낸 결과"다.
   React의 useState가 하는 일을 객체 하나로 직접 구현.
   ========================================================= */
const state = {
  theme: document.documentElement.getAttribute('data-theme') ?? 'light',
  menuOpen: false,
  projects: {
    status: 'idle',   // 'idle' | 'loading' | 'success' | 'error' | 'empty'
    items: [],
    error: '',
    filter: 'All',    // 보너스: 현재 선택된 언어 필터
  },
  form: {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { name: false, email: false, message: false },
    submitted: false,
  },
};

/* =========================================================
   DOM 선택 (querySelector / querySelectorAll)
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const header = $('#header');
const navMenu = $('#nav-menu');
const hamburger = $('#hamburger');
const themeToggle = $('#theme-toggle');
const scrollTopBtn = $('#scroll-top');
const projectsContainer = $('#projects-container');
const filtersContainer = $('#project-filters');
const form = $('#contact-form');
const formSuccess = $('#form-success');

/* 사용자 입력/외부 데이터를 innerHTML에 넣기 전 이스케이프 (XSS 방지) */
const escapeHTML = (str = '') =>
  String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

/* =========================================================
   흐름 ① 다크 모드
   클릭(이벤트) → state.theme 변경(상태) → data-theme & 아이콘 갱신(렌더링)
   ========================================================= */
const renderTheme = () => {
  const { theme } = state;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = themeToggle.querySelector('i');
  icon.classList.toggle('fa-moon', theme === 'light');
  icon.classList.toggle('fa-sun', theme === 'dark');
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드 전환' : '다크 모드 전환');
};

const setTheme = (theme) => {
  state.theme = theme;
  localStorage.setItem('theme', theme); // 새로고침 후에도 유지
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

/* =========================================================
   흐름 ② 햄버거 메뉴
   클릭 → state.menuOpen 변경 → .active 토글
   ========================================================= */
const renderMenu = () => {
  const { menuOpen } = state;
  navMenu.classList.toggle('active', menuOpen);
  hamburger.setAttribute('aria-expanded', String(menuOpen));
  hamburger.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
  const icon = hamburger.querySelector('i');
  icon.classList.toggle('fa-bars', !menuOpen);
  icon.classList.toggle('fa-xmark', menuOpen);
};

hamburger.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});

/* =========================================================
   부드러운 스크롤 (앵커 클릭 → 기본 점프 막고 smooth 이동)
   ========================================================= */
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = targetId.length > 1 ? $(targetId) : null;
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', targetId);

    // 모바일에서 메뉴 항목을 누르면 메뉴 닫기
    if (state.menuOpen) {
      state.menuOpen = false;
      renderMenu();
    }
  });
});

/* =========================================================
   스크롤 이벤트: 네비 배경 변경 + 스크롤 탑 버튼
   ========================================================= */
const handleScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY >= CONFIG.NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY >= CONFIG.SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   스크롤 애니메이션 (Intersection Observer)
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 관찰 종료
    });
  },
  { threshold: CONFIG.REVEAL_THRESHOLD }
);

const observeReveal = (elements) => elements.forEach((el) => revealObserver.observe(el));

/* =========================================================
   흐름 ③ GitHub API → 로딩/성공/에러/빈 상태 → Projects 렌더링
   ========================================================= */
const setProjectsState = (patch) => {
  state.projects = { ...state.projects, ...patch };
  renderProjects();
  renderFilters();
};

// 저장소 객체 → 카드 HTML (구조분해 할당 + 템플릿 리터럴)
const createCard = ({ name, description, html_url, language, stargazers_count, forks_count, updated_at }) => `
  <article class="card reveal">
    <h3 class="card__title">
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener">
        <i class="fa-regular fa-folder-open" aria-hidden="true"></i> ${escapeHTML(name)}
      </a>
    </h3>
    <p class="card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="card__meta">
      ${language ? `<span class="card__lang"><i class="fa-solid fa-code" aria-hidden="true"></i>${escapeHTML(language)}</span>` : ''}
      <span><i class="fa-solid fa-star" aria-hidden="true"></i>${stargazers_count}</span>
      <span><i class="fa-solid fa-code-fork" aria-hidden="true"></i>${forks_count}</span>
      <span><i class="fa-regular fa-clock" aria-hidden="true"></i>${new Date(updated_at).toLocaleDateString('ko-KR')}</span>
    </div>
  </article>
`;

// 필터 상태에 맞는 저장소만 (filter)
const FILTER_ALL = 'All';
const FILTER_NONE = '기타'; // 언어 정보가 없는 저장소

// 저장소 하나가 특정 필터에 해당하는지 판단하는 조건 함수
const matchesFilter = (filter) => ({ language }) => {
  if (filter === FILTER_ALL) return true;
  if (filter === FILTER_NONE) return !language;
  return language === filter;
};

// 보너스: 현재 필터 상태에 맞는 저장소만 골라낸다 (array.filter)
const getVisibleProjects = () => {
  const { items, filter } = state.projects;
  return items.filter(matchesFilter(filter));
};

const renderProjects = () => {
  const { status, error } = state.projects;

  if (status === 'loading') {
    projectsContainer.innerHTML = `
      <div class="state">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsContainer.innerHTML = `
      <div class="state state--error">
        <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(error)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">
          <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> 다시 시도
        </button>
      </div>`;
    return;
  }

  const visible = getVisibleProjects();

  if (status === 'empty' || visible.length === 0) {
    projectsContainer.innerHTML = `
      <div class="state">
        <i class="fa-regular fa-folder" aria-hidden="true"></i>
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  // 성공: map으로 데이터 → HTML 카드 배열 → join
  projectsContainer.innerHTML = visible.map(createCard).join('');
  observeReveal(projectsContainer.querySelectorAll('.reveal'));
};

const renderFilters = () => {
  const { status, items, filter } = state.projects;
  if (status !== 'success') {
    filtersContainer.innerHTML = '';
    return;
  }
  // 언어 목록 추출 (map → filter(Boolean)로 null 제거 → Set으로 중복 제거 → 가나다순 정렬)
  const languages = [...new Set(items.map(({ language }) => language).filter(Boolean))].sort();
  const hasNoLanguage = items.some(({ language }) => !language);
  const filters = [FILTER_ALL, ...languages, ...(hasNoLanguage ? [FILTER_NONE] : [])];

  filtersContainer.innerHTML = filters
    .map((lang) => {
      const count = items.filter(matchesFilter(lang)).length; // 필터별 개수도 filter로 계산
      const isActive = lang === filter;
      return `
      <button type="button" class="filter-btn ${isActive ? 'active' : ''}"
              data-filter="${escapeHTML(lang)}" aria-pressed="${isActive}">
        ${escapeHTML(lang)} <span class="filter-btn__count">${count}</span>
      </button>`;
    })
    .join('');
};

const fetchProjects = async () => {
  setProjectsState({ status: 'loading', error: '' });

  try {
    const res = await fetch(
      `https://api.github.com/users/${CONFIG.GITHUB_USERNAME}/repos?sort=updated&per_page=100`
    );

    if (res.status === 403) {
      throw new Error('API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해주세요.');
    }
    if (res.status === 404) {
      throw new Error(`GitHub 사용자 "${CONFIG.GITHUB_USERNAME}"를 찾을 수 없습니다.`);
    }
    if (!res.ok) {
      throw new Error(`서버 오류 (HTTP ${res.status})`);
    }

    const data = await res.json();
    const repos = data
      .filter(({ fork }) => !fork) // 포크한 저장소 제외
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, CONFIG.MAX_PROJECTS);

    if (repos.length === 0) {
      setProjectsState({ status: 'empty', items: [] });
      return;
    }
    setProjectsState({ status: 'success', items: repos, filter: FILTER_ALL });
  } catch (err) {
    // 네트워크 끊김 등 fetch 자체 실패 시 TypeError
    const message = err instanceof TypeError ? '네트워크 연결을 확인해주세요.' : err.message;
    setProjectsState({ status: 'error', error: message });
  }
};

// 이벤트 위임: 동적으로 생기는 버튼은 부모에 리스너 하나만 단다.
projectsContainer.addEventListener('click', (event) => {
  if (event.target.closest('#retry-btn')) fetchProjects();
});

// 흐름 ④ 필터 클릭 → state.projects.filter 변경 → 목록 재렌더링
filtersContainer.addEventListener('click', (event) => {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;
  setProjectsState({ filter: btn.dataset.filter });
});

/* =========================================================
   흐름 ⑤ 폼 입력 → 유효성 상태 변경 → 에러 메시지 표시/숨김
   ========================================================= */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  name: (value) => {
    if (!value.trim()) return '이름을 입력해주세요.';
    if (value.trim().length < 2) return '이름은 2자 이상 입력해주세요.';
    return '';
  },
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해주세요.';
    if (!EMAIL_REGEX.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
    return '';
  },
  message: (value) => {
    if (!value.trim()) return '메시지를 입력해주세요.';
    if (value.trim().length < 10) return `메시지는 10자 이상 입력해주세요. (현재 ${value.trim().length}자)`;
    return '';
  },
};

const renderForm = () => {
  const { errors, touched, submitted } = state.form;

  Object.entries(errors).forEach(([field, message]) => {
    const input = form.elements[field];
    const group = input.closest('.form-group');
    const errorEl = $(`#${field}-error`);
    const show = touched[field]; // 건드린 필드만 에러 표시

    errorEl.textContent = show ? message : '';
    group.classList.toggle('invalid', show && Boolean(message));
    group.classList.toggle('valid', show && !message);
    input.setAttribute('aria-invalid', String(show && Boolean(message)));
  });

  // 성공 메시지: 상태에 따라 클래스 추가(add) / 제거(remove)
  if (submitted) {
    formSuccess.textContent = '상담 신청이 접수되었습니다. 빠르게 연락드리겠습니다. 감사합니다 🙌';
    formSuccess.classList.add('show');
  } else {
    formSuccess.textContent = '';
    formSuccess.classList.remove('show');
  }
};

const validateField = (field) => {
  const value = state.form.values[field];
  state.form.errors[field] = validators[field](value);
};

// input 이벤트: 타이핑할 때마다 상태 갱신
form.addEventListener('input', (event) => {
  const { name, value } = event.target;
  if (!(name in state.form.values)) return;

  state.form.values[name] = value;
  state.form.touched[name] = true;
  state.form.submitted = false;
  validateField(name);
  renderForm();
});

// submit 이벤트: 기본 동작(페이지 새로고침) 막고 전체 검증
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = Object.keys(state.form.values);
  fields.forEach((field) => {
    state.form.touched[field] = true;
    validateField(field);
  });

  const isValid = fields.every((field) => !state.form.errors[field]);

  if (!isValid) {
    state.form.submitted = false;
    renderForm();
    const firstInvalid = fields.find((field) => state.form.errors[field]);
    form.elements[firstInvalid].focus();
    return;
  }

  // 성공: 실제 서버 전송은 없으므로 상태만 초기화
  form.reset();
  state.form = {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { name: false, email: false, message: false },
    submitted: true,
  };
  renderForm();
});

/* =========================================================
   초기화
   ========================================================= */
const init = () => {
  $('#year').textContent = new Date().getFullYear();
  renderTheme();
  renderMenu();
  handleScroll();
  observeReveal($$('.reveal'));
  fetchProjects();
};

init();
