// =========================
// Navbar (shared by every page)
// =========================

// Section links (id) scroll on the home page; page links (page) always open their page.
const navLinks = [
  { id: "work", labelKey: "nav.work", fallback: "Work", href: "/pages/shopify", menu: "work" },
  { id: "content", labelKey: "nav.content", fallback: "Content", href: "/#content" },
  { page: "course", labelKey: "nav.course", fallback: "Course", href: "/pages/course", menu: "course" },
  { page: "blog", labelKey: "nav.blog", fallback: "Blog", href: "/blog" },
  { id: "reviews", labelKey: "nav.reviews", fallback: "Reviews", href: "/#reviews" },
  { page: "contact", labelKey: "nav.contact", fallback: "Contact", href: "/pages/contact" },
];

// Extra links shown only in the mobile menu


// =========================
// Mega menus (Work, Course): desktop dropdown panels + mobile accordions
// =========================

const WA_NUM = "201225699265";
const waUrl = (t) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(t)}`;
const SVG = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  store: SVG('<path d="M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 20v-6h6v6"/>'),
  brush: SVG('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>'),
  code: SVG('<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>'),
  compare: SVG('<path d="M12 3v18M5 8l-3 4 3 4M19 8l3 4-3 4"/>'),
  star: SVG('<path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 17l-6.5 4 2-7.5L2 9h7z"/>'),
  chat: SVG('<path d="M21 11.5a8.4 8.4 0 01-12.2 7.5L3 21l2-5.6A8.4 8.4 0 1121 11.5z"/>'),
  cap: SVG('<path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>'),
  wand: SVG('<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M3 21l9-9M12.2 6.2L11 5"/>'),
  cal: SVG('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>'),
  trophy: SVG('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>'),
  list: SVG('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  help: SVG('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01"/>'),
  pen: SVG('<path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/>'),
  play: SVG('<polygon points="6 4 20 12 6 20 6 4"/>'),
  mail: SVG('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>'),
};
const CHEV = '<svg class="nav-chev" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const GO = '<svg class="mg-go__ar" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const MEGA_TXT = {
  ar: {
    work: {
      feat: { pill: "أحدث الشغل", t: "متاجر Shopify اللي عملتها", s: "+45 متجر في 13+ دولة، بصورها على الموبايل واللاب وآراء أصحابها.", go: "شوف كل الأعمال" },
      h1: "الخدمات", h2: "شوف بنفسك",
      rows1: [["store", "متجر جديد", "من الصفر لحد أول أوردر · يبدأ من 7,000 ج", "/pages/shopify#packages"], ["brush", "ريديزاين لمتجرك", "شكل جديد من غير ما تخسر منتجاتك", "/pages/shopify#packages"], ["code", "سكاشن وتعديلات مخصوصة", "حاجات مش موجودة في الثيم، بالكود", "/pages/shopify#packages"]],
      rows2: [["star", "آراء أصحاب المتاجر", "كل المتاجر عليها 5 نجوم", "/pages/shopify#work", "y"], ["compare", "قبل وبعد", "شوف الفرق بالسلايدر", "/pages/shopify#work", "g"], ["chat", "استشارة مجانية", "ابعتلي فكرتك على واتساب", "wa", "g"]],
      wa: "أهلاً زياد، عايز أتكلم معاك عن متجر Shopify.",
    },
    course: {
      feat: { pill: "الإطلاق 20 أبريل – 30 مايو", t: "كورس بناء متاجر Shopify", s: "3 متاجر حقيقية من الصفر لحد أول عميل، ومعاه كورس الـ AI و3 ثيمات.", go: "شوف الكورس كامل" },
      h1: "اختار الكورس", h2: "قبل ما تحجز",
      rows1: [["cap", "الباقة الكاملة", "الكورس والـ AI و3 ثيمات", "/pages/course", "", "3,499"], ["wand", "ابني ستورك بالـ AI", "ستور حقيقي كامل بالـ AI", "/pages/course?course=ai", "", "1,499"], ["cal", "تقسيط الباقة الكاملة", "ادفع على أكتر من دفعة · كلمنا", "wa", "g"]],
      rows2: [["trophy", "أفضل طلاب 2026", "ومتاجرهم اللي بنوها", "/pages/course#students", "y"], ["list", "المنهج", "19 محاضرة على 4 مراحل", "/pages/course#curriculum"], ["help", "أسئلة شائعة", "مسجّل؟ محتاج لابتوب قوي؟ الضمان؟", "/pages/course#faq"]],
      wa: "أهلاً زياد، حابب أشترك في الكورس بس عايز أقسّط المبلغ على أكتر من دفعة. ينفع؟",
      cur: "ج",
    },
    more: { blog: ["pen", "11 مقالة عملية"], content: ["play", "يوتيوب وتيك توك · 80K+"], reviews: ["star", "آراء العملاء والطلاب"], contact: ["mail", "استشارة مجانية"] },
    latest: "أحدث المتاجر",
  },
  en: {
    work: {
      feat: { pill: "Latest work", t: "Shopify stores I've built", s: "45+ stores in 13+ countries, on mobile and desktop, with their owners' reviews.", go: "See all work" },
      h1: "Services", h2: "See for yourself",
      rows1: [["store", "New store", "From zero to the first order · from 7,000 EGP", "/pages/shopify#packages"], ["brush", "Store redesign", "A new look, keeping your products", "/pages/shopify#packages"], ["code", "Custom sections & changes", "Features your theme doesn't have, in code", "/pages/shopify#packages"]],
      rows2: [["star", "Store owners' reviews", "Every store rated 5 stars", "/pages/shopify#work", "y"], ["compare", "Before & after", "See the difference with the slider", "/pages/shopify#work", "g"], ["chat", "Free consultation", "Send me your idea on WhatsApp", "wa", "g"]],
      wa: "Hi Ziad, I'd like to talk about a Shopify store.",
    },
    course: {
      feat: { pill: "Launch 20 April – 30 May", t: "Shopify Store Building course", s: "3 real stores from zero to your first client, plus the AI course and 3 themes.", go: "See the full course" },
      h1: "Pick a course", h2: "Before you book",
      rows1: [["cap", "Full bundle", "Course, AI and 3 themes", "/pages/course", "", "3,499"], ["wand", "Build your store with AI", "A full real store with AI", "/pages/course?course=ai", "", "1,499"], ["cal", "Pay the bundle in installments", "Split it into payments · message us", "wa", "g"]],
      rows2: [["trophy", "Top students 2026", "And the stores they built", "/pages/course#students", "y"], ["list", "Curriculum", "19 lectures in 4 stages", "/pages/course#curriculum"], ["help", "FAQ", "Recorded? Need a strong laptop? Guarantee?", "/pages/course#faq"]],
      wa: "Hi Ziad, I'd like to join the course but pay in installments. Is that possible?",
      cur: "EGP",
    },
    more: { blog: ["pen", "10 practical posts"], content: ["play", "YouTube & TikTok · 80K+"], reviews: ["star", "Clients and students"], contact: ["mail", "Free consultation"] },
    latest: "Latest stores",
  },
};
const MEGA_LOGOS = ["nsg", "legends", "bananaa", "namarq", "essence"];

function megaRow(r, wa, cur) {
  const [ic, t, s, href, tone, price] = r;
  const link = href === "wa" ? waUrl(wa) : href;
  const ext = href === "wa" ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="mg-row" href="${link}"${ext}><span class="mg-ic${tone ? " mg-ic--" + tone : ""}">${ICONS[ic]}</span><span class="mg-tx"><b>${t}</b><small>${s}</small></span>${price ? `<span class="mg-price">${price}<small>${cur}</small></span>` : ""}</a>`;
}

function megaPanel(key, lang) {
  const T = MEGA_TXT[lang] || MEGA_TXT.en, M = T[key];
  const img = key === "work" ? "/assets/nav/work.webp" : "/assets/nav/course.webp";
  const featHref = key === "work" ? "/pages/shopify#work" : "/pages/course";
  const logos = key === "work" ? `<div class="mg-logos" aria-hidden="true">${MEGA_LOGOS.map((l) => `<img src="/assets/nav/${l}.webp" alt="" width="36" height="36" loading="lazy" decoding="async">`).join("")}<span>${T.latest}</span></div>` : "";
  return `<div class="mega" id="mega-${key}" data-mega="${key}" role="region" aria-label="${M.feat.t}" dir="${lang === "ar" ? "rtl" : "ltr"}">
    <a class="mg-feat mg-feat--${key}" href="${featHref}">
      <span class="mg-feat__img"><img src="${img}" alt="" loading="lazy" decoding="async" width="640" height="${key === "work" ? 368 : 271}"></span>
      <span class="mg-feat__tx"><span class="mg-pill">${M.feat.pill}</span><b>${M.feat.t}</b><small>${M.feat.s}</small><span class="mg-go">${M.feat.go} ${GO}</span></span>
    </a>
    <div class="mg-col"><span class="mg-h">${M.h1}</span>${M.rows1.map((r) => megaRow(r, M.wa, M.cur)).join("")}</div>
    <div class="mg-col"><span class="mg-h">${M.h2}</span>${M.rows2.map((r) => megaRow(r, M.wa, M.cur)).join("")}${logos}</div>
  </div>`;
}

function megaMobile(key, lang, label, open) {
  const T = MEGA_TXT[lang] || MEGA_TXT.en, M = T[key];
  const featHref = key === "work" ? "/pages/shopify#work" : "/pages/course";
  const sub = { ar: { work: "المتاجر اللي عملتها والخدمات", course: "كورس Shopify · كورس الـ AI · التقسيط" },
                en: { work: "Stores I've built and services", course: "Shopify course · AI course · installments" } }[lang === "ar" ? "ar" : "en"][key];
  return `<div class="mm-acc mm-acc--${key}${open ? " is-open" : ""}">
    <button class="mm-acc__h" type="button" aria-expanded="${open}">
      <span class="mm-acc__ic">${ICONS[key === "work" ? "store" : "cap"]}</span>
      <span class="mm-acc__tx"><b>${label}</b><small>${sub}</small></span>
      <span class="mm-acc__chev">${CHEV}</span>
    </button>
    <div class="mm-acc__b">
      <a class="mm-feat" href="${featHref}"><b>${M.feat.t}</b><span>${M.feat.go} ${GO}</span></a>
      ${M.rows1.concat(M.rows2).map((r) => megaRow(r, M.wa, M.cur)).join("")}
    </div>
  </div>`;
}

function currentPageKey() {
  const path = window.location.pathname.replace(/\.html$/, "").replace(/\/$/, "");
  if (path.endsWith("/pages/course")) return "course";
  if (path.endsWith("/pages/contact")) return "contact";
  if (path.endsWith("/pages/shopify")) return "shopify";
  if (/\/blog(\/|$)/.test(path)) return "blog";
  return "";
}

function navHref(link, onHome) {
  if (link.page === "blog") return safeGetCurrentLanguage() === "en" ? "/en/blog" : "/blog";
  if (link.page) return link.href;
  return onHome ? `#${link.id}` : link.href;
}

const homeLink = "/#home";

const whatsappLink =
  "https://wa.me/201225699265?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC%20%D8%A5%D9%84%D9%89%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9.%0A%0AHello%2C%20I%20need%20a%20consultation.%0A%0A%28%D8%A7%D9%83%D8%AA%D8%A8%20%D9%85%D9%88%D8%B6%D9%88%D8%B9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D9%87%D9%86%D8%A7%20%2F%20Write%20your%20consultation%20topic%20here%29";

// =========================
// Language Helpers
// =========================

function safeGetCurrentLanguage() {
  if (typeof getCurrentLanguage === "function") {
    return getCurrentLanguage();
  }
  if (window.__FIXED_LANG) return window.__FIXED_LANG;
  return localStorage.getItem(window.__PAGE_LANG_KEY || "lang") || (window.__PAGE_LANG_KEY ? "ar" : "en");
}

function safeSetLanguage(lang) {
  if (typeof setLanguage === "function") {
    setLanguage(lang);
    return;
  }

  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");
}

// =========================
// Utils
// =========================

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

function getNavbarDictionary() {
  const lang = safeGetCurrentLanguage();

  if (typeof translations !== "undefined" && translations[lang]) {
    return translations[lang];
  }

  return null;
}

function getTranslatedText(dict, key, fallback) {
  if (!dict) return fallback;
  return getNestedValue(dict, key) || fallback;
}

function getLanguageToggleLabel(lang) {
  return lang === "en" ? "عربي" : "EN";
}

function isHomePage() {
  const path = window.location.pathname.replace(/\/index(\.html)?$/, "/");
  return path === "/" || path === "";
}

// =========================
// Navbar Template
// =========================

function getNavbarTemplate() {
  const lang = safeGetCurrentLanguage();
  const dict = getNavbarDictionary();
  const t = (key, fallback) => getTranslatedText(dict, key, fallback);

  const languageLabel = getLanguageToggleLabel(lang);
  const changeLanguageAria = t("nav.changeLanguageAriaLabel", "Change language");
  const onHome = isHomePage();

  const pageKey = currentPageKey();
  const links = navLinks
    .map((link) => {
      const active = link.page && link.page === pageKey;
      const attrs = link.id ? ` data-section="${link.id}"` : "";
      if (link.menu) {
        return `<span class="nav-drop" data-menu="${link.menu}"><a href="${link.href}" class="nav-link nav-link--drop${active ? " is-active" : ""}" aria-expanded="false" aria-controls="mega-${link.menu}" aria-haspopup="true"${active ? ' aria-current="page"' : ""}>${t(link.labelKey, link.fallback)}${CHEV}</a></span>`;
      }
      return `<a href="${navHref(link, onHome)}" class="nav-link${active ? " is-active" : ""}"${attrs}${active ? ' aria-current="page"' : ""}>${t(link.labelKey, link.fallback)}</a>`;
    })
    .join("");
  const megas = `<div class="mega-wrap">${megaPanel("work", lang)}${megaPanel("course", lang)}</div>`;

  const MT = (MEGA_TXT[lang] || MEGA_TXT.en).more;
  // mobile: the two main sections first (Work, Course), then the rest as a tidy 2x2 grid
  const accs = navLinks.filter((l) => l.menu)
    .map((link) => megaMobile(link.menu, lang, t(link.labelKey, link.fallback), link.menu === "work" ? pageKey === "shopify" : pageKey === "course"))
    .join("");
  const tiles = navLinks.filter((l) => !l.menu)
    .map((link) => {
      const active = link.page && link.page === pageKey;
      const m = MT[link.page || link.id];
      return `<a href="${navHref(link, onHome)}" class="mobile-menu-link mm-tile${active ? " is-active" : ""}"${active ? ' aria-current="page"' : ""}>${m ? `<span class="mg-ic">${ICONS[m[0]]}</span>` : ""}<span class="mg-tx"><b>${t(link.labelKey, link.fallback)}</b>${m ? `<small>${m[1]}</small>` : ""}</span></a>`;
    })
    .join("");
  const menuLinks = `${accs}<div class="mm-more"><span class="mm-more__h">${lang === "ar" ? "اكتشف كمان" : "Explore more"}</span><div class="mm-tiles">${tiles}</div></div>`;


  return `
    <header class="site-header">
      <div class="nav-pill">
        <a href="${onHome ? "#home" : homeLink}" class="logo" aria-label="ZIAD · ${t("nav.homeAriaLabel", "Go to home")}">ZIAD</a>

        <nav class="nav-desktop" aria-label="Main">${links}</nav>

        <div class="nav-actions">
          <button class="lang-toggle-btn" type="button" aria-label="${languageLabel} · ${changeLanguageAria}" lang="${lang === "en" ? "ar" : "en"}">${languageLabel}</button>
          <a href="${whatsappLink}" class="nav-cta" target="_blank" rel="noopener noreferrer">${t("nav.letsTalk", "Let's talk")}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="${t("nav.menuAriaLabel", "Open menu")}">
            <span class="menu-toggle__icon" aria-hidden="true"><span></span><span></span></span>
            <span class="menu-toggle__label">${t("nav.menu", "Menu")}</span>
          </button>
        </div>
      </div>

      ${megas}
      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-menu__links">${menuLinks}</div>
        <a href="${whatsappLink}" class="mobile-menu__cta" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>${t("nav.letsTalk", "Let's talk")}</a>
      </div>
    </header>
  `;
}

// =========================
// Events
// =========================

let navSectionObserver = null;

function bindActiveSection(navbarContainer) {
  if (!isHomePage() || !("IntersectionObserver" in window)) return;

  const links = navbarContainer.querySelectorAll(".nav-link[data-section]");
  const setActive = (id) => links.forEach((a) => a.classList.toggle("is-active", a.dataset.section === id));

  if (navSectionObserver) navSectionObserver.disconnect();
  navSectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  navLinks.forEach((link) => {
    const section = document.getElementById(link.id);
    if (section) navSectionObserver.observe(section);
  });
}

function bindNavbarEvents(navbarContainer) {
  const header = navbarContainer.querySelector(".site-header");
  const langBtn = navbarContainer.querySelector(".lang-toggle-btn");
  const menuToggle = navbarContainer.querySelector(".menu-toggle");
  const mobileMenu = navbarContainer.querySelector("#mobileMenu");
  const dict = getNavbarDictionary();

  if (header) {
    const handleScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const current = safeGetCurrentLanguage();
      const next = current === "en" ? "ar" : "en";

      safeSetLanguage(next);
      renderNavbar();

      if (typeof applyLanguage === "function") {
        applyLanguage(next);
      }

      if (typeof initContactSection === "function") initContactSection();

      if (typeof initFooter === "function") {
        initFooter();
      }

      document.dispatchEvent(new CustomEvent("languagechange", { detail: next }));
    });
  }

  if (menuToggle && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle("active", open);
      header.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? getTranslatedText(dict, "nav.closeMenu", "Close menu") : getTranslatedText(dict, "nav.menuAriaLabel", "Open menu")
      );
    };

    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!mobileMenu.classList.contains("active"));
    });

    mobileMenu.addEventListener("click", (e) => e.stopPropagation());
    mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  bindMega(navbarContainer, header);
  bindActiveSection(navbarContainer);
}

function bindMega(root, header) {
  const drops = root.querySelectorAll(".nav-drop");
  const wrap = root.querySelector(".mega-wrap");
  if (!wrap) return;
  let openKey = null, tOpen = null, tClose = null;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const set = (key) => {
    openKey = key;
    wrap.classList.toggle("is-open", !!key);
    header.classList.toggle("mega-open", !!key);
    wrap.querySelectorAll(".mega").forEach((m) => m.classList.toggle("is-on", m.dataset.mega === key));
    drops.forEach((d) => { const a = d.querySelector("a"); const on = d.dataset.menu === key; d.classList.toggle("is-open", on); a.setAttribute("aria-expanded", String(on)); });
    if (key) {
      const d = root.querySelector(`.nav-drop[data-menu="${key}"]`), m = wrap.querySelector(`.mega[data-mega="${key}"]`);
      if (d && m) { const r = d.getBoundingClientRect(), mr = m.getBoundingClientRect(); m.style.setProperty("--arrow", `${Math.round(r.left + r.width / 2 - mr.left)}px`); }
    }
  };
  drops.forEach((d) => {
    const a = d.querySelector("a"), key = d.dataset.menu;
    if (canHover) {
      d.addEventListener("mouseenter", () => { clearTimeout(tClose); tOpen = setTimeout(() => set(key), openKey ? 0 : 90); });
      d.addEventListener("mouseleave", () => { clearTimeout(tOpen); tClose = setTimeout(() => set(null), 220); });
    }
    a.addEventListener("click", (e) => {
      if (window.innerWidth <= 900) return;
      if (canHover && openKey === key) return; // second click follows the link
      e.preventDefault(); e.stopPropagation(); set(openKey === key ? null : key);
    });
    a.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); set(key); const f = wrap.querySelector(`.mega[data-mega="${key}"] a`); if (f) f.focus(); } });
  });
  wrap.addEventListener("mouseenter", () => clearTimeout(tClose));
  wrap.addEventListener("mouseleave", () => { if (canHover) tClose = setTimeout(() => set(null), 220); });
  wrap.addEventListener("click", (e) => { if (e.target.closest("a")) set(null); });
  document.addEventListener("click", (e) => { if (openKey && !e.target.closest(".mega-wrap, .nav-drop")) set(null); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && openKey) { const a = root.querySelector(`.nav-drop[data-menu="${openKey}"] a`); set(null); if (a) a.focus(); } });
  wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget) && !(e.relatedTarget && e.relatedTarget.closest(".nav-drop"))) set(null); });
  window.addEventListener("scroll", () => { if (openKey && window.scrollY > 400 && !wrap.matches(":hover")) set(null); }, { passive: true });
  // mobile accordions
  root.querySelectorAll(".mm-acc__h").forEach((h) => h.addEventListener("click", () => {
    const acc = h.closest(".mm-acc"), open = !acc.classList.contains("is-open");
    root.querySelectorAll(".mm-acc").forEach((x) => { x.classList.remove("is-open"); x.querySelector(".mm-acc__h").setAttribute("aria-expanded", "false"); });
    acc.classList.toggle("is-open", open); h.setAttribute("aria-expanded", String(open));
    // keep the opened section in view inside the menu
    if (open) requestAnimationFrame(() => {
      const menu = acc.closest(".mobile-menu");
      if (!menu) return;
      const top = acc.getBoundingClientRect().top - menu.getBoundingClientRect().top + menu.scrollTop - 8;
      menu.scrollTo({ top, behavior: "smooth" });
    });
  }));
}

// =========================
// Render
// =========================

function renderNavbar() {
  const navbarContainer = document.getElementById("navbar-container");
  if (!navbarContainer) return;

  navbarContainer.innerHTML = getNavbarTemplate();
  bindNavbarEvents(navbarContainer);
}

// =========================
// Init
// =========================

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
});
