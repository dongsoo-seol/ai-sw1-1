# 🏢 한국창업인증원(KSCB) 소개 웹사이트

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 **한국창업인증원** 반응형 회사 소개 웹사이트입니다.
GitHub API로 저장소 목록을 불러오고, "**사용자 이벤트 → 상태 변경 → 화면 업데이트**" 흐름을 직접 구현했습니다.

## 🗂 섹션 구성

| 과제 요구 섹션 | 이 사이트에서 | 내용 |
|---|---|---|
| Hero | 메인 | 슬로건, CTA 버튼(서비스 보기 / 상담 문의) |
| About | 회사소개 | 회사 소개, 로고, 대표(설동수) 자격과 주요 경력 |
| Skills | 전문분야 | 경영 컨설팅, 창업 지도, 창업 인증, 정책자금 연계, 교육·직업훈련, 전담 멘토링 |
| Projects | 프로젝트 | GitHub API 연동 카드 + 언어별 필터 |
| Contact | 상담문의 | 연락처 카드(전화·이메일·주소) + 유효성 검사가 있는 상담 신청 폼 |
| Footer | 푸터 | 상호, 대표, 주소, 저작권, 연락 링크 |

브랜드 색상은 KSCB 로고에서 가져온 **블루(#0a6fc2) → 그린(#3aae4a)** 을 CSS 변수로 정의해 사용합니다.

- 🔗 **배포 URL**: https://dongsoo-seol.github.io/ai-sw1-1/
- 📦 **저장소**: https://github.com/dongsoo-seol/ai-sw1-1
- 📋 **평가용 산출물 정리**: [SUBMISSION.md](SUBMISSION.md) (요구사항별 근거 위치, 검증 결과, 과제 목표 설명)

---

## 📸 스크린샷

| 데스크톱 | 다크 모드 |
|---|---|
| ![데스크톱 Hero](images/screenshots/desktop.png) | ![다크 모드 Hero](images/screenshots/dark-hero.png) |
| ![데스크톱 Projects](images/screenshots/desktop-projects.png) | ![다크 모드 Projects](images/screenshots/dark.png) |

| 모바일 | 모바일 Projects |
|---|---|
| ![모바일](images/screenshots/mobile.png) | ![모바일 Projects](images/screenshots/mobile-projects.png) |

---

## 🛠 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`) |
| 스타일 | CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes) |
| 스크립트 | JavaScript ES6+ (화살표 함수, 구조분해 할당, 템플릿 리터럴, `map`/`filter`/`forEach`, `async/await`) |
| API | GitHub REST API `GET /users/{id}/repos` |
| 허용된 외부 리소스 | Google Fonts (Noto Sans KR), Font Awesome 아이콘 |
| 배포 | GitHub Pages |

## 📁 폴더 구조

```
portfolio/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 전체 스타일 (모바일 퍼스트)
├── js/
│   ├── theme-init.js   # 첫 렌더링 전 테마 적용 (깜빡임 방지)
│   └── main.js         # 상태 관리, 이벤트, API 연동 (defer)
└── images/
    ├── logo-kscb.png       # 네비게이션 로고 (KSCB 마크)
    ├── logo-kscb-full.png  # 회사소개 섹션 전체 로고
    ├── favicon.png         # 브라우저 탭 아이콘
    └── screenshots/    # README용 스크린샷
```

## ✨ 주요 기능

- **반응형 레이아웃**: 모바일 퍼스트, 브레이크포인트 `768px`(태블릿), `1024px`(데스크톱)
- **햄버거 메뉴**: 모바일에서 `classList.toggle('active')`로 열고 닫음. 메뉴 항목 클릭 시 자동으로 닫힘
- **부드러운 스크롤**: 앵커 클릭 시 `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })`
- **다크 모드**: `[data-theme="dark"]` CSS 변수 교체, `localStorage`에 저장해서 새로고침 후에도 유지
- **스크롤 애니메이션**: Intersection Observer로 요소가 보일 때 `.visible` 클래스 추가
- **GitHub Projects**: 로딩 / 성공 / 에러(재시도 버튼) / 빈 상태 UI
- **🎁 보너스: 언어별 필터링**: 저장소 언어로 필터 버튼을 자동 생성(개수 배지 포함, 언어 없는 저장소는 `기타`). `array.filter()`로 목록을 골라냄

  ![언어 필터 (Python 선택)](images/screenshots/filter.png)
- **폼 유효성 검사**: 필수값, 이메일 형식, 최소 길이 검사. 입력 필드 아래에 실시간 에러 메시지 표시

## ⚙️ 설정값 (기준값)

`js/main.js` 상단의 `CONFIG` 객체에서 바꿀 수 있습니다.

| 항목 | 값 | 설명 |
|---|---|---|
| `GITHUB_USERNAME` | `dongsoo-seol` | 저장소를 불러올 GitHub 사용자 이름 |
| `SCROLL_TOP_THRESHOLD` | **300px** | 이 값 이상 스크롤하면 스크롤 탑 버튼 표시 |
| `NAV_SCROLL_THRESHOLD` | **60px** | 이 값 이상 스크롤하면 네비게이션 배경 변경 |
| `REVEAL_THRESHOLD` | **0.2** | 요소가 20% 이상 보이면 등장 애니메이션 실행 |
| `MAX_PROJECTS` | 12 | 최대 표시 저장소 수 (포크 제외, 스타 순 정렬) |

## 🔄 상태 → 렌더링 흐름

모든 화면 변화는 `state` 객체를 바꾼 뒤 `render*()` 함수를 호출하는 한 가지 패턴을 따릅니다.

| # | 이벤트 | 상태 변경 | 렌더링 |
|---|---|---|---|
| 1 | 테마 버튼 `click` | `state.theme` = `'light'` ↔ `'dark'` (+ localStorage) | `renderTheme()` → `data-theme` 속성, 아이콘 |
| 2 | 햄버거 `click` | `state.menuOpen` 토글 | `renderMenu()` → `.active`, `aria-expanded` |
| 3 | 페이지 로드 / 재시도 `click` | `state.projects.status` = loading → success / error / empty | `renderProjects()` → 스피너 / 카드 / 에러 / 빈 상태 |
| 4 | 필터 버튼 `click` | `state.projects.filter` | `renderProjects()`, `renderFilters()` |
| 5 | 폼 `input` / `submit` | `state.form.values / errors / touched / submitted` | `renderForm()` → 에러 메시지, `.invalid` / `.valid` |

## ⚠️ GitHub API 레이트 리밋

인증 없이 호출하면 **시간당 60회** 제한이 있습니다. 한도를 넘으면 403 응답이 오고,
"프로젝트를 불러올 수 없습니다" 에러 UI와 함께 **다시 시도** 버튼이 표시됩니다.

## 🚀 실행 방법

1. VS Code에서 `portfolio` 폴더 열기 → `index.html` 우클릭 → **Open with Live Server**
2. 또는 함께 제공된 `PortfolioLauncher.exe` 실행 → **서버 시작하고 열기**

## 🌐 GitHub Pages 배포

1. GitHub에 새 저장소를 만들고 이 폴더의 내용을 push
2. 저장소 **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** 선택 후 Save
3. 1~2분 뒤 `https://dongsoo-seol.github.io/ai-sw1-1/`에서 접속 가능
