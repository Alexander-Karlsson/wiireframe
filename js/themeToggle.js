// ─── Theme toggle ───
const toggleBtn = document.getElementById('theme-toggle');
const headerLogo = document.querySelector('.header-logo');
const header = document.getElementById('site-header');
const hero = document.getElementById('hero');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});