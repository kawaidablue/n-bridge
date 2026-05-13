(function () {
  const switcher = document.getElementById('langSwitch');
  if (!switcher) return;

  const buttons = switcher.querySelectorAll('.header-wrap__nav__lang__btn');
  const STORAGE_KEY = 'n-bridge-lang';

  function applyTranslations(lang) {
    document.querySelectorAll('[data-ja]').forEach(function (el) {
      const text = el.getAttribute('data-' + lang);
      if (text !== null) {
        el.innerHTML = text;
      }
    });
    document.querySelectorAll('[data-ja-placeholder]').forEach(function (el) {
      const text = el.getAttribute('data-' + lang + '-placeholder');
      if (text !== null) {
        el.setAttribute('placeholder', text);
      }
    });
  }

  function setLang(lang) {
    if (lang !== 'ja' && lang !== 'en') return;
    document.documentElement.setAttribute('lang', lang);
    buttons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    applyTranslations(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  const saved = (function () {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  })();
  if (saved) setLang(saved);

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.dataset.lang);
    });
  });
})();
