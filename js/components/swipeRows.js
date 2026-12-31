/* Dots under rows that become swipe rows on mobile (Shopify page: steps, packages) */
(function () {
  function init() {
    document.querySelectorAll(".svc-steps, .svc-packages").forEach((row) => {
      if (row.__dots) return; row.__dots = 1;
      const items = [...row.children];
      const hint = document.createElement("div");
      hint.className = "svc-row-hint"; hint.setAttribute("aria-hidden", "true");
      hint.innerHTML = items.map(() => "<i></i>").join("");
      row.after(hint);
      const dots = [...hint.children];
      const sync = () => {
        const r = row.getBoundingClientRect(); let best = 0, bd = 1e9;
        items.forEach((it, i) => { const b = it.getBoundingClientRect(); const d = Math.abs((document.dir === "rtl" || document.body.classList.contains("rtl") ? r.right - b.right : b.left - r.left)); if (d < bd) { bd = d; best = i; } });
        dots.forEach((d, i) => d.classList.toggle("on", i === best));
      };
      row.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
      window.addEventListener("resize", sync); sync();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
