// First-visit loading screen. The markup sits right after <body> on each page,
// so it covers the page before anything paints. It shows once per browser
// session, waits for the page (at least ~0.9s, at most ~2.5s), then slides up.
(function () {
  const el = document.getElementById("zeLoader");
  if (!el) return;

  const KEY = "ze-loaded";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try {
    seen = sessionStorage.getItem(KEY) === "1";
    sessionStorage.setItem(KEY, "1");
  } catch (e) {}

  const root = document.documentElement;
  if (seen || reduced) {
    el.remove();
    return;
  }
  root.classList.add("ze-loading");

  const started = performance.now();
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    const wait = Math.max(0, 900 - (performance.now() - started));
    setTimeout(() => {
      el.classList.add("is-done");
      setTimeout(() => {
        el.classList.add("is-leaving");
        root.classList.remove("ze-loading");
        el.addEventListener("transitionend", (e) => e.target === el && el.remove());
        setTimeout(() => el.remove(), 1200);
      }, 220);
    }, wait);
  };

  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish, { once: true });
  setTimeout(finish, 2500); // never hold the page hostage on a slow image
})();
