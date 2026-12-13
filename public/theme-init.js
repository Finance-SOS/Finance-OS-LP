(function () {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem('finance-os-lp-theme');
    var prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = savedTheme ? savedTheme === 'dark' : prefersDark;

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    var allowedAccents = {
      teal: '#156773',
      emerald: '#059669',
      cyan: '#1f5c7a',
      rose: '#b82d43',
      amber: '#a85b18',
    };
    var savedAccent = localStorage.getItem('finance-os-lp-accent') || 'teal';
    var accent = Object.prototype.hasOwnProperty.call(allowedAccents, savedAccent)
      ? savedAccent
      : 'teal';
    root.setAttribute('data-accent-theme', accent);

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#081a21' : allowedAccents[accent]);
    }
  } catch (e) {
    // Fallback silencioso se storage estiver indisponível
  }
})();
