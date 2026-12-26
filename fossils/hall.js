/* 화석 전시실 공통: 전시실 정보, 지질 시대 띠, 표본 카드 */
const ROOMS = {
  pre:   { name: '선캄브리아 시대관', span: '약 46억 ~ 5억 3,900만 년 전', periods: [] },
  paleo: { name: '고생대관', span: '약 5억 3,900만 ~ 2억 5,200만 년 전',
           periods: ['캄브리아기', '오르도비스기', '실루리아기', '데본기', '석탄기', '페름기'] },
  meso:  { name: '중생대관', span: '약 2억 5,200만 ~ 6,600만 년 전', periods: ['트라이아스기', '쥐라기', '백악기'] },
  ceno:  { name: '신생대관', span: '약 6,600만 년 전 ~ 현재', periods: ['고진기', '신진기', '제4기'] }
};
/* 기의 시작 연대(국제층서위원회 연대표, 약값) */
const PERIOD_SPAN = {
  '캄브리아기': '약 5억 3,900만 ~ 4억 8,500만 년 전', '오르도비스기': '약 4억 8,500만 ~ 4억 4,400만 년 전',
  '실루리아기': '약 4억 4,400만 ~ 4억 1,900만 년 전', '데본기': '약 4억 1,900만 ~ 3억 5,900만 년 전',
  '석탄기': '약 3억 5,900만 ~ 2억 9,900만 년 전', '페름기': '약 2억 9,900만 ~ 2억 5,200만 년 전',
  '트라이아스기': '약 2억 5,200만 ~ 2억 100만 년 전', '쥐라기': '약 2억 100만 ~ 1억 4,500만 년 전',
  '백악기': '약 1억 4,500만 ~ 6,600만 년 전', '고진기': '약 6,600만 ~ 2,300만 년 전',
  '신진기': '약 2,300만 ~ 260만 년 전', '제4기': '약 260만 년 전 ~ 현재'
};
/* 지질 시대 영어 병기 */
const EN = {
  '선캄브리아 시대': 'Precambrian', '고생대': 'Paleozoic Era', '중생대': 'Mesozoic Era', '신생대': 'Cenozoic Era',
  '캄브리아기': 'Cambrian', '오르도비스기': 'Ordovician', '실루리아기': 'Silurian', '데본기': 'Devonian', '석탄기': 'Carboniferous', '페름기': 'Permian',
  '트라이아스기': 'Triassic', '쥐라기': 'Jurassic', '백악기': 'Cretaceous', '고진기': 'Paleogene', '신진기': 'Neogene', '제4기': 'Quaternary',
  '에오세': 'Eocene', '마이오세': 'Miocene', '플라이스토세': 'Pleistocene'
};
const ROOM_EN = { pre: 'Precambrian', paleo: 'Paleozoic Era', meso: 'Mesozoic Era', ceno: 'Cenozoic Era' };
/* '신생대 신진기 마이오세 전기(…)' → 'Cenozoic Era · Neogene · Early Miocene' */
function eraEn(era) {
  const words = era.replace(/\(.*$/, '').trim().split(/\s+/);
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (EN[w]) { const early = words[i + 1] === '전기' ? 'Early ' : words[i + 1] === '후기' ? 'Late ' : ''; out.push(early + EN[w]); }
  }
  return out.join(' · ');
}
const byN = n => FOSSILS.find(f => f.n === n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function badges(f) {
  const b = [];
  if (f.own) b.push(`<span class="badge own">${esc(MUSEUM.badgeOwn)}</span>`);
  else b.push(`<span class="badge ref">${esc(MUSEUM.badgeRef)}</span>`);
  if (f.tags.includes('레플리카')) b.push('<span class="badge rep">복제품</span>');
  if (f.tags.includes('현생')) b.push('<span class="badge now">현생 표본</span>');
  if (f.note) b.push('<span class="badge self">선생님 채집</span>');
  return `<span class="badges">${b.join('')}</span>`;
}
function card(f, from, withId = true) {
  const q = from ? `&from=${from}` : '';
  return `<a class="spec"${withId ? ` id="f-${f.n}"` : ''} href="specimen.html?n=${f.n}${q}">
    <img class="ph" src="img/${String(f.n).padStart(2, '0')}-t.jpg" alt="${esc(f.name)} 사진" loading="lazy" width="480" height="480">
    <span class="tx"><span class="no">No. ${String(f.n).padStart(2, '0')}</span><b>${esc(f.name)}</b><span class="en" lang="en">${esc(f.en)}</span>${f.sci ? `<i>${esc(f.sci)}</i>` : ''}
    <small>${esc(f.period || f.era)}${f.period ? ` <span lang="en">${EN[f.period]}</span>` : ''}</small>${badges(f)}</span></a>`;
}
function band(cur) {
  return `<nav class="band" aria-label="지질 시대">` + ['pre', 'paleo', 'meso', 'ceno'].map(k =>
    `<a class="${k}${k === cur ? ' on' : ''}" href="room.html?r=${k}"${k === cur ? ' aria-current="page"' : ''}>${ROOMS[k].name.replace('관', '')}<span class="enb" lang="en">${ROOM_EN[k]}</span></a>`).join('') + `</nav>`;
}
/* 특별관에 놓인 표본 (표본 정보는 data.js 한곳에만 있고, 여기서는 번호만 고름) */
const SPECIAL = {
  ceph: { name: '두족류관', page: 'cephalopods.html', parts: [
    { t: '1부 곧은 껍데기에서 시작', d: '초기 두족류는 곧은 원뿔 모양 껍데기를 가졌어요.', n: [13] },
    { t: '2부 봉합선이 점점 복잡해져요', d: '껍데기 속 칸막이(격벽)가 바깥벽과 만나는 선을 봉합선이라고 해요. 고니아타이트 → 세라타이트 → 암모나이트로 갈수록 복잡해져요.', n: [17, 18, 21] },
    { t: '3부 암모나이트의 다양한 모습', d: '주름, 돌기, 단면, 다른 광물로 바뀐 화석까지 여러 암모나이트를 비교해 보세요.', n: [19, 20, 22, 23, 24, 25, 26] },
    { t: '4부 껍데기가 몸속으로', d: '오징어처럼 껍데기가 몸속으로 들어간 두족류도 있어요.', n: [33, 30] },
    { t: '5부 앵무조개와 살아 있는 두족류', d: '지금도 바다에 사는 두족류의 껍데기와 비교해 보세요.', n: [27, 28, 29] }
  ] },
  cam: { name: '캄브리아기 대폭발', page: 'cambrian.html', parts: [
    { t: '캄브리아기의 바다', d: '', n: [4, 5, 14] }
  ] }
};
const specialList = k => SPECIAL[k].parts.flatMap(p => p.n);
/* 표본 화면에서 돌아오면(주소 끝 #f-번호) 방금 본 표본 자리로 가서 잠깐 빛나게 함 */
function jumpToHash() {
  const el = location.hash && document.getElementById(location.hash.slice(1));
  if (!el) return;
  el.scrollIntoView({ block: 'start' });   /* 위쪽 여백은 hall.css의 scroll-margin-top */
  el.classList.add('here');
  setTimeout(() => el.classList.remove('here'), 2200);
}
