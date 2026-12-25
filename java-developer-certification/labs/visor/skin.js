/* Runs before the stylesheet, so the page paints in the chosen appearance and language from its
   first frame. The order is: the address, then what this browser kept, then the system. */
(() => {
  const asked = new URLSearchParams(location.search), root = document.documentElement;
  const pick = (name, values, system) => {
    let kept = null;
    try {
      kept = localStorage.getItem('java-visor-' + name);
    } catch {}
    return [asked.get(name), kept].find((v) => values.includes(v)) || system;
  };
  root.dataset.theme = pick('theme', ['light', 'dark', 'reading', 'projector'], matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.lang = pick('lang', ['en', 'es'], /^es\b/i.test(navigator.language) ? 'es' : 'en');
})();
