/* Course page: two courses on one page (full bundle + AI course), AR/EN, deep link ?course=ai */
(function () {
  const WA = "201225699265";
  const TXT = {
    ar: {
      wait: "أهلاً زياد، عايز أنضم لويت ليست كورس بناء متاجر Shopify (الباقة الكاملة).",
      ai: "أهلاً زياد، عايز أنضم لويت ليست كورس Build Your Store with AI.",
      q: "أهلاً زياد، عندي سؤال عن الكورس.",
      stickyB: { t: "كورس بناء متاجر Shopify", s: "الباقة الكاملة · الكورس + AI + 3 ثيمات", p: "3,499", o: "6,999", cur: "ج.م", l: "الإطلاق 20 أبريل – 30 مايو", cta: "احجز مكانك", sub: "الباقة الكاملة" },
      stickyA: { t: "ابني ستورك بالـ AI", s: "كورس الـ AI · ستور كامل على ثيم مجاني", p: "1,499", o: "2,499", cur: "ج.م", l: "ترقية للباقة بالفرق بس", cta: "احجز كورس الـ AI", sub: "كورس الـ AI" },
    },
    en: {
      wait: "Hi Ziad, I'd like to join the waitlist for the Shopify Store Building course (full bundle).",
      ai: "Hi Ziad, I'd like to join the waitlist for the Build Your Store with AI course.",
      q: "Hi Ziad, I have a question about the course.",
      stickyB: { t: "Shopify Store Building course", s: "Full bundle · Course + AI + 3 themes", p: "3,499", o: "6,999", cur: "EGP", l: "Launch 20 April – 30 May", cta: "Join the waitlist", sub: "Full bundle" },
      stickyA: { t: "Build your store with AI", s: "AI course · a full store on a free theme", p: "1,499", o: "2,499", cur: "EGP", l: "Upgrade later, pay the difference", cta: "Join for the AI course", sub: "AI course" },
    },
  };
  const IG = ["youssef_ehab207", "tarekdemerdash.ecom", "div.riadramadan"];
  const ARROW = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></svg>';

  const host = document.getElementById("cp-root");
  if (!host) return;
  const AR_HTML = host.innerHTML;
  let EN_HTML = null;
  const state = { lang: null, mode: new URLSearchParams(location.search).get("course") === "ai" ? "ai" : "bundle" };

  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const lang = () => (localStorage.getItem("lang") === "en" ? "en" : "ar");
  const $all = (sel, el = host) => Array.from(el.querySelectorAll(sel));

  function modeEl(m) { return host.querySelector(`.cp-mode[data-mode="${m}"]`); }

  function setMode(m, scroll) {
    state.mode = m;
    $all(".cp-mode").forEach((el) => (el.hidden = el.dataset.mode !== m));
    $all(".mtab").forEach((b) => b.classList.toggle("on", (b.dataset.act === "toA") === (m === "ai")));
    const url = new URL(location.href);
    if (m === "ai") url.searchParams.set("course", "ai"); else url.searchParams.delete("course");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
    renderSticky();
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function wireLinks() {
    const L = lang(), T = TXT[L];
    ["bundle", "ai"].forEach((m) => {
      const root = modeEl(m); if (!root) return;
      root.querySelectorAll("a.btn").forEach((a) => {
        if (a.classList.contains("pop__go")) return;
        const txt = a.textContent || "";
        if (a.classList.contains("aionly__btn")) { a.href = "?course=ai"; a.dataset.go = "ai"; return; }
        if (a.closest(".aio__l")) { a.href = location.pathname; a.dataset.go = "bundle"; return; }
        if (/واتساب|WhatsApp/i.test(txt)) { a.href = wa(T.q); a.target = "_blank"; a.rel = "noopener"; return; }
        if (a.classList.contains("btn--g") && a.closest(".ctas") && a.closest(".hero")) { a.href = "#cp-cur"; a.dataset.go = "cur"; return; }
        if (a.classList.contains("btn--p")) { a.href = wa(m === "ai" ? T.ai : T.wait); a.target = "_blank"; a.rel = "noopener"; }
      });
    });
    // instagram links in student heads and popups
    $all('.sc[data-sc="sp"]').forEach((p) => {
      const i = +p.dataset.i, chip = p.querySelector(".studhead .chip");
      if (chip && !chip.closest("a")) {
        const a = document.createElement("a");
        a.href = `https://www.instagram.com/${IG[i]}/`; a.target = "_blank"; a.rel = "noopener"; a.className = "cp-iglink";
        chip.parentNode.insertBefore(a, chip); a.appendChild(chip);
      }
    });
    $all(".pop__go").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    // curriculum anchors
    ["bundle", "ai"].forEach((m) => {
      const root = modeEl(m); if (!root) return;
      const cur = root.querySelector(".cur") || root.querySelector(".lecs");
      if (cur) { const sec = cur.closest(".sec") || cur; sec.id = m === state.mode ? "cp-cur" : ""; sec.dataset.cur = m; }
    });
  }

  function lecInit() {
    $all(".lec").forEach((lec) => {
      const parts = lec.querySelector(".parts"), tog = lec.querySelector(".tog");
      if (!parts && tog) tog.textContent = "";
    });
  }

  function showPop(j) {
    $all('.sc[data-sc="pp"]').forEach((p) => (p.hidden = p.dataset.i !== String(j)));
    document.documentElement.style.overflow = j === null ? "" : "hidden";
  }

  function onClick(e) {
    const act = e.target.closest("[data-act]");
    const go = e.target.closest("[data-go]");
    if (go) {
      e.preventDefault();
      if (go.dataset.go === "ai") setMode("ai", true);
      else if (go.dataset.go === "bundle") setMode("bundle", true);
      else if (go.dataset.go === "cur") {
        const sec = host.querySelector(`[data-cur="${state.mode}"]`);
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    if (act) {
      const a = act.dataset.act, i = act.dataset.i;
      if (a === "toA") return setMode("ai");
      if (a === "toB") return setMode("bundle");
      if (a === "pick") {
        const wrap = act.closest(".cur") || host;
        wrap.querySelectorAll(".stage").forEach((s) => s.classList.toggle("on", s === act));
        wrap.querySelectorAll('.sc[data-sc="show"]').forEach((p) => (p.hidden = p.dataset.i !== i));
        return;
      }
      if (a === "who") {
        const sec = act.closest(".studsec") || host;
        sec.querySelectorAll(".stud[data-act]").forEach((s) => s.classList.toggle("on", s === act));
        sec.querySelectorAll('.sc[data-sc="sp"]').forEach((p) => (p.hidden = p.dataset.i !== i));
        return;
      }
      if (a === "op") return showPop(i);
      if (a === "cl") return showPop(null);
    }
    const lh = e.target.closest(".lec__h");
    if (lh) {
      const lec = lh.parentNode, parts = lec.querySelector(".parts"), tog = lh.querySelector(".tog");
      if (!parts) return;
      const open = parts.hidden;
      parts.hidden = !open; lec.classList.toggle("open", open);
      if (tog) tog.textContent = open ? "−" : "+";
      return;
    }
    const qh = e.target.closest(".q__h");
    if (qh) {
      const p = qh.parentNode.querySelector("p"), sign = qh.lastElementChild;
      if (!p) return;
      p.hidden = !p.hidden; if (sign) sign.textContent = p.hidden ? "+" : "−";
      return;
    }
    const arr = e.target.closest(".arrows > span");
    if (arr) {
      const row = arr.closest(".wrap").querySelector(".revs");
      if (!row) return;
      const first = arr.parentNode.firstElementChild === arr;
      const dirRtl = getComputedStyle(row).direction === "rtl";
      const step = row.clientWidth * 0.85 * (first ? -1 : 1) * (dirRtl ? -1 : 1);
      row.scrollBy({ left: step, behavior: "smooth" });
    }
  }

  /* sticky bar */
  let sticky;
  function renderSticky() {
    const L = lang(), T = TXT[L], S = state.mode === "ai" ? T.stickyA : T.stickyB;
    if (!sticky) {
      sticky = document.createElement("div"); sticky.className = "cps"; document.body.appendChild(sticky);
    }
    sticky.dir = L === "ar" ? "rtl" : "ltr";
    sticky.innerHTML = `<div class="cps__bar"><span class="cps__ic"><i class="fa-solid ${state.mode === "ai" ? "fa-wand-magic-sparkles" : "fa-graduation-cap"}"></i></span>
      <span class="cps__tx"><b>${S.t}</b><small>${S.s}</small></span>
      <span class="cps__pr"><b>${S.p}<small>${S.cur}</small></b><s>${S.o}</s><span class="cps__m">${S.sub}</span></span>
      <span class="cps__ln"><i class="fa-regular ${state.mode === "ai" ? "fa-circle-up" : "fa-calendar"}"></i> ${S.l}</span>
      <a class="cps__cta" href="${wa(state.mode === "ai" ? T.ai : T.wait)}" target="_blank" rel="noopener">${S.cta} ${ARROW}</a></div>`;
    updateSticky();
  }
  function updateSticky() {
    if (!sticky) return;
    const root = modeEl(state.mode);
    const heroCta = root && root.querySelector(".hero .ctas");
    const fin = root && root.querySelector(".final");
    const vh = window.innerHeight;
    const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
    const nearFinal = fin ? fin.getBoundingClientRect().top < vh - 40 : false;
    const popOpen = $all('.sc[data-sc="pp"]').some((p) => !p.hidden);
    sticky.classList.toggle("show", pastHero && !nearFinal && !popOpen);
  }

  async function render(L) {
    if (L === state.lang) return;
    if (L === "en") {
      if (!EN_HTML) {
        try { EN_HTML = await fetch("/assets/course/course-en.html").then((r) => r.text()); } catch (e) { return; }
      }
      host.innerHTML = EN_HTML;
    } else {
      host.innerHTML = AR_HTML;
    }
    state.lang = L;
    document.title = L === "ar" ? "كورس بناء متاجر Shopify بالعربي | زياد عماد" : "Shopify Store Building Course in Arabic | Ziad Emad";
    wireLinks(); lecInit(); setMode(state.mode);
  }

  host.addEventListener("click", onClick);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") showPop(null); });
  window.addEventListener("scroll", updateSticky, { passive: true });
  window.addEventListener("resize", updateSticky);

  // follow the site language switch
  const hook = () => {
    if (typeof window.setLanguage === "function" && !window.setLanguage.__cp) {
      const orig = window.setLanguage;
      const wrapped = function (l) { orig(l); render(l === "en" ? "en" : "ar"); };
      wrapped.__cp = true; window.setLanguage = wrapped;
    }
  };
  hook(); document.addEventListener("DOMContentLoaded", hook);
  document.addEventListener("languagechange", (e) => render(e.detail === "en" ? "en" : "ar"));

  state.lang = "ar";
  if (lang() === "en") render("en"); else { wireLinks(); lecInit(); setMode(state.mode); }
})();
