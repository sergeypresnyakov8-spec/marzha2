(function () {
  var ID = 116550385;
  window.m2Track = function (goal) {
    try {
      if (typeof window.ym === 'function') window.ym(ID, 'reachGoal', goal);
    } catch (e) {}
  };

  // Yandex.Metrika counter 116550385 (CSP-clean external script, Webvisor 2.0)
  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < document.scripts.length; j++) {
      if (document.scripts[j].src === r) return;
    }
    k = e.createElement(t); a = e.getElementsByTagName(t)[0];
    k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym(ID, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true
  });

  // Unobtrusive 152-FZ cookie & analytics notice
  function initCookieBar() {
    try {
      if (localStorage.getItem('m2_cookie_ok') === '1') return;
    } catch (e) {}
    var bar = document.createElement('div');
    bar.className = 'm2-cookie-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Уведомление о cookie');
    var txt = document.createElement('span');
    txt.innerHTML = 'Используем cookie и Яндекс.Метрику, чтобы калькулятор становился удобнее. <a href="/privacy.html" rel="nofollow">Политика ПДн</a>';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'm2-cookie-btn';
    btn.textContent = 'Понятно';
    btn.addEventListener('click', function () {
      try { localStorage.setItem('m2_cookie_ok', '1'); } catch (e) {}
      bar.remove();
    });
    bar.appendChild(txt);
    bar.appendChild(btn);
    document.body.appendChild(bar);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieBar);
  } else {
    initCookieBar();
  }
})();
