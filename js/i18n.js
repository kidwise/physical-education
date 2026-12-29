/* Language: ?lang=zh|en, else the saved choice, else the browser language.
   Loaded in <head> so the right language shows on first paint.
   Static text lives in the HTML twice, marked lang="en" / lang="zh"; CSS hides the other one. */
(function () {
  var q = new URLSearchParams(location.search).get('lang'), saved = null;
  try { saved = localStorage.getItem('pe-lang'); } catch (e) {}
  var lang = q || saved || ((navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en');
  if (lang !== 'zh') lang = 'en';
  var root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  if (lang === 'zh' && root.dataset.titleZh) document.title = root.dataset.titleZh;
  window.LANG = lang;

  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('lang');
    if (!b) return;
    b.textContent = lang === 'zh' ? 'English' : '中文';
    b.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    b.onclick = function () {
      var next = lang === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem('pe-lang', next); } catch (e) {}
      if (!q) { location.reload(); return; }
      var u = new URL(location.href);
      u.searchParams.set('lang', next);
      location.href = u.toString();
    };
  });
})();
