/**
 * Apply the saved theme (and language) before first paint, so a light-theme
 * visitor does not see a dark flash, and so css/app.css can hide the body
 * until js/i18n-boot.js swaps the static strings. Loaded as a classic script
 * in <head> for that reason — module scripts are deferred.
 *
 * Keys match imchong.github.io (`cl-theme`, `cl-lang`) so the two sites behave
 * the same way and use the same vocabulary.
 */
(function () {
  var root = document.documentElement;
  try {
    // An explicit choice wins; otherwise default to Obsidian Dark to match imchong.github.io.
    var saved = localStorage.getItem('cl-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    root.setAttribute('data-theme', theme);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#f5f4f0' : '#0a0b0d');
    }
    var lang = localStorage.getItem('cl-lang');
    if (lang !== 'zh' && lang !== 'en') {
      lang = /\bzh\b|zh-/i.test((navigator.languages || [navigator.language || 'en']).join(','))
        ? 'zh'
        : 'en';
    }
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    // The tab title stays bilingual; language only swaps the page body.
  } catch (err) {
    root.setAttribute('data-theme', 'dark');
  }
  root.classList.add('i18n-pending');
  // If the module boot script never runs, do not leave the page blank.
  setTimeout(function () {
    root.classList.remove('i18n-pending');
  }, 8000);
})();
