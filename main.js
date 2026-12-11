/* main.js — ใช้ร่วมกันทุกหน้า: Navbar, Footer, กรองผลงาน, Modal, Lightbox */
const NAV = [
  ['index', 'หน้าแรก'],
  ['about', 'ประวัติส่วนตัว'],
  ['projects', 'ผลงาน'],
  ['activities', 'กิจกรรมและเกียรติบัตร'],
  ['contact', 'ติดต่อ']
];
const page = document.body.dataset.page;

document.head.insertAdjacentHTML('beforeend',
  '<link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600&display=swap" rel="stylesheet">' +
  '<style>body{font-family:Prompt,sans-serif}</style>');

const links = cls => NAV.map(([p, t]) =>
  `<a href="${p}.html" class="${cls} ${p === page ? 'text-white font-medium border-b-2 border-sky-300' : 'text-blue-200 hover:text-white'}">${t}</a>`
).join('');

document.getElementById('nav').innerHTML = `
<header class="sticky top-0 z-40 bg-blue-950 shadow-lg">
  <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
    <a href="index.html" class="text-white font-semibold text-lg">พิชญาณี มีศรีสม</a>
    <nav class="hidden md:flex gap-7 text-sm">${links('py-1')}</nav>
    <button id="menuBtn" aria-label="เปิดเมนู" class="md:hidden text-white p-2">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </div>
  <nav id="mobileMenu" class="hidden md:hidden flex-col px-5 pb-4 gap-3 bg-blue-950 text-sm">${links('py-1 block')}</nav>
</header>`;

document.getElementById('foot').innerHTML = `
<footer class="bg-blue-950 text-blue-200 mt-20">
  <div class="max-w-6xl mx-auto px-5 py-10 grid gap-6 md:grid-cols-2 text-sm">
    <div>
      <p class="text-white font-semibold text-base">พิชญาณี มีศรีสม</p>
      <p class="mt-1">โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p>
      <p>Student Portfolio สำหรับยื่นสมัครเรียนต่อ TCAS</p>
    </div>
    <div class="md:text-right flex flex-wrap md:justify-end gap-x-6 gap-y-2">${links('')}</div>
  </div>
  <p class="border-t border-blue-900 text-center text-xs py-4">© 2026 พิชญาณี มีศรีสม</p>
</footer>`;

document.body.insertAdjacentHTML('beforeend', `
<div id="modal" class="hidden fixed inset-0 z-50 bg-black/70 items-center justify-center p-4">
  <div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
    <button data-close class="absolute top-3 right-3 bg-white/90 rounded-full w-9 h-9 text-xl leading-none" aria-label="ปิด">&times;</button>
    <img id="mImg" src="" alt="" class="w-full aspect-video object-cover rounded-t-xl">
    <div class="p-6">
      <h3 id="mTitle" class="text-xl font-semibold text-blue-950"></h3>
      <p id="mTag" class="text-sm text-sky-700 mt-1"></p>
      <p id="mDesc" class="mt-4 text-slate-600 leading-relaxed"></p>
    </div>
  </div>
</div>
<div id="lb" class="hidden fixed inset-0 z-50 bg-black/90 items-center justify-center p-4 cursor-zoom-out">
  <img id="lbImg" src="" alt="" class="max-h-[90vh] max-w-full rounded-lg">
</div>`);

const $ = id => document.getElementById(id);
const show = el => { el.classList.remove('hidden'); el.classList.add('flex'); };
const hide = el => { el.classList.add('hidden'); el.classList.remove('flex'); };

document.addEventListener('click', e => {
  if (e.target.closest('#menuBtn')) {
    $('mobileMenu').classList.toggle('hidden');
    $('mobileMenu').classList.toggle('flex');
    return;
  }
  const f = e.target.closest('[data-f]');
  if (f) {
    document.querySelectorAll('[data-f]').forEach(b => {
      const on = b === f;
      b.classList.toggle('bg-blue-900', on);
      b.classList.toggle('text-white', on);
      b.classList.toggle('bg-white', !on);
      b.classList.toggle('text-blue-900', !on);
    });
    document.querySelectorAll('[data-c]').forEach(c =>
      c.classList.toggle('hidden', f.dataset.f !== 'all' && c.dataset.c !== f.dataset.f));
    return;
  }
  const m = e.target.closest('[data-modal]');
  if (m) {
    $('mImg').src = m.dataset.img.replace('w=800', 'w=1200');
    $('mImg').alt = m.dataset.title;
    $('mTitle').textContent = m.dataset.title;
    $('mTag').textContent = m.dataset.tag;
    $('mDesc').textContent = m.dataset.desc;
    show($('modal'));
    return;
  }
  if (e.target === $('modal') || e.target.closest('[data-close]')) { hide($('modal')); return; }
  const l = e.target.closest('[data-lb]');
  if (l) {
    $('lbImg').src = l.querySelector('img').src.replace('w=800', 'w=1600');
    show($('lb'));
    return;
  }
  if (e.target.closest('#lb')) hide($('lb'));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { hide($('modal')); hide($('lb')); }
});

/* ถ้ารูปโหลดไม่ขึ้น จะแสดงกรอบสีฟ้าแทน ไม่ให้เป็นรูปแตก */
document.addEventListener('error', e => {
  const i = e.target;
  if (i.tagName === 'IMG' && !i.dataset.fb) {
    i.dataset.fb = 1;
    i.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect fill='%23dbeafe' width='800' height='600'/%3E%3Ctext x='400' y='310' text-anchor='middle' fill='%231e3a8a' font-size='32'%3EImage%3C/text%3E%3C/svg%3E";
  }
}, true);

/* ฟอร์มติดต่อ (ตัวอย่างเท่านั้น ยังไม่ส่งข้อมูลไปที่ใด) */
const form = $('contactForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  $('formMsg').textContent = 'ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อมา';
  form.reset();
});
