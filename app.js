const courses = [
  {
    id: 'smm', cat: 'kontent', img: 'smm.jpg', title: 'SMM va target reklama',
    text: 'Kontent-reja, Reels uchun ssenariy, Instagram va Telegramda reklama sozlash, natijani hisoblash.',
    months: 3, days: 'Dush, Chor · 19:00', price: 890000, mentor: 'Dilnoza Ergasheva', seats: 4
  },
  {
    id: 'dizayn', cat: 'dizayn', img: 'dizayn.jpg', title: 'Grafik dizayn',
    text: 'Logotip, brend uslubi, ijtimoiy tarmoqlar uchun postlar va qadoq. Figma va Adobe Illustrator.',
    months: 5, days: 'Sesh, Pay · 19:00', price: 990000, mentor: 'Rustam Qodirov', seats: 6
  },
  {
    id: 'mobilografiya', cat: 'video', img: 'mobilografiya.jpg', title: 'Mobilografiya',
    text: 'Telefonda suratga olish va montaj: yorugʻlik, kadr, ovoz, CapCut. Biznes uchun qisqa videolar.',
    months: 2, days: 'Shanba · 11:00', price: 690000, mentor: 'Behruz Islomov', seats: 2
  },
  {
    id: 'foto', cat: 'video', img: 'foto.jpg', title: 'Fotografiya: noldan studiyagacha',
    text: 'Kamera sozlamalari, portret va predmet suratga olish, studiya chiroqlari, Lightroom.',
    months: 3, days: 'Sesh, Pay · 19:30', price: 940000, mentor: 'Behruz Islomov', seats: 5
  },
  {
    id: 'podkast', cat: 'kontent', img: 'podkast.jpg', title: 'Podkast va ovoz yozish',
    text: 'Mavzu tanlash, mehmon bilan suhbat, mikrofon va xona, ovozni tozalash va chiqarish.',
    months: 2, days: 'Yakshanba · 12:00', price: 650000, mentor: 'Dilnoza Ergasheva', seats: 7
  }
];

// Vebinarlar sanasi bugundan hisoblanadi, shuning uchun roʻyxat hech qachon eskirmaydi
function nextWeekday(day, hour, minute, weeksAhead = 0) {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  let add = (day - d.getDay() + 7) % 7;
  if (add === 0 && d < new Date()) add = 7;
  d.setDate(d.getDate() + add + weeksAhead * 7);
  return d;
}

const events = [
  { title: 'Telefonda mahsulotni qanday suratga olish kerak', who: 'Behruz Islomov', date: nextWeekday(4, 19, 0), img: 'mobilografiya.jpg' },
  { title: 'Kichik biznes uchun kontent-reja: bir oylik namuna', who: 'Dilnoza Ergasheva', date: nextWeekday(2, 19, 30, 1), img: 'vebinar.jpg' },
  { title: 'Logotip buyurtma qilganda nimalarni soʻrash kerak', who: 'Rustam Qodirov', date: nextWeekday(6, 11, 0, 1), img: 'dizayn.jpg' }
].sort((a, b) => a.date - b.date);

const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const weekdays = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const som = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' soʻm';
const pad = (n) => String(n).padStart(2, '0');

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

function formHtml(prefix) {
  return `
    <label>Ismingiz<input type="text" name="name" autocomplete="name"></label>
    <label>Telefon raqamingiz<input type="tel" name="phone" autocomplete="tel" placeholder="+998"></label>
    <label>Qiziqtirgan yoʻnalish
      <select name="course">
        ${courses.map((c) => `<option value="${c.id}">${c.title}</option>`).join('')}
        <option value="bilmayman">Hali bilmayman</option>
      </select>
    </label>
    <input type="hidden" name="event">
    <p class="form-error" role="alert"></p>
    <button class="btn btn-accent btn-block" type="submit">${prefix}</button>
    <p class="form-hint">Raqamingizni hech kimga bermaymiz.</p>`;
}

function handleForm(form, onDone) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const digits = form.elements.phone.value.replace(/\D/g, '');
    const err = form.querySelector('.form-error');
    if (name.length < 2) { err.textContent = 'Ismingizni yozing.'; form.elements.name.focus(); return; }
    if (!(digits.length === 9 || (digits.length === 12 && digits.startsWith('998')))) {
      err.textContent = 'Telefon raqam toʻliq emas. Masalan: +998 90 123 45 67';
      form.elements.phone.focus();
      return;
    }
    err.textContent = '';
    const ev = form.elements.event.value;
    form.reset();
    onDone(name, ev);
  });
}

let cat = 'all';
function renderCourses() {
  const list = courses.filter((c) => cat === 'all' || c.cat === cat);
  $('#courses').innerHTML = list.map((c) => `
    <article class="course">
      <div class="course-img">
        <img src="img/${c.img}" alt="" loading="lazy" width="960" height="640">
        ${c.seats <= 3 ? `<span class="seats">${c.seats} ta joy qoldi</span>` : ''}
      </div>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
      <dl class="course-meta">
        <div><dt>Davomiyligi</dt><dd>${c.months} oy</dd></div>
        <div><dt>Darslar</dt><dd>${c.days}</dd></div>
        <div><dt>Ustoz</dt><dd>${c.mentor}</dd></div>
      </dl>
      <div class="course-foot">
        <span class="price">${som(c.price)} <small>/ oy</small></span>
        <button class="btn btn-dark btn-sm" data-consult="${c.id}">Yozilish</button>
      </div>
    </article>`).join('');
}

function renderEvents() {
  $('#events').innerHTML = events.map((e, i) => `
    <article class="event">
      <div class="event-date">
        <strong>${e.date.getDate()}</strong>
        <span>${months[e.date.getMonth()]}</span>
      </div>
      <div class="event-body">
        <p class="event-time">${weekdays[e.date.getDay()]}, ${pad(e.date.getHours())}:${pad(e.date.getMinutes())} · onlayn</p>
        <h3>${e.title}</h3>
        <p class="event-who">${e.who}</p>
      </div>
      <button class="btn btn-light btn-sm" data-event="${i}">Roʻyxatdan oʻtish</button>
    </article>`).join('');
}

function tick() {
  const diff = Math.max(0, events[0].date - new Date());
  const d = Math.floor(diff / 864e5);
  const h = Math.floor(diff / 36e5) % 24;
  const m = Math.floor(diff / 6e4) % 60;
  const s = Math.floor(diff / 1e3) % 60;
  $('#countdown').innerHTML = [[d, 'kun'], [h, 'soat'], [m, 'daq'], [s, 'son']]
    .map(([v, l]) => `<span><strong>${pad(v)}</strong>${l}</span>`).join('');
}

function openModal({ title, text, course = '', event = '' }) {
  $('#modalTitle').textContent = title;
  $('#modalText').textContent = text;
  const f = $('#modalForm');
  if (course) f.elements.course.value = course;
  f.elements.event.value = event;
  f.querySelector('label:nth-of-type(3)').hidden = Boolean(event);
  $('#modal').classList.add('open');
  $('#modal').setAttribute('aria-hidden', 'false');
  setTimeout(() => f.elements.name.focus(), 50);
}
function closeModal() {
  $('#modal').classList.remove('open');
  $('#modal').setAttribute('aria-hidden', 'true');
}

document.addEventListener('DOMContentLoaded', () => {
  $('#consultForm').innerHTML = formHtml('Qoʻngʻiroq qilishingizni kutaman');
  $('#modalForm').innerHTML = formHtml('Yuborish');

  renderCourses();
  renderEvents();
  tick();
  setInterval(tick, 1000);

  handleForm($('#consultForm'), (name) => toast(`Rahmat, ${name}! Bugun ish vaqtida qoʻngʻiroq qilamiz.`));
  handleForm($('#modalForm'), (name, ev) => {
    closeModal();
    toast(ev
      ? `${name}, siz roʻyxatdasiz. Zoom havolasini vebinardan bir soat oldin SMS qilib yuboramiz.`
      : `Rahmat, ${name}! Tez orada qoʻngʻiroq qilamiz.`);
  });

  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-consult]');
    if (c) {
      const course = courses.find((x) => x.id === c.dataset.consult);
      openModal(course
        ? { title: course.title, text: `Keyingi guruh: ${course.days}. Administrator joy va toʻlov haqida aytib beradi.`, course: course.id }
        : { title: 'Konsultatsiya', text: '15 daqiqalik suhbat: qaysi yoʻnalish sizga mos, qancha vaqt va pul ketadi.' });
      return;
    }
    const ev = e.target.closest('[data-event]');
    if (ev) {
      const item = events[Number(ev.dataset.event)];
      openModal({ title: 'Vebinarga roʻyxatdan oʻtish', text: `«${item.title}» — ${item.date.getDate()}-${months[item.date.getMonth()]}, ${pad(item.date.getHours())}:${pad(item.date.getMinutes())}`, event: item.title });
      return;
    }
    const fl = e.target.closest('.footer-link');
    if (fl) {
      cat = fl.dataset.cat;
      $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.cat === cat));
      renderCourses();
      $('#kurslar').scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#tabs').addEventListener('click', (e) => {
    const t = e.target.closest('.tab');
    if (!t) return;
    $$('.tab').forEach((x) => x.classList.remove('active'));
    t.classList.add('active');
    cat = t.dataset.cat;
    renderCourses();
  });

  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  $('#creditsOpen').addEventListener('click', (e) => { e.preventDefault(); $('#credits').hidden = !$('#credits').hidden; });
});
