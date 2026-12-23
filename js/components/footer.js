// =========================
// Social Links (Static)
// =========================

// Leave href empty to hide a link (e.g. TikTok until the profile link is added)
const socialLinks = [
  {
    key: "tiktok",
    href: "https://www.tiktok.com/@ziademad2023",
    icon: "fa-brands fa-tiktok",
  },
  {
    key: "youtube",
    href: "https://www.youtube.com/@ziademad2023",
    icon: "fa-brands fa-youtube",
  },
  {
    key: "instagram",
    href: "https://www.instagram.com/ziiademad_/",
    icon: "fa-brands fa-instagram",
  },
  {
    key: "facebook",
    href: "https://www.facebook.com/ZiadEmad2004",
    icon: "fa-brands fa-facebook-f",
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/in/ziad-emad2004/",
    icon: "fa-brands fa-linkedin-in",
  },
];

// =========================
// Generate Social Links (Translated)
// =========================

function generateSocialLinks() {
  const lang = getCurrentLanguage();
  const dict = translations[lang];

  return socialLinks
    .filter((item) => item.href)
    .map((item) => {
      const label =
        dict?.footer?.socials?.[item.key] || item.key;

      return `
        <a 
          href="${item.href}" 
          class="footer-social-link" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="${label}"
        >
          <i class="${item.icon}"></i>
        </a>
      `;
    })
    .join("");
}

// =========================
// Render Footer
// =========================

function renderFooter() {
  const footerContainer = document.getElementById("footer-container");
  if (!footerContainer) return;

  const lang = getCurrentLanguage();
  const f = translations[lang]?.footer || {};
  const wa = typeof whatsappLink !== "undefined" ? whatsappLink : "https://wa.me/201225699265";
  const onHome = typeof isHomePage === "function" && isHomePage();
  const anchor = (id) => (onHome ? `#${id}` : `/#${id}`);

  footerContainer.innerHTML = `
    <div class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${anchor("home")}" class="footer-logo">ZIAD</a>
            <p class="footer-text">${f.tagline || "E-commerce stores, websites & content."}</p>
            <div class="footer-socials">${generateSocialLinks()}</div>
          </div>

          <div class="footer-col">
            <b>${f.explore || "Explore"}</b>
            <a href="${anchor("work")}">${translations[lang]?.nav?.work || "Work"}</a>
            <a href="${anchor("content")}">${translations[lang]?.nav?.content || "Content"}</a>
            <a href="/pages/course">${f.linkCourse || "ZE Academy"}</a>
            <a href="${anchor("reviews")}">${translations[lang]?.nav?.reviews || "Reviews"}</a>
          </div>

          <div class="footer-col">
            <b>${f.services || "Services"}</b>
            <a href="/pages/shopify">${f.linkStores || "E-commerce stores"}</a>
            <a href="${wa}" target="_blank" rel="noopener noreferrer">${f.linkWebsites || "Websites"}</a>
            <a href="${anchor("content")}">${f.linkVideos || "App reviews"}</a>
          </div>

          <div class="footer-col">
            <b>${f.contactTitle || "Contact"}</b>
            <a href="${wa}" target="_blank" rel="noopener noreferrer">${f.linkWhatsapp || "WhatsApp"}</a>
            <a href="${wa}" target="_blank" rel="noopener noreferrer">${f.linkConsult || "Free consultation"}</a>
            <a href="/pages/contact">${f.linkContact || "Contact page"}</a>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${f.copy || "© 2026 Ziad Emad"}</span>
          <span>${f.madeIn || "Made in Egypt · ziademad.co"}</span>
        </div>
      </div>
    </div>
  `;
}

// =========================
// Init
// =========================

function initFooter() {
  renderFooter();
}

// =========================
// First Load
// =========================

document.addEventListener("DOMContentLoaded", () => {
  initFooter();
});