// Createx Interactive App Logic

document.addEventListener('DOMContentLoaded', () => {
  // Course Category Tabs
  const tabBtns = document.querySelectorAll('#courseTabs .tab-btn');
  const courseItems = document.querySelectorAll('.course-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.getAttribute('data-tab');
      courseItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (tab === 'all' || itemCat === tab) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Countdown Timer
  let secondsLeft = 2 * 86400 + 14 * 3600 + 35 * 60 + 48;
  const daysEl = document.getElementById('timerDays');
  const hoursEl = document.getElementById('timerHours');
  const minsEl = document.getElementById('timerMins');
  const secsEl = document.getElementById('timerSecs');

  setInterval(() => {
    if (secondsLeft <= 0) return;
    secondsLeft--;

    const d = Math.floor(secondsLeft / 86400);
    const h = Math.floor((secondsLeft % 86400) / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;

    if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
  }, 1000);

  // Consultation Modal
  const openModalBtn = document.getElementById('openConsultModalBtn');
  const modal = document.getElementById('consultModal');
  const closeModalBtn = document.getElementById('closeConsultModalBtn');

  if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  }

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  // Hero Play Showreel
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', () => {
      alert('Playing Createx 2026 Student Showreel...');
    });
  }

  // Consultation Form
  const consultForm = document.getElementById('consultForm');
  const consultSuccess = document.getElementById('consultSuccess');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value;
      consultSuccess.textContent = `Thank you, ${name}! Your free career consultation request has been registered. Our senior mentor will contact you shortly.`;
      consultForm.reset();
    });
  }
});
