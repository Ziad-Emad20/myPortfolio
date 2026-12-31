/* First-visit language suggestion: a small, non-blocking card. Shows once, remembers the choice. */
(function () {
  const ASKED = "langAsked";
  if (localStorage.getItem(ASKED) || window.__PAGE_LANG_KEY || window.__FIXED_LANG) return; // pages with their own language never ask

  const browserAr = (navigator.languages || [navigator.language || ""]).some((l) => /^ar\b/i.test(l || ""));
  const current = localStorage.getItem("lang") === "ar" ? "ar" : "en";
  const autoSet = sessionStorage.getItem("langAuto") === "1"; // the course page picked Arabic for this visitor
  const stored = localStorage.getItem("lang");

  let suggest = null;
  if (!stored || autoSet) {
    if (current === "en" && browserAr) suggest = "ar";
    if (current === "ar" && !browserAr) suggest = "en";
  }
  if (!suggest) return;

  const COPY = {
    ar: { t: "الموقع متاح بالعربي", s: "شكلك بتتكلم عربي، تحب تكمل بالعربي؟", yes: "اعرضه بالعربي", no: "خليه إنجليزي", dir: "rtl" },
    en: { t: "Prefer English?", s: "This page is in Arabic. Want to switch to English?", yes: "Switch to English", no: "Keep Arabic", dir: "ltr" },
  };
  const c = COPY[suggest];

  const css = `
  .lsg{position:fixed;z-index:2500;inset-inline-end:18px;bottom:18px;width:min(360px,calc(100% - 24px));font-family:Poppins,"Segoe UI",Tahoma,system-ui,sans-serif;color:#fff;
    padding:16px;border-radius:20px;background:rgba(8,12,34,.94);border:1px solid rgba(124,151,255,.28);box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 40px rgba(0,81,255,.15);
    backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);transform:translateY(130%);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .4s}
  .lsg.show{transform:none;opacity:1}
  .lsg__top{display:flex;gap:12px;align-items:flex-start}
  .lsg__ic{width:42px;height:42px;flex-shrink:0;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:17px;background:linear-gradient(160deg,rgba(0,81,255,.4),rgba(0,81,255,.12));border:1px solid rgba(124,151,255,.3);color:#cfe0ff}
  .lsg__tx{flex:1;min-width:0}.lsg__tx b{display:block;font-size:15px}.lsg__tx small{display:block;margin-top:3px;font-size:12.5px;line-height:1.55;color:rgba(224,232,255,.7)}
  .lsg__x{all:unset;cursor:pointer;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:rgba(224,232,255,.6)}
  .lsg__x:hover{background:rgba(255,255,255,.06);color:#fff}
  .lsg__btns{display:flex;gap:8px;margin-top:14px}
  .lsg__btns button{all:unset;cursor:pointer;flex:1;text-align:center;height:40px;line-height:40px;border-radius:999px;font-size:13.5px;font-weight:600}
  .lsg__btns .lsg__yes{background:linear-gradient(180deg,#005fff,#003eac);border:1px solid rgba(115,161,255,.35);box-shadow:0 8px 20px rgba(0,68,255,.3)}
  .lsg__btns .lsg__no{background:rgba(255,255,255,.05);border:1px solid rgba(124,151,255,.22);color:rgba(224,232,255,.85)}
  @media (max-width:600px){.lsg{inset-inline:10px;bottom:84px;width:auto}}`;

  function close(choice) {
    localStorage.setItem(ASKED, "1");
    sessionStorage.removeItem("langAuto");
    if (choice) {
      const cur = localStorage.getItem("lang") === "ar" ? "ar" : "en";
      const btn = document.querySelector(".lang-toggle-btn");
      if (cur !== choice) {
        if (btn) btn.click();
        else if (typeof window.setLanguage === "function") window.setLanguage(choice);
        else { localStorage.setItem("lang", choice); location.reload(); }
      }
    }
    el.classList.remove("show");
    setTimeout(() => el.remove(), 500);
  }

  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  const el = document.createElement("div");
  el.className = "lsg"; el.dir = c.dir; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", c.t); el.setAttribute("aria-live", "polite");
  el.lang = suggest;
  el.innerHTML = `<div class="lsg__top"><span class="lsg__ic"><i class="fa-solid fa-language"></i></span>
    <span class="lsg__tx"><b>${c.t}</b><small>${c.s}</small></span>
    <button class="lsg__x" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div>
    <div class="lsg__btns"><button class="lsg__yes">${c.yes}</button><button class="lsg__no">${c.no}</button></div>`;
  el.querySelector(".lsg__yes").addEventListener("click", () => close(suggest));
  el.querySelector(".lsg__no").addEventListener("click", () => close(null));
  el.querySelector(".lsg__x").addEventListener("click", () => close(null));

  const show = () => { document.body.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show"))); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(show, 1600));
  else setTimeout(show, 1600);
})();
