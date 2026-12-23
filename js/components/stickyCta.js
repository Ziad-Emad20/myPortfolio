// =========================
// Sticky call-to-action (all pages)
// Shows after the hero, hides while the page's own main CTA or the footer is on screen,
// and while the mobile menu is open.
// =========================

(function () {
  const WA_NUMBER = "201225699265";
  const wa = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  const COPY = {
    en: {
      name: "Ziad Emad",
      available: "Available for projects",
      homeQuestion: "Have a store or website in mind?",
      seeWork: "See my work",
      letsTalk: "Let's talk",
      letsTalkWa: "Let's talk on WhatsApp",
      newStore: "New Shopify store",
      fromPrice: "from 7,000 EGP",
      startStore: "Start your store",
      course: "Shopify + AI course",
      coursePrice: "3,499 EGP",
      courseOld: "6,999",
      joinWaitlist: "Join waitlist",
      fastest: "Fastest way to reach me",
      whatsapp: "WhatsApp",
      chatNow: "Chat now",
      msgConsult: "Hi Ziad, I'd like a free consultation.",
      msgStore: "Hi Ziad, I'd like to talk about a Shopify store.",
      msgWaitlist: "Hi Ziad, I'd like to join the Shopify course waitlist.",
    },
    ar: {
      name: "زياد عماد",
      available: "متاح لمشاريع جديدة",
      homeQuestion: "عندك متجر أو موقع في دماغك؟",
      seeWork: "شوف شغلي",
      letsTalk: "يلا نتكلم",
      letsTalkWa: "كلمني واتساب",
      newStore: "متجر Shopify جديد",
      fromPrice: "يبدأ من 7,000 ج",
      startStore: "ابدأ متجرك",
      course: "كورس Shopify + AI",
      coursePrice: "3,499 ج",
      courseOld: "6,999",
      joinWaitlist: "احجز مكانك",
      fastest: "أسرع طريقة توصلّي",
      whatsapp: "واتساب",
      chatNow: "كلمني دلوقتي",
      msgConsult: "السلام عليكم، عايز استشارة مجانية.",
      msgStore: "السلام عليكم، عايز أتكلم عن متجر Shopify.",
      msgWaitlist: "السلام عليكم، عايز أنضم للويت ليست بتاعة كورس Shopify.",
    },
  };

  function pageKey() {
    const p = window.location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
    if (p === "/" || p === "") return "home";
    if (p.endsWith("/shopify")) return "shopify";
    if (p.endsWith("/course")) return "course";
    if (p.endsWith("/contact")) return "contact";
    return null;
  }

  // elements that already show the page's main CTA: the sticky bar steps aside while they are on screen
  const HIDE_WHEN_VISIBLE = {
    home: ["#home .hm-hero__ctas", ".hm-cta", "#footer-container"],
    shopify: [".svc-hero__actions", ".svc-cta", "#footer-container"],
    course: ["#course-hero", "#course-cta", "#footer-container"],
    contact: [".send-btn", ".whatsapp-cta", "#footer-container"],
  };

  const lang = () => (typeof getCurrentLanguage === "function" ? getCurrentLanguage() : localStorage.getItem("lang") || "en");
  const avatar = "/assets/home/ziad-portrait-sm.webp";

  function template(key) {
    const t = COPY[lang()] || COPY.en;
    const ext = 'target="_blank" rel="noopener noreferrer"';

    if (key === "home") {
      return `
        <img class="sticky-cta__avatar" src="${avatar}" alt="">
        <span class="sticky-cta__info">
          <b class="sticky-cta__desk">${t.homeQuestion}</b>
          <b class="sticky-cta__mob">${t.name}</b>
          <small class="sticky-cta__status"><span class="sticky-cta__dot"></span>${t.available}</small>
        </span>
        <a class="sticky-cta__btn sticky-cta__btn--ghost sticky-cta__desk" href="#work">${t.seeWork}</a>
        <a class="sticky-cta__btn" href="${wa(t.msgConsult)}" ${ext}>
          <span class="sticky-cta__desk">${t.letsTalkWa}</span><span class="sticky-cta__mob">${t.letsTalk}</span>
        </a>`;
    }

    if (key === "shopify") {
      return `
        <span class="sticky-cta__icon sticky-cta__icon--shopify"><i class="fa-brands fa-shopify"></i></span>
        <span class="sticky-cta__info"><small>${t.newStore}</small><b>${t.fromPrice}</b></span>
        <a class="sticky-cta__btn" href="${wa(t.msgStore)}" ${ext}>${t.startStore}</a>`;
    }

    if (key === "course") {
      return `
        <span class="sticky-cta__info"><small>${t.course}</small><b>${t.coursePrice} <s>${t.courseOld}</s></b></span>
        <a class="sticky-cta__btn" href="${wa(t.msgWaitlist)}" ${ext}>${t.joinWaitlist}</a>`;
    }

    return `
      <span class="sticky-cta__icon sticky-cta__icon--wa"><i class="fa-brands fa-whatsapp"></i></span>
      <span class="sticky-cta__info"><small>${t.fastest}</small><b>${t.whatsapp}</b></span>
      <a class="sticky-cta__btn sticky-cta__btn--wa" href="${wa(t.msgConsult)}" ${ext}>${t.chatNow}</a>`;
  }

  let bar = null;
  let blockers = new Set();
  let pastHero = false;

  function update() {
    if (!bar) return;
    const menuOpen = !!document.querySelector(".site-header.menu-open");
    const modalOpen = document.body.classList.contains("hm-modal-open");
    const show = pastHero && blockers.size === 0 && !menuOpen && !modalOpen;
    bar.classList.toggle("is-visible", show);
    document.body.classList.toggle("has-sticky-cta", show);
  }

  function render() {
    const key = pageKey();
    if (!key) return;

    if (!bar) {
      bar = document.createElement("div");
      bar.className = `sticky-cta sticky-cta--${key}`;
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Quick contact");
      document.body.appendChild(bar);
    }
    bar.innerHTML = `<div class="sticky-cta__inner">${template(key)}</div>`;
    update();
  }

  function watch() {
    const key = pageKey();
    if (!key) return;

    const onScroll = () => {
      const next = window.scrollY > Math.min(window.innerHeight * 0.6, 520);
      if (next !== pastHero) {
        pastHero = next;
        update();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? blockers.add(e.target) : blockers.delete(e.target)));
        update();
      },
      { threshold: 0.15 }
    );

    // some sections are rendered by JS after load: look for them again shortly after
    const observeTargets = () => {
      HIDE_WHEN_VISIBLE[key].forEach((sel) => document.querySelectorAll(sel).forEach((el) => io.observe(el)));
    };
    observeTargets();
    setTimeout(observeTargets, 1200);

    // react to the mobile menu and the results popup opening
    new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    const nav = document.getElementById("navbar-container");
    if (nav) new MutationObserver(update).observe(nav, { attributes: true, subtree: true, attributeFilter: ["class"] });
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    watch();
  });

  document.addEventListener("languagechange", render);
})();
