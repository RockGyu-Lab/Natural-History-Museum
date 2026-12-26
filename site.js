/* 박물관 이름과 표지 이름 설정: 이름을 바꿀 때는 이 파일만 고치면 모든 페이지에 함께 반영됩니다.
   (2026-12-26 정함: 약 2년 동안 '설국' 이름을 쓰고, 그 뒤 확장하면서 바꿀 수 있음) */
const MUSEUM = {
  name: '설국 자연사박물관',               // 화면에 보이는 박물관 이름
  en: 'SGHS Natural History Museum',      // 영문 이름
  badgeOwn: '설국 소장',                   // 실물 표본 표지
  badgeRef: '자료 전시'                    // 그림·외부 자료 표지
};
/* data-museum="name|en|badgeOwn|badgeRef" 가 붙은 곳에 이름을 넣고, 문서 제목의 {name}도 바꿈 */
document.querySelectorAll('[data-museum]').forEach(el => { el.textContent = MUSEUM[el.dataset.museum] ?? el.textContent; });
document.title = document.title.replace('{name}', MUSEUM.name);
