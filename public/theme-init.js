// Runs before first paint (loaded from <head>, not inline, to satisfy the CSP
// script-src 'self') so a saved or system dark preference doesn't flash white.
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch {
    /* storage blocked: fall back to light */
  }
})();
