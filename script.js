const body = document.body;
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
const themeButton = document.querySelector('.theme-button');
const downloadModal = document.querySelector('.download-modal');
const downloadModalClose = document.querySelector('.download-modal-close');
const downloadEmailInput = document.querySelector('#demo-email');
const selectedStoreText = document.querySelector('.selected-store');
const previewSearchForm = document.querySelector('.preview-search-form');
const previewSearchInput = document.querySelector('#preview-search-input');
const toTopButton = document.querySelector('.to-top');
const toast = document.querySelector('.toast');

function toggleMenu(force) {
  const shouldOpen = typeof force === 'boolean' ? force : !menuButton.classList.contains('open');
  menuButton.classList.toggle('open', shouldOpen);
  mobileMenu.classList.toggle('open', shouldOpen);
  menuButton.setAttribute('aria-expanded', String(shouldOpen));
  mobileMenu.setAttribute('aria-hidden', String(!shouldOpen));
}

menuButton.addEventListener('click', () => toggleMenu());
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => toggleMenu(false)));

function setTheme(theme) {
  const isDark = theme === 'dark';
  body.classList.toggle('dark', isDark);
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  themeButton.querySelector('.theme-icon').textContent = isDark ? '☀' : '◐';
  localStorage.setItem('webtoonpedia-theme', theme);
}

const savedTheme = localStorage.getItem('webtoonpedia-theme');
if (savedTheme) setTheme(savedTheme);
themeButton.addEventListener('click', () => setTheme(body.classList.contains('dark') ? 'light' : 'dark'));

function toggleDownloadModal(open, store = '웹툰피디아') {
  downloadModal.classList.toggle('open', open);
  downloadModal.setAttribute('aria-hidden', String(!open));
  selectedStoreText.textContent = `${store} 데모를 신청합니다.`;
  body.classList.toggle('no-scroll', open);
  if (open) setTimeout(() => downloadEmailInput.focus(), 120);
}

downloadModalClose.addEventListener('click', () => toggleDownloadModal(false));
downloadModal.addEventListener('click', (event) => {
  if (event.target === downloadModal) toggleDownloadModal(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleDownloadModal(false);
    toggleMenu(false);
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.store-button').forEach((button) => {
  button.addEventListener('click', () => toggleDownloadModal(true, button.dataset.store));
});

document.querySelector('.download-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!downloadEmailInput.reportValidity()) return;
  const email = downloadEmailInput.value.trim();
  toggleDownloadModal(false);
  downloadEmailInput.value = '';
  showToast(`${email}로 데모 소식을 보내드릴게요.`);
});

previewSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const keyword = previewSearchInput.value.trim();
  if (!keyword) {
    previewSearchInput.focus();
    return;
  }
  showToast(`“${keyword}” 검색 미리보기를 준비 중입니다.`);
});

document.querySelectorAll('[data-search-keyword]').forEach((button) => {
  button.addEventListener('click', () => {
    previewSearchInput.value = button.dataset.searchKeyword;
    previewSearchInput.focus();
  });
});

document.querySelector('.language-button').addEventListener('click', () => {
  showToast('영문 페이지는 준비 중입니다.');
});

document.querySelector('.more-button').addEventListener('click', () => {
  showToast('새로운 콘텐츠를 준비하고 있습니다.');
});

document.querySelector('.family-button').addEventListener('click', () => {
  showToast('관련 서비스가 곧 추가됩니다.');
});

window.addEventListener('scroll', () => {
  toTopButton.classList.toggle('visible', window.scrollY > 550);
}, { passive: true });

toTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const navTargets = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navTargets.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-30% 0px -55%', threshold: 0 });

document.querySelectorAll('main section[id], footer[id]').forEach((section) => sectionObserver.observe(section));
