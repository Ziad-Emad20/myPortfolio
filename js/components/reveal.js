/* Light scroll-reveal: fades sections up as they enter the screen. Respects reduced motion. */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const SEL = [
    ".cp .sec > .head", ".cp .sec > .card", ".cp .sec > .cur", ".cp .sec > .studs", ".cp .sec > .revs", ".cp .sec > .faq",
    ".cp .sec > .out", ".cp .sec > .offer", ".cp .sec > .velis", ".cp .sec > .fors", ".cp .sec > .sc", ".cp .final", ".cp .trust",
    "[data-reveal]", ".contact-header", ".contact-card", "#footer-container .footer-inner"
  ].join(",");
  const style = document.createElement("style");
  style.textContent = `.rv{opacity:0;transform:translateY(22px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}
  .rv.rv--in{opacity:1;transform:none}`;
  document.head.appendChild(style);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("rv--in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  function scan() {
    document.querySelectorAll(SEL).forEach((el) => {
      if (el.__rv || el.closest(".pop")) return; el.__rv = true;
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92) return; // already on screen: no flash
      el.classList.add("rv"); io.observe(el);
    });
  }
  window.__revealScan = scan;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(scan, 60));
  else setTimeout(scan, 60);
  document.addEventListener("languagechange", () => setTimeout(scan, 200));
})();
