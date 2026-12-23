// =========================
// Navbar (shared by every page)
// =========================

// Section links (id) scroll on the home page; page links (page) always open their page.
const navLinks = [
  { id: "work", labelKey: "nav.work", fallback: "Work", href: "/#work" },
  { id: "content", labelKey: "nav.content", fallback: "Content", href: "/#content" },
  { page: "course", labelKey: "nav.course", fallback: "Course", href: "/pages/course" },
  { id: "reviews", labelKey: "nav.reviews", fallback: "Reviews", href: "/#reviews" },
  { page: "contact", labelKey: "nav.contact", fallback: "Contact", href: "/pages/contact" },
];

// Extra links shown only in the mobile menu
const navMenuExtras = [
  { labelKey: "nav.shopifyWork", fallback: "Shopify Work", href: "/pages/shopify", icon: "fa-brands fa-shopify" },
];

function currentPageKey() {
  const path = window.location.pathname.replace(/\.html$/, "").replace(/\/$/, "");
  if (path.endsWith("/pages/course")) return "course";
  if (path.endsWith("/pages/contact")) return "contact";
  if (path.endsWith("/pages/shopify")) return "shopify";
  return "";
}

function navHref(link, onHome) {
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
  return localStorage.getItem("lang") || "en";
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
      return `<a href="${navHref(link, onHome)}" class="nav-link${active ? " is-active" : ""}"${attrs}${active ? ' aria-current="page"' : ""}>${t(link.labelKey, link.fallback)}</a>`;
    })
    .join("");

  const menuLinks = navLinks
    .map((link) => {
      const active = link.page && link.page === pageKey;
      return `<a href="${navHref(link, onHome)}" class="mobile-menu-link${active ? " is-active" : ""}"${active ? ' aria-current="page"' : ""}>${t(link.labelKey, link.fallback)}</a>`;
    })
    .join("");

  const menuExtras = navMenuExtras
    .map(
      (link) =>
        `<a href="${link.href}" class="mobile-menu-link mobile-menu-link--extra"><i class="${link.icon}" aria-hidden="true"></i>${t(link.labelKey, link.fallback)}</a>`
    )
    .join("");

  return `
    <header class="site-header">
      <div class="nav-pill">
        <a href="${onHome ? "#home" : homeLink}" class="logo" aria-label="${t("nav.homeAriaLabel", "Go to home")}">ZIAD</a>

        <nav class="nav-desktop" aria-label="Main">${links}</nav>

        <div class="nav-actions">
          <button class="lang-toggle-btn" type="button" aria-label="${changeLanguageAria}" lang="${lang === "en" ? "ar" : "en"}">${languageLabel}</button>
          <a href="${whatsappLink}" class="nav-cta" target="_blank" rel="noopener noreferrer">${t("nav.letsTalk", "Let's talk")}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="${t("nav.menuAriaLabel", "Open menu")}">
            <span class="menu-toggle__icon" aria-hidden="true"><span></span><span></span></span>
            <span class="menu-toggle__label">${t("nav.menu", "Menu")}</span>
          </button>
        </div>
      </div>

      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-menu__links">${menuLinks}</div>
        <div class="mobile-menu__extras">${menuExtras}</div>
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

      if (typeof renderCoursePage === "function") {
        renderCoursePage();
      } else {
        if (typeof initStatsSection === "function") initStatsSection();
        if (typeof initOffersSection === "function") initOffersSection();
        if (typeof initFeedbackSection === "function") initFeedbackSection();
        if (typeof initContactSection === "function") initContactSection();
      }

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

  bindActiveSection(navbarContainer);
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
