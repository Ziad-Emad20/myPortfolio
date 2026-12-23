// =========================
// Home page
// Edit HOME_CONFIG to update links and content without touching the markup.
// =========================

const HOME_CONFIG = {
  // Course waitlist group link. Empty = falls back to WhatsApp with a waitlist message.
  waitlistUrl: "",

  // Shopify Store Building course price on its own (shown in the bundle breakdown)
  shopifyCoursePrice: "4,500",

  youtube: "https://www.youtube.com/@ziademad2023",
  tiktok: "", // add the TikTok profile link here
  facebook: "https://www.facebook.com/ZiadEmad2004",
  instagram: "https://www.instagram.com/ziiademad_/",

  // Partner videos: views shown in the list + the screenshot in the "See the results" popup (/assets/home/results/)
  partners: [
    { name: "stunning.so", views: "229K+", image: "/assets/home/results/stunning.webp" },
    { name: "Z5 Code", views: "186K+", image: "/assets/home/results/z5-code.webp" },
    { name: "Ryne AI", views: "69K+", image: "/assets/home/results/ryne-ai.webp" },
    { name: "School PLUS+", views: "57K+", image: "/assets/home/results/school-plus.webp" },
    { name: "Whapi", views: "38K+", image: "/assets/home/results/whapi.webp" },
  ],};

const HOME_LOGOS = {
  // Row 1: stores · Row 2: content partners. `logo` = white PNG/SVG; `text` = a wordmark shown next to an icon-only logo.
  // `square: true` = a near-square mark, shown a little taller so it reads at the same weight.
  stores: [
    { name: "sis.sportswear", logo: "/assets/home/logos/sis.png", square: true },
    { name: "Bananaa", logo: "/assets/home/logos/bananaa.png" },
    { name: "Fur N Fit", logo: "/assets/home/logos/furnfit.png" },
    { name: "One&All", logo: "/assets/home/logos/oneandall.png" },
    { name: "Legends", logo: "/assets/home/logos/legends.png", square: true },
    { name: "CHANCE", logo: "/assets/home/logos/chance.png" },
    { name: "VELIS", logo: "/assets/home/logos/velis.png" },
    { name: "NSG", logo: "/assets/home/logos/nsg.png", square: true },
    { name: "Ottomani", logo: "/assets/home/logos/ottomani.png" },
    { name: "MGT Cotton", logo: "/assets/home/logos/mgt-cotton.png", square: true },
    { name: "LAIL COLLECTIVE", logo: "/assets/home/logos/lail.png" },
    { name: "Casa algodón", logo: "/assets/home/logos/casa-algodon.png" },
    { name: "Scrubio", logo: "/assets/home/logos/scrubio.png", square: true },
    { name: "GOALDEN", logo: "/assets/home/logos/goalden.png" },
    { name: "Essence Perfume", logo: "/assets/home/logos/essence.png", square: true },
    { name: "NAMARQ", logo: "/assets/home/logos/namarq.png" },
    { name: "Chicago Roadside Assistance", logo: "/assets/home/logos/chicago-roadside.png" },
    { name: "Vertex Store", logo: "/assets/home/logos/vertex.png" },
    { name: "marvelmenswear", logo: "/assets/home/logos/marvel.png" },
  ],
  partners: [
    { name: "stunning.so", logo: "/assets/home/logos/stunning.png", text: "stunning" },
    { name: "Whapi", logo: "/assets/home/logos/whapi.png", square: true },
    { name: "Z5 Code", logo: "/assets/home/logos/z5-code.png", text: "Code" },
    { name: "BLACKBOX.AI", logo: "/assets/home/logos/blackbox.png" },
    { name: "Ryne AI", logo: "/assets/home/logos/ryne-ai.png", text: "Ryne" },
    { name: "AdProfit Tracker", logo: "/assets/home/logos/adprofit.png" },
    { name: "School PLUS+", logo: "/assets/home/logos/school-plus.png", text: "School PLUS+" },
    { name: "Safi", logo: "/assets/home/logos/safi.png" },
    { name: "Route AI", logo: "/assets/home/logos/route-ai.png" },
    { name: "Digital Profit", logo: "/assets/home/logos/digital-profit.png" },
  ],
};

const HOME_FEATURED = [
  {
    name: "sis.sportswear",
    logo: "/assets/sis.jpg",
    typeKey: "sis",
    desktop: "/assets/projects/sis-desktop.webp",
    mobile: "/assets/projects/sis-mobile.webp",
    href: "/pages/shopify",
  },
  {
    name: "Bananaa",
    logo: "/assets/home/logos/bananaa.png",
    logoFit: true,
    typeKey: "bananaa",
    desktop: "/assets/home/bananaa-desktop.webp",
    mobile: "/assets/home/bananaa-mobile.webp",
    still: true,
    href: "https://bananaajoo.myshopify.com/",
  },
  {
    name: "Fur N Fit",
    logo: "/assets/home/logos/furnfit-mark.png",
    logoFit: true,
    typeKey: "furnfit",
    desktop: "/assets/home/furnfit-desktop.webp",
    mobile: "/assets/home/furnfit-mobile.webp",
    still: true,
    href: "https://furnfit.store/",
  },
];

const HOME_MORE = [
  { name: "One&All", typeKey: "oneandall", image: "/assets/home/oneandall-thumb.webp", href: "https://oneandalleg1.myshopify.com/" },
  { name: "CHANCE", typeKey: "chance", image: "/assets/home/chance-thumb.webp", href: "/pages/shopify" },
  { name: "LAIL", typeKey: "lail", image: "/assets/home/lail-thumb.webp", href: "/pages/shopify" },
  { name: "NSG", typeKey: "nsg", image: "/assets/home/nsg-thumb.webp", href: "/pages/shopify" },
];

const HOME_PLATFORMS = [
  { key: "youtube", name: "YouTube", count: "41K", icon: "fa-brands fa-youtube", color: "#ff0033" },
  { key: "tiktok", name: "TikTok", count: "17K", icon: "fa-brands fa-tiktok", color: "#20203a" },
  { key: "facebook", name: "Facebook", count: "16K", icon: "fa-brands fa-facebook-f", color: "#1877f2" },
  { key: "instagram", name: "Instagram", count: "6K", icon: "fa-brands fa-instagram", color: "#c13584" },
];

// Reviews: store owners and partners reuse the existing feedback texts (translations.<lang>.feedback.items)
// Each entry is either an existing site review (feedbackName, from translations.feedback.items)
// or a home review (key, from home.reviews.items). Text and roles live in js/i18n/pages/home.js.
const HOME_REVIEWS = {
  stores: [
    { key: "sis", avatar: "/assets/sis.jpg" },
    { key: "chance", avatar: "/assets/chance.jpg" },
    { key: "oneandall", avatar: "/assets/oneandall.jpg" },
    { key: "nsg", avatar: "/assets/nsg.jpg" },
    { key: "ottomani", avatar: "/assets/ottomani.jpg" },
    { key: "scrubio", avatar: "/assets/scrubio.jpg" },
    { feedbackName: "marvelmenswear", roleKey: "marvel" },
    { feedbackName: "Vertex Store", roleKey: "vertex" },
  ],
  content: [
    { feedbackName: "stunning.so", roleKey: "stunning" },
    { key: "z5", avatar: "/assets/home/logos/z5-code.png", logo: true },
    { key: "ryne", avatar: "/assets/home/logos/ryne-ai.png", logo: true },
    { key: "school", avatar: "/assets/home/logos/school-plus.png", logo: true },
    { feedbackName: "Whapi App", roleKey: "whapi" },
    { feedbackName: "Route Academy", roleKey: "route" },
  ],
};

// =========================
// Helpers
// =========================

function homeLang() {
  return typeof getCurrentLanguage === "function" ? getCurrentLanguage() : localStorage.getItem("lang") || "en";
}

function homeT(path, fallback = "") {
  const dict = typeof translations !== "undefined" ? translations[homeLang()] : null;
  const value = path.split(".").reduce((acc, key) => acc?.[key], dict?.home);
  return value ?? fallback;
}

function homeEscape(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function homeWhatsApp(message) {
  const base = typeof whatsappLink !== "undefined" ? whatsappLink : "https://wa.me/201225699265";
  if (!message) return base;
  return `https://wa.me/201225699265?text=${encodeURIComponent(message)}`;
}

function homeStars(rating) {
  return "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
}

// =========================
// Renderers
// =========================

function renderHomeLogos() {
  const item = (l) =>
    l.logo && l.text
      ? `<span class="hm-logo-combo" title="${homeEscape(l.name)}"><img src="${l.logo}" alt="" decoding="async" draggable="false"><span class="hm-wordmark">${homeEscape(l.text)}</span></span>`
      : l.logo
      ? `<img src="${l.logo}" alt="${homeEscape(l.name)}" decoding="async" draggable="false"${l.square ? ' class="is-square"' : ""}>`
      : `<span class="hm-wordmark">${homeEscape(l.name)}</span>`;

  [["hmLogosRow1", HOME_LOGOS.stores], ["hmLogosRow2", HOME_LOGOS.partners]].forEach(([id, list]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const set = list.map(item).join("");
    // the copies make the loop seamless; only the first is read by screen readers
    el.innerHTML = `<div class="hm-marquee__set">${set}</div><div class="hm-marquee__set" aria-hidden="true">${set}</div>`;
  });

  initHomeMarquees();
}

// =========================
// Logo marquee: moves on its own, can be dragged with the mouse or a finger,
// and only runs while it's on screen.
// =========================

function initHomeMarquees() {
  const wrap = document.querySelector(".hm-logos__rows");
  if (!wrap || wrap.dataset.marquee) return;
  wrap.dataset.marquee = "on";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rows = [...wrap.querySelectorAll(".hm-marquee")].map((el, i) => ({
    el,
    dir: el.classList.contains("hm-marquee--rev") ? 1 : -1,
    x: 0,
    v: 0,
    width: 0,
    drag: null,
    hover: false,
    index: i,
  }));
  const SPEED = 38; // px per second

  const measure = () => {
    rows.forEach((row) => {
      const sets = row.el.querySelectorAll(".hm-marquee__set");
      row.width = sets[0]?.offsetWidth || 0;
      // enough copies to cover wide screens
      const needed = row.width ? Math.ceil(wrap.clientWidth / row.width) + 1 : 2;
      for (let n = sets.length; n < needed; n++) {
        const copy = sets[0].cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        row.el.appendChild(copy);
      }
      if (row.dir > 0 && row.x === 0) row.x = -row.width;
    });
  };

  const paint = (row) => {
    if (row.width) row.x = ((row.x % row.width) - row.width) % row.width;
    row.el.style.transform = `translate3d(${row.x.toFixed(2)}px,0,0)`;
  };

  let visible = false;
  let last = 0;
  let frame = 0;

  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    rows.forEach((row) => {
      if (row.drag) return;
      const target = reduced ? 0 : row.dir * SPEED * (row.hover ? 0.25 : 1);
      row.v += (target - row.v) * Math.min(1, dt * 2.2);
      row.x += row.v * dt;
      paint(row);
    });
    frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  };

  const start = () => {
    if (frame || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  rows.forEach((row) => {
    const el = row.el;
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") row.hover = true; });
    el.addEventListener("pointerleave", () => { row.hover = false; });
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      row.drag = { id: e.pointerId, x: e.clientX, t: e.timeStamp, v: 0, moved: false };
    });
    el.addEventListener("pointermove", (e) => {
      const d = row.drag;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(dx) < 4) return;
        d.moved = true;
        el.setPointerCapture(e.pointerId);
        wrap.classList.add("is-dragging");
      }
      const dt = Math.max(e.timeStamp - d.t, 1) / 1000;
      d.v = d.v * 0.6 + (dx / dt) * 0.4;
      d.x = e.clientX;
      d.t = e.timeStamp;
      row.x += dx;
      paint(row);
    });
    const end = (e) => {
      const d = row.drag;
      if (!d || d.id !== e.pointerId) return;
      row.drag = null;
      wrap.classList.remove("is-dragging");
      if (d.moved) row.v = Math.max(-2400, Math.min(2400, d.v));
      start();
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  });

  const ready = () => {
    if (wrap.classList.contains("is-ready")) return;
    measure();
    rows.forEach(paint);
    wrap.classList.add("is-ready");
    start();
  };

  const imgs = [...wrap.querySelectorAll(".hm-marquee__set:first-child img")];
  Promise.all(
    imgs.map((img) =>
      img.complete
        ? (img.decode ? img.decode().catch(() => {}) : null)
        : new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          })
    )
  ).then(ready);
  setTimeout(ready, 2500); // never wait forever on a slow logo

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      start();
    }).observe(wrap);
  } else {
    visible = true;
  }
  document.addEventListener("visibilitychange", start);
  if ("ResizeObserver" in window) new ResizeObserver(() => wrap.classList.contains("is-ready") && measure()).observe(wrap);
}

function renderHomeFeatured() {
  const el = document.getElementById("hmFeatured");
  if (!el) return;

  el.innerHTML = HOME_FEATURED.map(
    (p) => `
      <a class="hm-card hm-project" href="${p.href}" ${p.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <div class="hm-mockup${p.still ? " is-still" : ""}" aria-hidden="true">
          <div class="hm-laptop">
            <div class="hm-laptop__screen"><div class="hm-screen" style="background-image:url('${p.desktop}')"></div></div>
            <div class="hm-laptop__base"></div>
          </div>
          <div class="hm-phone"><div class="hm-screen hm-screen--mobile" style="background-image:url('${p.mobile}')"></div></div>
        </div>
        <div class="hm-project__body">
          <span class="hm-project__logo${p.logoFit ? " is-fit" : ""}"><img src="${p.logo}" alt="" loading="lazy"></span>
          <span class="hm-project__info"><b>${homeEscape(p.name)}</b><small>${homeEscape(homeT(`work.${p.typeKey}`))}</small></span>
        </div>
      </a>`
  ).join("");

  observeHomeMockups(el);
}

function renderHomeMore() {
  const el = document.getElementById("hmMore");
  if (!el) return;

  el.innerHTML = HOME_MORE.map(
    (p) => `
      <a class="hm-card hm-thumb" href="${p.href}" ${p.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <img src="${p.image}" alt="${homeEscape(p.name)}" loading="lazy">
        <span><b>${homeEscape(p.name)}</b><small>${homeEscape(homeT(`work.${p.typeKey}`))}</small></span>
      </a>`
  ).join("");
}

function renderHomePlatforms() {
  const el = document.getElementById("hmPlatforms");
  if (!el) return;

  el.innerHTML = HOME_PLATFORMS.map((p) => {
    const href = HOME_CONFIG[p.key];
    const tag = href ? "a" : "div";
    const attrs = href ? `href="${href}" target="_blank" rel="noopener noreferrer"` : "";
    return `
      <${tag} class="hm-tile hm-platform" ${attrs}>
        <span class="hm-platform__icon" style="background:${p.color}"><i class="${p.icon}"></i></span>
        <span><b>${p.count}</b><small>${p.name}</small></span>
      </${tag}>`;
  }).join("");

  const topics = document.getElementById("hmTopics");
  if (topics) {
    topics.innerHTML = (homeT("content.topics", []) || []).map((t) => `<span class="hm-chip">${homeEscape(t)}</span>`).join("");
  }
}

function renderHomePartners() {
  const list = document.getElementById("hmPartners");
  if (list) {
    list.innerHTML = HOME_CONFIG.partners
      .map((p) => `<div class="hm-partner-row"><span>${homeEscape(p.name)}</span><b class="hm-green">${p.views}</b></div>`)
      .join("");
  }

  const grid = document.getElementById("hmResultsGrid");
  if (grid) {
    grid.innerHTML = HOME_CONFIG.partners
      .map(
        (p, i) =>
          p.image
            ? `
        <button class="hm-result" type="button" data-index="${i}" aria-label="${homeEscape(p.name)}: ${homeEscape(homeT("content.enlarge", "Enlarge"))}">
          <span class="hm-result__media">
            <img src="${p.image}" alt="${homeEscape(p.name)} results" loading="lazy">
            <span class="hm-result__zoom" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
          </span>
          <span class="hm-result__cap"><span>${homeEscape(p.name)}</span><b class="hm-green">${p.views}</b></span>
        </button>`
            : `
        <figure class="hm-result">
          <div class="hm-result__ph">${homeEscape(homeT("content.soon", "Screenshot soon"))}</div>
          <figcaption class="hm-result__cap"><span>${homeEscape(p.name)}</span><b class="hm-green">${p.views}</b></figcaption>
        </figure>`
      )
      .join("");
  }
}

let homeReviewTab = "stores";

// =========================
// Carousels: arrows + dots under any rail marked data-slider.
// The nav hides itself when everything fits.
// =========================

function initHomeSlider(rail) {
  if (!rail || rail.dataset.slider === "on") return;
  rail.dataset.slider = "on";

  const nav = document.createElement("div");
  nav.className = "hm-slider-nav";
  nav.innerHTML = `
    <div class="hm-dots" role="tablist"></div>
    <div class="hm-slider-arrows">
      <button class="hm-slider-btn" type="button" data-dir="-1" aria-label="Previous"><i class="hm-tri hm-tri--back fa-solid fa-play" aria-hidden="true"></i></button>
      <button class="hm-slider-btn" type="button" data-dir="1" aria-label="Next"><i class="hm-tri fa-solid fa-play" aria-hidden="true"></i></button>
    </div>`;
  rail.after(nav);

  const dotsEl = nav.querySelector(".hm-dots");
  const [prev, next] = nav.querySelectorAll(".hm-slider-btn");
  let pages = 0;
  let pending = false;

  const step = () => {
    const card = rail.firstElementChild;
    if (!card) return rail.clientWidth;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };
  const go = (page) => {
    const points = homeSnapPoints(rail);
    if (points.length) homeGlide(rail, points[Math.max(0, Math.min(points.length - 1, page))]);
  };

  const update = () => {
    pending = false;
    const max = rail.scrollWidth - rail.clientWidth;
    const s = step();
    const count = max > 2 ? Math.round(max / s) + 1 : 0;
    nav.classList.toggle("is-hidden", count < 2);
    if (count !== pages) {
      pages = count;
      dotsEl.innerHTML = Array.from({ length: count }, (_, i) => `<button class="hm-pager-dot" type="button" aria-label="${i + 1}" data-page="${i}"></button>`).join("");
    }
    const pos = Math.abs(rail.scrollLeft);
    const current = Math.min(pages - 1, Math.round(pos / s));
    dotsEl.querySelectorAll(".hm-pager-dot").forEach((d, i) => d.classList.toggle("is-active", i === current));
    prev.disabled = pos <= 2;
    next.disabled = pos >= max - 2;
  };
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  };

  nav.addEventListener("click", (e) => {
    const dot = e.target.closest(".hm-pager-dot");
    if (dot) return go(Number(dot.dataset.page));
    const btn = e.target.closest(".hm-slider-btn");
    if (!btn) return;
    const current = Math.round(Math.abs(rail.scrollLeft) / step());
    go(Math.max(0, current + Number(btn.dataset.dir)));
  });

  rail.addEventListener("scroll", schedule, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(rail);
  else window.addEventListener("resize", schedule);
  new MutationObserver(schedule).observe(rail, { childList: true });
  schedule();
}

function renderHomeReviews() {
  const el = document.getElementById("hmReviews");
  if (!el) return;

  const lang = homeLang();
  const feedback = (typeof translations !== "undefined" && translations[lang]?.feedback?.items) || [];
  let cards = [];

  if (homeReviewTab === "students") {
    cards = (homeT("reviews.students", []) || []).map((s) => ({
      name: s.name,
      text: s.text,
      avatar: s.avatar,
      rating: 5,
      role: homeT("reviews.roles.student"),
    }));
  } else {
    cards = HOME_REVIEWS[homeReviewTab]
      .map((r) => {
        if (r.key) {
          const item = homeT(`reviews.items.${r.key}`, null);
          if (!item) return null;
          return { name: item.name, text: item.text, rating: 5, avatar: r.avatar, logo: r.logo, role: item.role };
        }
        const f = feedback.find((entry) => entry?.name === r.feedbackName);
        if (!f) return null;
        return { name: f.name, text: f.text, rating: f.rating, avatar: f.avatar, role: homeT(`reviews.roles.${r.roleKey}`) };
      })
      .filter(Boolean);
  }

  el.innerHTML = cards
    .map(
      (c) => `
      <article class="hm-card hm-review">
        <span class="hm-stars" aria-label="${c.rating}/5">${homeStars(c.rating)}</span>
        <p>“${homeEscape(c.text)}”</p>
        <div class="hm-review__who">
          ${
            c.avatar
              ? `<img src="${c.avatar}" alt="" loading="lazy"${c.logo ? ' class="is-logo"' : ""}>`
              : `<span class="hm-review__initial">${homeEscape(c.name.charAt(0))}</span>`
          }
          <span><b>${homeEscape(c.name)}</b><small>${homeEscape(c.role)}</small></span>
        </div>
      </article>`
    )
    .join("");

  el.scrollLeft = 0;
}

function setHomeReviewTab(tab) {
  homeReviewTab = tab;
  document.querySelectorAll("#hmReviewTabs .hm-tab").forEach((btn) => {
    const on = btn.dataset.tab === tab;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-selected", String(on));
  });
  renderHomeReviews();
}

function applyHomeLinks() {
  const lang = homeLang();
  document.querySelectorAll(".js-whatsapp").forEach((a) => {
    a.href = homeWhatsApp();
  });

  const waitlistMsg =
    lang === "ar"
      ? "السلام عليكم، عايز أنضم للويت ليست بتاعة كورس Shopify."
      : "Hi Ziad, I'd like to join the Shopify course waitlist.";
  document.querySelectorAll(".js-waitlist").forEach((a) => {
    a.href = HOME_CONFIG.waitlistUrl || homeWhatsApp(waitlistMsg);
  });

  document.querySelectorAll(".js-shopify-price").forEach((el) => {
    el.textContent = HOME_CONFIG.shopifyCoursePrice;
  });
}

// =========================
// Mockup playback: screens scroll only while visible
// =========================

let homeMockupObserver = null;

function observeHomeMockups(root) {
  const mockups = root.querySelectorAll(".hm-mockup:not(.is-still)");
  if (!("IntersectionObserver" in window)) {
    mockups.forEach((m) => m.classList.add("is-playing"));
    return;
  }
  if (!homeMockupObserver) {
    homeMockupObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-playing", e.isIntersecting)),
      { threshold: 0.4 }
    );
  }
  mockups.forEach((m) => homeMockupObserver.observe(m));
}

// =========================
// Carousel motion: one eased glide used by mouse drag, arrows and dots,
// so every move lands softly on a card instead of jumping.
// (Touch keeps the phone's own native scrolling.)
// =========================

const homeEase = (t) => 1 - Math.pow(1 - t, 4);

function homeIsRtl(el) {
  return getComputedStyle(el).direction === "rtl";
}

// scrollLeft values where a card lines up with the start of the rail
function homeSnapPoints(el) {
  const rtl = homeIsRtl(el);
  const box = el.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
  const max = el.scrollWidth - el.clientWidth;
  const clamp = (v) => (rtl ? Math.min(0, Math.max(-max, v)) : Math.max(0, Math.min(max, v)));
  return [...el.children].map((child) => {
    const r = child.getBoundingClientRect();
    const delta = rtl ? r.right - (box.right - pad) : r.left - (box.left + pad);
    return clamp(el.scrollLeft + delta);
  });
}

function homeGlide(el, target, duration) {
  cancelAnimationFrame(el._glide || 0);
  const from = el.scrollLeft;
  const dist = target - from;
  if (Math.abs(dist) < 1) {
    el.classList.remove("is-gliding");
    return;
  }
  const time = duration || Math.min(820, 380 + Math.abs(dist) * 0.45);
  const start = performance.now();
  el.classList.add("is-gliding");
  const step = (now) => {
    const t = Math.min(1, (now - start) / time);
    el.scrollLeft = from + dist * homeEase(t);
    if (t < 1) el._glide = requestAnimationFrame(step);
    else el.classList.remove("is-gliding");
  };
  el._glide = requestAnimationFrame(step);
}

function homeStopGlide(el) {
  cancelAnimationFrame(el._glide || 0);
  el.classList.remove("is-gliding");
}

function homeGlideToNearest(el, projected) {
  const points = homeSnapPoints(el);
  if (!points.length) return;
  const target = points.reduce((best, p) => (Math.abs(p - projected) < Math.abs(best - projected) ? p : best), points[0]);
  homeGlide(el, target);
}

function enableDragScroll(el) {
  if (!el || el.dataset.drag === "on") return;
  el.dataset.drag = "on";

  let startX = 0;
  let startScroll = 0;
  let moved = false;
  let active = false;
  let samples = [];

  const updateDraggable = () => el.classList.toggle("is-draggable", el.scrollWidth > el.clientWidth + 2);
  updateDraggable();
  if ("ResizeObserver" in window) new ResizeObserver(updateDraggable).observe(el);
  new MutationObserver(updateDraggable).observe(el, { childList: true });

  el.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !el.classList.contains("is-draggable")) return;
    homeStopGlide(el);
    active = true;
    moved = false;
    startX = e.clientX;
    startScroll = el.scrollLeft;
    samples = [{ x: e.clientX, t: e.timeStamp }];
  });

  el.addEventListener("pointermove", (e) => {
    if (!active) return;
    const dx = e.clientX - startX;
    if (!moved) {
      if (Math.abs(dx) < 5) return;
      moved = true;
      el.classList.add("is-dragging");
      el.setPointerCapture(e.pointerId);
    }
    samples.push({ x: e.clientX, t: e.timeStamp });
    if (samples.length > 6) samples.shift();
    // a little resistance past the ends feels better than a hard stop
    el.scrollLeft = startScroll - dx;
  });

  const end = (e) => {
    if (!active) return;
    active = false;
    if (!moved) return;
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    // velocity from the last ~100ms of movement, in px per ms
    const last = samples[samples.length - 1];
    const first = samples.find((s) => last.t - s.t <= 100) || samples[0];
    const v = last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0;
    const projected = el.scrollLeft - Math.max(-3, Math.min(3, v)) * 260;
    el.classList.remove("is-dragging");
    homeGlideToNearest(el, projected);
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);

  // the user's own wheel or touch stops a glide right away
  el.addEventListener("wheel", () => homeStopGlide(el), { passive: true });
  el.addEventListener("touchstart", () => homeStopGlide(el), { passive: true });

  // a drag shouldn't open the card it started on
  el.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true
  );

  el.addEventListener("dragstart", (e) => e.preventDefault());
}

// =========================
// Results modal
// =========================

function bindHomeModal() {
  const modal = document.getElementById("hmResultsModal");
  const openBtn = document.getElementById("hmResultsOpen");
  const viewer = document.getElementById("hmViewer");
  if (!modal || !openBtn) return;

  const items = () => HOME_CONFIG.partners.filter((p) => p.image);
  let index = 0;

  const showViewer = (i) => {
    const list = items();
    if (!viewer || !list.length) return;
    index = (i + list.length) % list.length;
    const p = list[index];
    viewer.querySelector(".hm-viewer__img").src = p.image;
    viewer.querySelector(".hm-viewer__img").alt = `${p.name} results`;
    viewer.querySelector(".hm-viewer__name").textContent = p.name;
    viewer.querySelector(".hm-viewer__views").textContent = p.views;
    viewer.querySelector(".hm-viewer__count").textContent = `${index + 1} / ${list.length}`;
    viewer.hidden = false;
    viewer.querySelector(".hm-viewer__close").focus();
  };

  const closeViewer = () => {
    if (!viewer || viewer.hidden) return false;
    viewer.hidden = true;
    modal.querySelector(`.hm-result[data-index="${HOME_CONFIG.partners.indexOf(items()[index])}"]`)?.focus();
    return true;
  };

  const close = () => {
    closeViewer();
    modal.hidden = true;
    document.body.classList.remove("hm-modal-open");
    openBtn.focus();
  };

  openBtn.addEventListener("click", () => {
    modal.hidden = false;
    document.body.classList.add("hm-modal-open");
    modal.querySelector(".hm-modal__close")?.focus();
  });

  modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", close));

  // open the viewer from a thumbnail
  modal.addEventListener("click", (e) => {
    const card = e.target.closest(".hm-result[data-index]");
    if (!card) return;
    const partner = HOME_CONFIG.partners[Number(card.dataset.index)];
    showViewer(items().indexOf(partner));
  });

  if (viewer) {
    const rtl = () => document.documentElement.dir === "rtl";
    viewer.querySelector(".hm-viewer__prev").addEventListener("click", () => showViewer(index - 1));
    viewer.querySelector(".hm-viewer__next").addEventListener("click", () => showViewer(index + 1));
    viewer.querySelectorAll("[data-viewer-close]").forEach((el) => el.addEventListener("click", closeViewer));

    // swipe on touch screens
    let startX = null;
    viewer.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") startX = e.clientX;
    });
    viewer.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) < 40) return;
      const forward = rtl() ? dx > 0 : dx < 0;
      showViewer(index + (forward ? 1 : -1));
    });

    document.addEventListener("keydown", (e) => {
      if (viewer.hidden) return;
      if (e.key === "ArrowRight") showViewer(index + (rtl() ? -1 : 1));
      if (e.key === "ArrowLeft") showViewer(index + (rtl() ? 1 : -1));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || modal.hidden) return;
    if (!closeViewer()) close();
  });
}

// =========================
// Init
// =========================

// everything that changes with the language (logos don't, so they render once)
function renderHomePage() {
  renderHomeFeatured();
  renderHomeMore();
  renderHomePlatforms();
  renderHomePartners();
  renderHomeReviews();
  applyHomeLinks();
}

document.addEventListener("DOMContentLoaded", () => {
  renderHomePage();
  bindHomeModal();
  renderHomeLogos();
  document.querySelectorAll(".hm-rail, .hm-strip").forEach(enableDragScroll);
  document.querySelectorAll("[data-slider]").forEach(initHomeSlider);

  document.querySelectorAll("#hmReviewTabs .hm-tab").forEach((btn) => {
    btn.addEventListener("click", () => setHomeReviewTab(btn.dataset.tab));
  });

  document.querySelectorAll(".js-students-tab").forEach((a) => {
    a.addEventListener("click", () => setHomeReviewTab("students"));
  });
});

document.addEventListener("languagechange", renderHomePage);
