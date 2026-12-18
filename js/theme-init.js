// 페이지가 그려지기 "전에" 저장된 테마를 적용해 새로고침 시 흰 화면 깜빡임을 막는다.
// (defer 없이 <head>에서 실행됨. 전체 로직은 main.js에 있음)
(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved ?? (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
