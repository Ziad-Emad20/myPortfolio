/* Site motion engine — the same entrance and scroll reveal on every page.
   1. Hero: once the loader has left, the hero copy fades up in order and the
      visual rises (classes .mo-h, timing in header.css).
   2. Scroll: section heads and single blocks fade up as they come in; rows of
      cards come in one after another. Things already on screen are left alone.
   Respects reduced motion. Shopify store mockups start playing once their
   block has come in (window.svcRevealMockups). */
(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) root.classList.add("mo-motion");

  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const revealMockups = (el) => typeof window.svcRevealMockups === "function" && window.svcRevealMockups(el);

  /* ---------- 1. hero entrance ---------- */
  const HERO = [
    // [selector of items in order, kind] — kind: up (fade), rise (transform only), zoom (visual)
    [".hm-hero__photo-mobile", "rise"], [".hm-hero__copy > :not(.hm-hero__photo-mobile)", "up"], [".hm-hero__visual", "zoom"], [".hm-stats", "up"],
    [".svc-hero__content > *", "up"], [".svc-hero__visual > .svc-stats", "up"], ["#shopify-hero-mockup", "zoom"],
    [".contact-header > *", "up"], [".contact-card", "zoom"],
    [".bl-hero__copy > *", "up"], [".bl-tabs", "up"],
    [".bl-phead > :not(.bl-cover)", "up"], [".bl-phead > .bl-cover", "zoom"],
  ];
  const RISE_ONLY = "h1,.hm-hero__title,.svc-hero__title"; // big headline (often the LCP) never fades
  function heroSetup() {
    let i = 0;
    HERO.forEach(([sel, kind]) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.__mo) return; el.__mo = true;
        const k = kind === "up" && el.matches(RISE_ONLY) ? "rise" : kind;
        el.classList.add("mo-h");
        if (k !== "up") el.classList.add("mo-h--" + k);
        el.style.setProperty("--mo-d", (k === "zoom" ? 0.08 + Math.min(i, 6) * 0.04 : 0.1 + Math.min(i, 8) * 0.08).toFixed(2) + "s");
        if (k !== "zoom") i++;
      });
    });
  }
  function heroGo() {
    if (root.classList.contains("mo-go")) return;
    root.classList.add("mo-go");
    const hero = document.getElementById("shopify-hero-mockup");
    if (hero) setTimeout(() => revealMockups(hero), reduce ? 0 : 1000);
    setTimeout(() => document.querySelectorAll(".mo-h").forEach((el) => {
      el.classList.remove("mo-h", "mo-h--rise", "mo-h--zoom"); el.style.removeProperty("--mo-d");
    }), 2600);
  }
  function heroStart() {
    if (reduce) return heroGo();
    heroSetup();
    if (!root.classList.contains("ze-loading")) return requestAnimationFrame(() => requestAnimationFrame(heroGo));
    const mo = new MutationObserver(() => {
      if (!root.classList.contains("ze-loading")) { mo.disconnect(); setTimeout(heroGo, 120); }
    });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    setTimeout(heroGo, 3000);
  }

  /* ---------- 2. scroll reveal ---------- */
  const BLOCKS = [
    ".cp .sec > .head", ".cp .sec > .card", ".cp .sec > .offer", ".cp .sec > .velis", ".cp .final", ".cp .studhead",
    ".hm-head", ".hm-more-head", ".hm-results__main", ".hm-logos__label", ".hm-logos__rows", ".hm-yt", ".hm-partners", ".hm-sec > .hm-btn", ".hm-t3",
    ".svc-head", ".svc-work", ".svc-included", ".svc-note", ".svc-learn", ".svc-cta",
    ".bl-art > *", ".bl-rel > .bl-h2",
    "#footer-container .footer-inner", "[data-reveal]",
  ].join(",");
  const ROWS = [
    ".cp .out", ".cp .stages", ".cp .studs", ".cp .proj", ".cp .revs", ".cp .faq", ".cp .fors", ".cp .istats", ".cp .lecs", ".cp .velis__facts",
    ".hm-offers", "#hmFeatured", "#hmMore", ".hm-results__list", ".hm-platforms", ".hm-academy-stats", ".hm-rail--2", "#reviews .hm-rail", ".hm-partners__list",
    ".svc-grid", ".svc-steps", ".svc-packages", ".svc-faq",
    ".bl-grid", ".bl-duo",
  ].join(",");

  if (!reduce && "IntersectionObserver" in window) {
    const style = document.createElement("style");
    style.textContent = `.rv{opacity:0;transform:translateY(26px);transition:opacity .8s ${EASE},transform .8s ${EASE};transition-delay:var(--rvd,0s)}
    .rvs{opacity:0;transform:translateY(22px);transition:opacity .7s ${EASE},transform .7s ${EASE};transition-delay:var(--rvd,0s)}
    .rv.rv--in,.rvs.rv--in{opacity:1;transform:none}`;
    document.head.appendChild(style);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const t = e.target, items = t.__kids || [t];
        items.forEach((k) => k.classList.add("rv--in"));
        if (t.querySelector(".svc-mockup")) setTimeout(() => revealMockups(t), 900);
        setTimeout(() => items.forEach((k) => { k.classList.remove("rv", "rvs", "rv--in"); k.style.removeProperty("--rvd"); }), 1600);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });

    const below = (el) => el.getBoundingClientRect().top > innerHeight * 0.92;
    const skip = (el) => el.__rv || el.closest(".pop,[hidden],.mo-h,.mega,.mobile-menu");
    function scan() {
      document.querySelectorAll(ROWS).forEach((row) => {
        if (skip(row)) return; row.__rv = true;
        if (!below(row)) { if (row.querySelector(".svc-mockup")) revealMockups(row); return; }
        const kids = Array.from(row.children).filter((k) => !k.hidden && k.offsetParent !== null).slice(0, 12);
        kids.forEach((k, i) => { k.__rv = true; k.classList.add("rvs"); k.style.setProperty("--rvd", `${Math.min(i, 8) * 0.07}s`); });
        row.__kids = kids; io.observe(row);
      });
      document.querySelectorAll(BLOCKS).forEach((el) => {
        if (skip(el) || el.closest(".rvs")) return; el.__rv = true;
        if (!below(el)) { if (el.querySelector(".svc-mockup")) revealMockups(el); return; }
        el.classList.add("rv"); io.observe(el);
      });
    }
    window.__revealScan = scan;
    const go = () => setTimeout(scan, 80);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  } else {
    window.__revealScan = () => {};
    const all = () => document.querySelectorAll(".svc-mockup").length && revealMockups(document);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", heroStart); else heroStart();
})();
