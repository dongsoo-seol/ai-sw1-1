# 📋 과제 산출물 정리: 나를 소개하는 웹페이지 처음부터 만들기

> 한국창업인증원(KSCB) 소개 웹사이트 · 순수 HTML / CSS / JavaScript
> 이 문서는 평가자가 **요구사항마다 어디를 보면 되는지** 바로 찾을 수 있게 정리한 것입니다.
> 링크를 누르면 해당 코드 줄로 이동합니다.

---

## 0. 제출 정보

| 항목 | 내용 |
|---|---|
| GitHub 저장소 | https://github.com/dongsoo-seol/ai-sw1-1 |
| 배포 사이트 (GitHub Pages) | https://dongsoo-seol.github.io/ai-sw1-1/ |
| 연동한 GitHub 계정 | `dongsoo-seol` ([js/main.js:5](js/main.js#L5)) |
| 확인 브라우저 | Chrome 최신 버전 (Windows) |
| 외부 리소스 | Google Fonts(Noto Sans KR), Font Awesome 아이콘만 사용 (과제에서 허용) |

---

## 1. 산출물 목록

```
ai-sw1-1/
├── index.html              메인 페이지 (시맨틱 마크업, 6개 섹션)
├── css/
│   └── style.css           전체 스타일 (CSS 변수, 다크 모드, Flex/Grid, 모바일 퍼스트)
├── js/
│   ├── theme-init.js       첫 화면을 그리기 전 저장된 테마 적용 (새로고침 깜빡임 방지)
│   └── main.js             상태 관리, 이벤트, GitHub API 연동, 폼 검증 (defer)
├── images/
│   ├── logo-kscb.png       네비게이션 로고
│   ├── logo-kscb-full.png  회사소개 섹션 로고
│   ├── favicon.png         브라우저 탭 아이콘
│   └── screenshots/        데스크톱 / 모바일 / 다크 모드 스크린샷
├── README.md               프로젝트 설명, 사용 기술, 배포 URL, 스크린샷
└── SUBMISSION.md           이 문서 (요구사항별 근거와 검증 결과)
```

---

## 2. 스크린샷 (제출물)

| 데스크톱 | 다크 모드 |
|---|---|
| ![데스크톱 메인](images/screenshots/desktop.png) | ![다크 모드 메인](images/screenshots/dark-hero.png) |
| ![데스크톱 프로젝트](images/screenshots/desktop-projects.png) | ![다크 모드 프로젝트](images/screenshots/dark.png) |
| ![데스크톱 회사소개](images/screenshots/desktop-about.png) | ![다크 모드 회사소개](images/screenshots/dark-about.png) |

| 모바일 (390px) | 모바일 프로젝트 | 언어 필터 (보너스) |
|---|---|---|
| ![모바일](images/screenshots/mobile.png) | ![모바일 프로젝트](images/screenshots/mobile-projects.png) | ![필터](images/screenshots/filter.png) |

---

## 3. 섹션 구성

이 사이트는 "나를 소개하는 웹페이지"를 **대표가 운영하는 기관(한국창업인증원)과 대표 본인을 소개하는 페이지**로 구성했습니다.

| 과제 요구 섹션 | 이 사이트 | 위치 | 내용 |
|---|---|---|---|
| Hero (인사말, CTA) | 메인 | [index.html:54](index.html#L54) | 슬로건, "서비스 보기"·"상담 문의" 버튼 |
| About (자기소개, 이미지) | 회사소개 | [index.html:67](index.html#L67) | 기관 소개, 로고 이미지, **대표 설동수 소개 카드**(자격, 주요 경력 7개) [index.html:87](index.html#L87) |
| Skills (목록) | 전문분야 | [index.html:115](index.html#L115) | 6개 분야 카드 목록 |
| Projects (GitHub API) | 프로젝트 | [index.html:131](index.html#L131) | `dongsoo-seol` 저장소 카드 + 언어 필터 |
| Contact (문의 폼) | 상담문의 | [index.html:145](index.html#L145) | 연락처 `<address>` + 이름·이메일·메시지 폼 |
| Footer (저작권, 소셜) | 푸터 | [index.html:188](index.html#L188) | 저작권, 주소, 전화·이메일·GitHub 링크 |

---

## 4. 기능 요구사항 체크리스트

### 4-1. 프로젝트 기본 구성
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| `index.html` / `css/` / `js/` / `images/` 역할 분리 | ✅ | 1번 산출물 목록 |
| 외부 스타일시트 연결 | ✅ | [index.html:17](index.html#L17) |
| 외부 JavaScript 연결 | ✅ | [index.html:22](index.html#L22) |
| VS Code + Live Server 개발 환경 | ✅ | VS Code에서 `index.html` 우클릭 → Open with Live Server로 실행 |

### 4-2. HTML 구조 (시맨틱 마크업)
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| `<header>` `<nav>` | ✅ | [index.html:26-27](index.html#L26-L27) |
| `<main>` | ✅ | [index.html:52](index.html#L52) |
| `<section>` (5개, 각 섹션) | ✅ | [index.html:54](index.html#L54), [67](index.html#L67), [115](index.html#L115), [131](index.html#L131), [145](index.html#L145) |
| `<article>` | ✅ | 대표 소개 [index.html:87](index.html#L87), 프로젝트 카드 [js/main.js:159](js/main.js#L159) |
| `<footer>` | ✅ | [index.html:188](index.html#L188) |
| 6개 섹션 포함 | ✅ | 3번 섹션 구성 표 |
| 네비게이션 앵커 링크 | ✅ | [index.html:34-37](index.html#L34-L37) (`href="#about"` 등) |
| 모든 이미지에 의미 있는 `alt` | ✅ | [index.html:29](index.html#L29), [72](index.html#L72) |
| `<label for>`와 `id` 매칭 | ✅ | [index.html:165](index.html#L165), [170](index.html#L170), [175](index.html#L175) |
| (추가) 연락처 `<address>`, `h1` 1개 + 제목 계층 h1→h2→h3→h4 | ✅ | [index.html:152](index.html#L152) |

### 4-3. CSS 스타일링
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| 외부 스타일시트 `css/style.css` | ✅ | [css/style.css](css/style.css) |
| `:root` 변수 (색상·폰트·간격) | ✅ | [css/style.css:4](css/style.css#L4) |
| 다크 모드 변수 `[data-theme="dark"]` | ✅ | [css/style.css:46](css/style.css#L46) |
| 네비게이션 **Flexbox** (로고 왼쪽, 메뉴 오른쪽) | ✅ | [css/style.css:148](css/style.css#L148) `justify-content: space-between` |
| Projects 카드 **Grid** (`auto-fit`, `minmax`) | ✅ | [css/style.css:339-341](css/style.css#L339-L341) `repeat(auto-fit, minmax(280px, 1fr))` |
| 모바일 퍼스트 (`min-width`만 사용) | ✅ | `max-width` 미디어 쿼리 0개 |
| 브레이크포인트 768px / 1024px | ✅ | [css/style.css:510](css/style.css#L510), [544](css/style.css#L544) |
| 모바일: 메뉴 숨김 + 햄버거 표시 | ✅ | [css/style.css:167](css/style.css#L167), 태블릿 이상에서 햄버거 숨김 [516](css/style.css#L516) |
| 버튼·카드 hover + transition | ✅ | 버튼 [css/style.css:114](css/style.css#L114), 카드 [355](css/style.css#L355) |
| 카드 box-shadow | ✅ | [css/style.css:345](css/style.css#L345) |

### 4-4. JavaScript 기초 (DOM & 이벤트)
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| `defer`로 연결 | ✅ | [index.html:22](index.html#L22) |
| `var` 미사용, `const`/`let`만 | ✅ | `var` 0회 |
| `onclick` 속성 미사용, `addEventListener` | ✅ | HTML의 `onclick` 0회 |
| `querySelector` / `querySelectorAll` | ✅ | [js/main.js:36-37](js/main.js#L36-L37) |
| `textContent` / `innerHTML` | ✅ | [js/main.js:346](js/main.js#L346), [230](js/main.js#L230) |
| `classList.add` / `remove` / `toggle` | ✅ | add [347](js/main.js#L347) · remove [350](js/main.js#L350) · toggle [js/main.js:84](js/main.js#L84) |
| `click` 이벤트 | ✅ | [js/main.js:74](js/main.js#L74), [92](js/main.js#L92) 등 |
| `submit` 이벤트 | ✅ | [js/main.js:372](js/main.js#L372) |
| `scroll` 이벤트 | ✅ | [js/main.js:127](js/main.js#L127) |
| `input` 이벤트 | ✅ | [js/main.js:360](js/main.js#L360) |
| `event.preventDefault()` | ✅ | 앵커 [js/main.js:106](js/main.js#L106), 폼 [373](js/main.js#L373) |

### 4-5. 인터랙션 (기준값은 [js/main.js:4-10](js/main.js#L4-L10) `CONFIG`에 정의, README에도 명시)
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| 햄버거 메뉴: 클릭 시 열림 / 다시 클릭 시 닫힘, `classList.toggle('active')` | ✅ | [js/main.js:82-95](js/main.js#L82-L95), CSS [style.css:180](css/style.css#L180) |
| 부드러운 스크롤 | ✅ | [js/main.js:100-116](js/main.js#L100-L116) `scrollIntoView({ behavior: 'smooth' })` |
| 스크롤 탑 버튼: **300px** 이상 표시, 클릭 시 맨 위 | ✅ | [js/main.js:121-131](js/main.js#L121-L131) |
| 네비 배경 변경: **60px** 이상 | ✅ | [js/main.js:123](js/main.js#L123), CSS [style.css:142](css/style.css#L142) |
| 다크 모드 토글 + localStorage 저장, 새로고침 후 유지 | ✅ | 저장 [js/main.js:70](js/main.js#L70), 복원 [js/theme-init.js:4](js/theme-init.js#L4) |
| 스크롤 애니메이션 Intersection Observer, threshold **0.2** | ✅ | [js/main.js:136](js/main.js#L136), [8](js/main.js#L8) |

### 4-6. 폼 UX
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| 이름·이메일·메시지 문의 폼 | ✅ | [index.html:163](index.html#L163) |
| 필수값 검증 (빈 필드 제출 불가) | ✅ | [js/main.js:311](js/main.js#L311) `validators` |
| 이메일 형식 검증 | ✅ | [js/main.js:309](js/main.js#L309) 정규식 |
| 에러 메시지를 입력 필드 근처에 표시 | ✅ | 각 입력칸 아래 `<p class="form-error">`, `aria-describedby`로 연결 |
| `preventDefault()` + 성공 메시지 | ✅ | [js/main.js:372-](js/main.js#L372) |

### 4-7. ES6+ 문법 & 배열 메서드
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| 화살표 함수 | ✅ | 전체 함수가 화살표 함수 (예: [js/main.js:59](js/main.js#L59)) |
| 템플릿 리터럴로 HTML 생성 | ✅ | [js/main.js:159](js/main.js#L159) `createCard` |
| 구조분해 할당 | ✅ | 매개변수 `({ name, description, ... })` [159](js/main.js#L159), `const { theme } = state` [60](js/main.js#L60) |
| `map`: GitHub 데이터 → 카드 | ✅ | [js/main.js:230](js/main.js#L230) |
| `filter`: 조건별 프로젝트 | ✅ | [js/main.js:188](js/main.js#L188), 포크 제외 [js/main.js:278](js/main.js#L278) |
| `forEach`: 배열 순회 | ✅ | [js/main.js:100](js/main.js#L100) 등 |

### 4-8. 비동기 처리 & API 연동
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| `fetch` + `async/await` | ✅ | [js/main.js:258-262](js/main.js#L258-L262) |
| 엔드포인트 `https://api.github.com/users/{아이디}/repos` | ✅ | [js/main.js:262](js/main.js#L262) |
| 로딩 상태 (스피너 + "로딩 중...") | ✅ | [js/main.js:196](js/main.js#L196) |
| 성공 상태 (카드 리스트) | ✅ | [js/main.js:230](js/main.js#L230) |
| 에러 상태 ("프로젝트를 불러올 수 없습니다" + 재시도 버튼) | ✅ | [js/main.js:205](js/main.js#L205), 재시도 [296](js/main.js#L296) |
| 빈 상태 ("표시할 프로젝트가 없습니다") | ✅ | [js/main.js:220](js/main.js#L220) |
| `try/catch` | ✅ | [js/main.js:287](js/main.js#L287) |
| 레이트 리밋(403) 시 에러 UI | ✅ | [js/main.js:266](js/main.js#L266) |

### 4-9. 상태 관리 패턴 (요구 3개 이상 → **5개** 구현)
모든 화면 변화는 **이벤트 → `state` 객체 변경 → `render*()` 함수가 DOM 갱신** 한 가지 패턴을 따릅니다. 상태 객체는 [js/main.js:16](js/main.js#L16)에 있습니다.

| # | 이벤트 | 상태 변경 | 렌더링 |
|---|---|---|---|
| 1 | 테마 버튼 `click` | `state.theme` (+ localStorage) | `renderTheme()` [59](js/main.js#L59) → `data-theme`, 아이콘 |
| 2 | 햄버거 `click` | `state.menuOpen` | `renderMenu()` [82](js/main.js#L82) → `.active`, `aria-expanded` |
| 3 | 페이지 로드·재시도 `click` | `state.projects.status`: loading → success / error / empty | `renderProjects()` [193](js/main.js#L193) |
| 4 | 필터 버튼 `click` (선택 과제) | `state.projects.filter` | `renderProjects()` + `renderFilters()` [234](js/main.js#L234) |
| 5 | 폼 `input` / `submit` | `state.form` (values / errors / touched / submitted) | `renderForm()` [329](js/main.js#L329) |

### 4-10. 보너스: 프로젝트 필터링
| 요구사항 | 충족 | 근거 |
|---|:-:|---|
| 언어별 필터 버튼 | ✅ | 저장소 언어로 버튼 자동 생성 + 개수 배지 + `기타`(언어 없음) [js/main.js:234](js/main.js#L234) |
| `array.filter()` 활용 | ✅ | [js/main.js:181-191](js/main.js#L181-L191) |

### 4-11. 제약 사항
| 제약 | 충족 | 근거 |
|---|:-:|---|
| React·Vue·jQuery·Bootstrap·Tailwind 미사용 | ✅ | 외부 리소스는 Google Fonts, Font Awesome뿐 ([index.html:10-14](index.html#L10-L14)) |
| 인라인 스타일 `style="..."` 금지 | ✅ | HTML에 0회 |
| HTML `onclick` 금지 | ✅ | 0회 |
| `var` 금지 | ✅ | 0회 |
| 최신 Chrome에서 정상 동작 | ✅ | 5번 검증 결과 |
| 403 응답 시 에러 UI | ✅ | 4-8 참고 |

---

## 5. 검증 결과

Chrome에서 자동 테스트로 확인했습니다. 버튼 클릭, 스크롤, 새로고침, 입력을 실제로 실행했고, API 상태는 `fetch` 응답을 바꿔서 재현했습니다.

### 5-1. 정적 검사: 63개 항목 통과
폴더 구조, defer, 시맨틱 태그, 앵커, alt, label↔id, 인라인 style·onclick·var 0회, CSS 변수·다크 변수, Flex/Grid, 모바일 퍼스트 브레이크포인트, 필수 DOM API·이벤트·배열 메서드, fetch·async·try/catch, 403 처리, 기준값, README 항목, 스크린샷 파일 존재.

### 5-2. 동작 테스트: 28개 항목 통과
| 영역 | 테스트 | 결과 |
|---|---|:-:|
| 햄버거 | 390px에서 버튼 보임 / 처음엔 메뉴 숨김 | ✅ |
| | 클릭 → `.active` + `aria-expanded=true` + 메뉴 펼쳐짐 | ✅ |
| | 다시 클릭 → 닫힘 / 메뉴 항목 클릭 → 자동 닫힘 + 해당 섹션 이동 | ✅ |
| | 1280px에서 햄버거 숨김, 메뉴 가로 표시 | ✅ |
| 스크롤 | 메뉴 클릭 → 부드럽게 이동 (도중 위치 23px → 도착 2247px) | ✅ |
| | 네비 배경: 59px 변화 없음 / **60px** 변경 | ✅ |
| | 탑 버튼: 299px 숨김 / **300px** 표시, 클릭 → 맨 위(0px) | ✅ |
| | Intersection Observer → 화면에 들어온 요소에 `.visible` 추가 | ✅ |
| 다크 모드 | 클릭 → `data-theme` light→dark, localStorage `theme=dark` | ✅ |
| | **새로고침 후 dark 유지** (배경색 rgb(15, 23, 42)) | ✅ |
| API 상태 | 로딩: 스피너 + "로딩 중..." | ✅ |
| | 403: "프로젝트를 불러올 수 없습니다. API 요청 한도(시간당 60회)를 초과했습니다." + 다시 시도 | ✅ |
| | 다시 시도 클릭 → 재요청 → 빈 상태 "표시할 프로젝트가 없습니다" | ✅ |
| | 네트워크 오류 → "네트워크 연결을 확인해주세요" / 404 → "사용자를 찾을 수 없습니다" | ✅ |
| | 성공 렌더링 + 외부 데이터 HTML 이스케이프(XSS 방지) | ✅ |
| 필터 | All 5 → Python 클릭 시 2개(mini-npu, quiz-game), 개수 합 일치 | ✅ |
| 폼 | 빈 제출 → 에러 3개, 성공 메시지 없음, `preventDefault` 동작 | ✅ |
| | 첫 에러 칸으로 포커스, 에러 칸 빨간 테두리(`.invalid`) | ✅ |
| | 입력 중 실시간 검증 (이메일 형식, 메시지 10자 이상) | ✅ |
| | 정상 제출 → 성공 메시지(`classList.add`) + 입력 초기화 | ✅ |
| | 다시 입력 → 성공 메시지 숨김(`classList.remove`) | ✅ |

---

## 6. 평가자를 위한 직접 확인 방법

| 확인할 것 | 방법 |
|---|---|
| 반응형 / 햄버거 | F12 → 기기 툴바(Ctrl+Shift+M) → iPhone 등 선택 → ☰ 클릭 |
| 다크 모드 유지 | 🌙 클릭 → F5 → 유지 확인 (F12 → Application → Local Storage → `theme`) |
| 네비 배경 / 탑 버튼 | 스크롤 60px 이상 → 헤더 배경 생김, 300px 이상 → 오른쪽 아래 ↑ 버튼 |
| 로딩 상태 | F12 → Network → **Slow 3G** → 새로고침 → 프로젝트 영역 스피너 |
| 에러 상태 | F12 → Network → **Offline** → 새로고침 → 에러 메시지 + 다시 시도 |
| 빈 상태 | 프로젝트 필터가 0개가 되는 경우, 또는 `CONFIG.GITHUB_USERNAME`을 저장소가 없는 계정으로 변경 |
| 폼 검증 | 빈 칸으로 "상담 신청" → 에러 3개 / `abc@` 입력 → 형식 에러 / 정상 입력 → 성공 메시지 |

---

## 7. 과제 목표: 설명 요약

**① 시맨틱 태그를 쓰는 이유와 구조 설계 기준**
스크린 리더가 `header`·`nav`·`main`·`footer`를 랜드마크로 인식해 **접근성**이 좋아지고, 검색엔진이 본문을 이해해 **SEO**에 유리하며, 코드만 봐도 구조가 보여 **유지보수**가 쉽습니다. 설계 기준은 "이 영역의 역할이 무엇인가"입니다. 제목이 있는 주제 단위는 `section`, 떼어 내도 의미가 통하는 카드는 `article`, 연락처는 `address`, 이동은 `a`, 동작은 `button`을 쓰고, 배치만 하는 상자에만 `div`를 썼습니다.

**② Flexbox와 Grid의 차이, 선택 기준**
Flexbox는 **1차원**(한 줄 정렬, 콘텐츠 크기 중심), Grid는 **2차원**(행과 열의 틀 중심)입니다. 네비게이션(로고↔메뉴), 버튼 묶음, 회사소개(로고+글)는 Flex를 썼습니다. 프로젝트 카드와 전문분야 카드처럼 격자로 나열하는 곳은 Grid를 썼고, `auto-fit + minmax(280px, 1fr)`로 미디어 쿼리 없이 1→2→3열이 자동으로 바뀝니다.

**③ querySelector → addEventListener 흐름**
CSS 선택자로 요소를 찾아 변수에 담고([main.js:36](js/main.js#L36)), 그 요소에 "이벤트 이름 + 실행할 함수"를 등록합니다. 이벤트가 생기면 브라우저가 그 함수를 호출하면서 `event` 객체를 넘깁니다. 렌더링 때마다 새로 생기는 버튼(재시도, 필터)은 변하지 않는 부모에 리스너를 하나만 달고 `event.target.closest()`로 판단하는 **이벤트 위임**을 썼습니다.

**④ 화살표 함수, 구조분해 할당, map/filter가 필요한 이유**
화살표 함수는 콜백을 짧게 씁니다. 구조분해는 API 객체에서 필요한 값(`name`, `language`…)만 꺼냅니다. `map`은 데이터 배열을 HTML 카드 배열로 **변환**하고, `filter`는 원본을 바꾸지 않고 조건에 맞는 것만 **골라냅니다**. 그래서 필터를 'All'로 되돌릴 때 API를 다시 부를 필요가 없습니다.

**⑤ fetch + async/await, 상태별 UI 표현**
요청 전에 `status='loading'`(스피너)로 바꾸고, `await fetch`로 응답을 기다립니다. `fetch`는 403·404에서도 에러를 던지지 않으므로 `res.status`를 직접 검사해 `throw`하고, `catch`에서 `status='error'`(메시지+재시도)로 바꿉니다. 데이터가 있으면 `'success'`(카드), 없으면 `'empty'`입니다. `renderProjects()`는 status 값만 보고 해당 화면을 그립니다.

**⑥ 이벤트 → 상태 변경 → DOM 업데이트 (React의 기초)**
다크 모드를 예로 들면, `click` → `state.theme='dark'` + localStorage 저장 → `renderTheme()`가 `<html data-theme="dark">`로 바꾸고, CSS 변수가 사이트 전체 색을 바꿉니다. 화면을 직접 고치지 않고 **상태만 바꾸면 render 함수가 그린다**는 점이 React의 `useState`와 리렌더링이 자동화하는 흐름과 같습니다.
