/* Scroll reveal: sections fade up as they enter the screen; rows of cards come in one after another.
   Skips everything already on screen (no flash) and respects reduced motion. */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const BLOCKS = [".cp .sec > .head", ".cp .sec > .card", ".cp .sec > .offer", ".cp .sec > .velis", ".cp .final", ".cp .studhead",
    ".contact-header", ".contact-card", "#footer-container .footer-inner", "[data-reveal]"].join(",");
  const ROWS = [".cp .out", ".cp .stages", ".cp .studs", ".cp .proj", ".cp .revs", ".cp .faq", ".cp .fors", ".cp .istats", ".cp .lecs", ".cp .velis__facts", ".bl-grid", ".bl-duo"].join(",");
  const style = document.createElement("style");
  style.textContent = `.rv{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1);transition-delay:var(--rvd,0s)}
  .rv.rv--in{opacity:1;transform:none}
  .rvs{opacity:0;transform:translateY(22px) scale(.98);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1);transition-delay:var(--rvd,0s)}
  .rvs.rv--in{opacity:1;transform:none}`;
  document.head.appendChild(style);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const t = e.target;
      if (t.__kids) t.__kids.forEach((k) => k.classList.add("rv--in"));
      else t.classList.add("rv--in");
      setTimeout(() => { (t.__kids || [t]).forEach((k) => { k.classList.remove("rv", "rvs", "rv--in"); k.style.removeProperty("--rvd"); }); }, 1600);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  const below = (el) => el.getBoundingClientRect().top > innerHeight * 0.92;
  function scan() {
    document.querySelectorAll(ROWS).forEach((row) => {
      if (row.__rv || row.closest(".pop,[hidden]") || !below(row)) return; row.__rv = true;
      const kids = Array.from(row.children).filter((k) => !k.hidden && k.offsetParent !== null).slice(0, 12);
      kids.forEach((k, i) => { k.classList.add("rvs"); k.style.setProperty("--rvd", `${Math.min(i, 8) * 0.07}s`); });
      row.__kids = kids; io.observe(row);
    });
    document.querySelectorAll(BLOCKS).forEach((el) => {
      if (el.__rv || el.closest(".pop,[hidden]") || !below(el)) return; el.__rv = true;
      el.classList.add("rv"); io.observe(el);
    });
  }
  window.__revealScan = scan;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(scan, 80));
  else setTimeout(scan, 80);
})();
