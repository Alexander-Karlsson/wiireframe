// ─── Language toggle ───
const langBtn = document.getElementById('lang-toggle-btn');
const translatables = document.querySelectorAll('[data-sv]');

let currentLang = localStorage.getItem('lang') || 'sv';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  translatables.forEach(el => {
    el.innerHTML = el.dataset[lang];
  });
  // Show the opposite language as the button label
  langBtn.textContent = lang === 'sv' ? 'EN' : 'SV';
}

langBtn.addEventListener('click', () => {
  setLang(currentLang === 'sv' ? 'en' : 'sv');
});

setLang(currentLang);