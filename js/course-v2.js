/* Course page: two courses on one page (full bundle + AI course), AR/EN, deep link ?course=ai */
(function () {
  const WA = "201225699265";
  const TXT = {
    ar: {
      wait: "أهلاً زياد، عايز أنضم لويت ليست كورس بناء متاجر Shopify (الباقة الكاملة).",
      ai: "أهلاً زياد، عايز أنضم لويت ليست كورس Build Your Store with AI.",
      q: "أهلاً زياد، عندي سؤال عن الكورس.",
      inst: "أهلاً زياد، حابب أشترك في الكورس بس عايز أقسّط المبلغ على أكتر من دفعة. ينفع؟",
      alt: { t: "مش قادر تدفع مرة واحدة؟", s: "قسّط المبلغ على أكتر من دفعة · كلمنا ونظبطها معاك", cta: "قسّطها معانا" },
      stickyB: { t: "كورس بناء متاجر Shopify", s: "الباقة الكاملة · الكورس والـ AI و3 ثيمات", p: "3,499", o: "6,999", cur: "ج.م", l: "الإطلاق 20 أبريل – 30 مايو", cta: "احجز مكانك", sub: "الباقة الكاملة" },
      stickyA: { t: "ابني ستورك بالـ AI", s: "كورس الـ AI · ستور كامل على ثيم مجاني", p: "1,499", o: "2,499", cur: "ج.م", l: "ترقية للباقة بالفرق بس", cta: "احجز كورس الـ AI", sub: "كورس الـ AI" },
    },
    en: {
      wait: "Hi Ziad, I'd like to join the waitlist for the Shopify Store Building course (full bundle).",
      ai: "Hi Ziad, I'd like to join the waitlist for the Build Your Store with AI course.",
      q: "Hi Ziad, I have a question about the course.",
      inst: "Hi Ziad, I'd like to join the course but pay in installments. Is that possible?",
      alt: { t: "Can’t pay all at once?", s: "Split it into installments · message us and we’ll sort it out", cta: "Pay in installments" },
      stickyB: { t: "Shopify Store Building course", s: "Full bundle · Course + AI + 3 themes", p: "3,499", o: "6,999", cur: "EGP", l: "Launch 20 April – 30 May", cta: "Join the waitlist", sub: "Full bundle" },
      stickyA: { t: "Build your store with AI", s: "AI course · a full store on a free theme", p: "1,499", o: "2,499", cur: "EGP", l: "Upgrade later, pay the difference", cta: "Join for the AI course", sub: "AI course" },
    },
  };
  const IG = ["youssef_ehab207", "tarekdemerdash.ecom", "div.riadramadan"];
  const ARROW = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></svg>';

  const host = document.getElementById("cp-root");
  if (!host) return;
  const CACHE = {};
  const state = { lang: null, mode: new URLSearchParams(location.search).get("course") === "ai" ? "ai" : "bundle" };

  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const lang = () => (localStorage.getItem(window.__PAGE_LANG_KEY || "lang") === "en" ? "en" : "ar");
  const $all = (sel, el = host) => Array.from(el.querySelectorAll(sel));

  function modeEl(m) { return host.querySelector(`.cp-mode[data-mode="${m}"]`); }

  function setMode(m, scroll) {
    state.mode = m;
    $all(".cp-mode").forEach((el) => { const show = el.dataset.mode === m; if (show && el.hidden) enter(el); el.hidden = !show; });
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
      root.querySelectorAll("a.inst").forEach((a) => { a.href = wa(T.inst); a.target = "_blank"; a.rel = "noopener"; });
      root.querySelectorAll("a.stud--you").forEach((a) => { a.href = "#cp-final"; a.removeAttribute("target"); a.dataset.go = "final"; });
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

  function showPop(j, kind = "pp") {
    $all('.sc[data-sc="pp"], .sc[data-sc="pc"]').forEach((p) => (p.hidden = !(p.dataset.sc === kind && p.dataset.i === String(j))));
    document.documentElement.style.overflow = j === null ? "" : "hidden";
  }

  function onClick(e) {
    const act = e.target.closest("[data-act]");
    const go = e.target.closest("[data-go]");
    if (go) {
      e.preventDefault();
      if (go.dataset.go === "ai") setMode("ai", true);
      else if (go.dataset.go === "bundle") setMode("bundle", true);
      else if (go.dataset.go === "final") {
        const fin = modeEl(state.mode)?.querySelector(".final");
        if (fin) { fin.scrollIntoView({ behavior: "smooth", block: "center" }); fin.classList.remove("cp-ping"); void fin.offsetWidth; fin.classList.add("cp-ping"); }
      }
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
        wrap.querySelectorAll('.sc[data-sc="show"]').forEach((p) => { p.hidden = p.dataset.i !== i; if (!p.hidden) enter(p); });
        return;
      }
      if (a === "who") {
        const sec = act.closest(".studsec") || host;
        sec.querySelectorAll(".stud[data-act]").forEach((s) => s.classList.toggle("on", s === act));
        sec.querySelectorAll('.sc[data-sc="sp"]').forEach((p) => { p.hidden = p.dataset.i !== i; if (!p.hidden) enter(p); });
        return;
      }
      if (a === "op") return showPop(i);
      if (a === "oc") return showPop(i, "pc");
      if (a === "cl") return showPop(null);
    }
    const lh = e.target.closest(".lec__h");
    if (lh) {
      const lec = lh.parentNode, parts = lec.querySelector(".parts"), tog = lh.querySelector(".tog");
      if (!parts) return;
      const open = parts.hidden;
      if (open) {
        lec.parentNode.querySelectorAll(":scope > .lec").forEach((o) => {
          if (o === lec) return;
          const op = o.querySelector(".parts"), ot = o.querySelector(".tog");
          if (op && !op.hidden) { op.hidden = true; o.classList.remove("open"); if (ot) ot.textContent = "+"; }
        });
      }
      parts.hidden = !open; lec.classList.toggle("open", open);
      if (tog) tog.textContent = open ? "−" : "+";
      if (open) { const r = lh.getBoundingClientRect(); if (r.top < 70) window.scrollBy({ top: r.top - 90, behavior: "smooth" }); }
      return;
    }
    const qh = e.target.closest(".q__h");
    if (qh) {
      const p = qh.parentNode.querySelector("p"), sign = qh.lastElementChild;
      if (!p) return;
      const opening = p.hidden;
      if (opening) qh.closest(".faq")?.querySelectorAll(".q").forEach((q) => {
        const qp = q.querySelector("p"), qs = q.querySelector(".q__h")?.lastElementChild;
        if (qp && q !== qh.parentNode && !qp.hidden) { qp.hidden = true; if (qs) qs.textContent = "+"; }
      });
      p.hidden = !opening; if (sign) sign.textContent = opening ? "−" : "+";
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


  /* mouse drag for the horizontal rows (touch already swipes natively) */
  function enableDrag() {
    $all(".revs, .studs, .out, .stages, .flow__row, .proj--real").forEach((row) => {
      if (row.__drag) return; row.__drag = true;
      let down = false, sx = 0, sl = 0, moved = false;
      row.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || row.scrollWidth <= row.clientWidth + 2) return;
        down = true; moved = false; sx = e.clientX; sl = row.scrollLeft; row.style.scrollSnapType = "none"; row.style.cursor = "grabbing";
      });
      window.addEventListener("pointermove", (e) => {
        if (!down) return; const dx = e.clientX - sx;
        if (Math.abs(dx) > 4) moved = true;
        row.scrollLeft = sl - dx;
      });
      window.addEventListener("pointerup", () => {
        if (!down) return; down = false; row.style.cursor = ""; row.style.scrollSnapType = "";
      });
      row.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      row.addEventListener("dragstart", (e) => e.preventDefault());
    });
  }


  function syncDots() {
    $all(".revs").forEach((row) => {
      if (row.__dots) return; row.__dots = true;
      const dots = row.closest(".wrap")?.querySelectorAll(".pdots i"); if (!dots || !dots.length) return;
      const upd = () => {
        const card = row.querySelector(".rev"); if (!card) return;
        const step = card.getBoundingClientRect().width + 16;
        const max = row.scrollWidth - row.clientWidth;
        let i = Math.round(Math.abs(row.scrollLeft) / step);
        if (max > 0 && Math.abs(row.scrollLeft) >= max - 4) i = dots.length - 1;
        dots.forEach((d, k) => d.classList.toggle("on", k === Math.min(i, dots.length - 1)));
      };
      row.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
      dots.forEach((d, k) => { d.style.cursor = "pointer"; d.addEventListener("click", () => {
        const card = row.querySelector(".rev"); const step = card.getBoundingClientRect().width + 16;
        const sign = getComputedStyle(row).direction === "rtl" ? -1 : 1;
        row.scrollTo({ left: sign * step * k, behavior: "smooth" });
      }); });
    });
  }


  function enter(el) { el.classList.remove("cp-enter"); void el.offsetWidth; el.classList.add("cp-enter"); setTimeout(() => el.classList.remove("cp-enter"), 700); }

  /* hero entrance waits for the loader */
  function heroGo() {
    const pgEl = host.querySelector(".pg.cp"); if (!pgEl) return;
    const root = document.documentElement;
    const go = () => pgEl.classList.add("cp-go");
    if (!root.classList.contains("ze-loading")) return requestAnimationFrame(go);
    const mo = new MutationObserver(() => { if (!root.classList.contains("ze-loading")) { mo.disconnect(); setTimeout(go, 120); } });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    setTimeout(go, 3000);
  }

  /* numbers count up when they come into view */
  function countUp() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, raw = el.textContent, m = raw.match(/(\d+(?:\.\d+)?)/);
      if (!m) return;
      const end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, pre = raw.slice(0, m.index), post = raw.slice(m.index + m[1].length);
      const t0 = performance.now(), dur = 1100;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + v.toFixed(dec) + post;
        if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    $all(".trust b, .istats b, .eq__row b").forEach((b) => { if (!b.__cu && /\d/.test(b.textContent) && b.textContent.length < 12) { b.__cu = 1; io.observe(b); } });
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
      <a class="cps__cta" href="${wa(state.mode === "ai" ? T.ai : T.wait)}" target="_blank" rel="noopener">${S.cta} ${ARROW}</a></div>
      <div class="cps__bar cps__bar--alt" aria-hidden="true"><span class="cps__ic"><i class="fa-regular fa-calendar-check"></i></span>
      <span class="cps__tx"><b>${T.alt.t}</b><small>${T.alt.s}</small></span>
      <a class="cps__cta" href="${wa(T.inst)}" target="_blank" rel="noopener" tabindex="-1"><i class="fa-brands fa-whatsapp"></i> ${T.alt.cta}</a></div>`;
    sticky.classList.add("cps--duo");
    if (state.mode === "ai") sticky.classList.remove("alt");
    startFlip();
    updateSticky();
  }
  // rotate the sticky bar between the price and the installments nudge
  let flipT, flipHover = false;
  function startFlip() {
    if (flipT || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = (alt) => {
      flipT = setTimeout(() => {
        if (state.mode === "ai") { if (sticky) sticky.classList.remove("alt"); return tick(false); }
        if (!sticky || flipHover || document.hidden || !sticky.classList.contains("show")) return tick(alt);
        sticky.classList.toggle("alt", !alt);
        const [m, a] = sticky.querySelectorAll(".cps__bar");
        if (m && a) { m.setAttribute("aria-hidden", String(!alt)); a.setAttribute("aria-hidden", String(alt));
          m.querySelector(".cps__cta").tabIndex = alt ? 0 : -1; a.querySelector(".cps__cta").tabIndex = alt ? -1 : 0; }
        tick(!alt);
      }, alt ? 4500 : 7000);
    };
    sticky.addEventListener("mouseenter", () => { flipHover = true; });
    sticky.addEventListener("mouseleave", () => { flipHover = false; });
    tick(false);
  }
  function updateSticky() {
    if (!sticky) return;
    const root = modeEl(state.mode);
    const heroCta = root && root.querySelector(".hero .ctas");
    const fin = root && root.querySelector(".final");
    const vh = window.innerHeight;
    const pastHero = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
    const nearFinal = fin ? fin.getBoundingClientRect().top < vh - 40 : false;
    const popOpen = $all('.sc[data-sc="pp"], .sc[data-sc="pc"]').some((p) => !p.hidden);
    sticky.classList.toggle("show", pastHero && !nearFinal && !popOpen);
  }

  async function render(L) {
    if (L === state.lang) return;
    if (!CACHE[L]) {
      try { CACHE[L] = await fetch(`/assets/course/course-${L}.html`).then((r) => r.text()); } catch (e) { return; }
    }
    host.innerHTML = CACHE[L];
    state.lang = L;
    document.title = L === "ar" ? "كورس بناء متاجر Shopify بالعربي | زياد عماد" : "Shopify Store Building Course in Arabic | Ziad Emad";
    wireLinks(); lecInit(); enableDrag(); syncDots(); setMode(state.mode); heroGo(); countUp();
    if (window.__revealScan) setTimeout(window.__revealScan, 50);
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

  // /pages/course#students (from the home page)
  // deep links from the menu: #students, #curriculum, #pricing, #faq
  const HASH = { students: ".studsec", curriculum: () => `[data-cur="${state.mode}"]`, pricing: ".offer, .aio", faq: ".faq" };
  function goHash(smooth) {
    const k = location.hash.slice(1); if (!HASH[k]) return;
    const sel = typeof HASH[k] === "function" ? HASH[k]() : HASH[k];
    const top = () => { const s = (modeEl(state.mode) || host).querySelector(sel) || host.querySelector(sel); return s ? s.getBoundingClientRect().top + scrollY - 92 : null; };
    const y = top(); if (y == null) return;
    scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    setTimeout(() => { const y2 = top(); if (y2 != null && Math.abs(y2 - scrollY) > 4) scrollTo({ top: y2 }); }, 1100);
  }
  if (location.hash) setTimeout(() => goHash(true), document.documentElement.classList.contains("ze-loading") ? 1700 : 400);
  window.addEventListener("hashchange", () => goHash(true));
  state.lang = "ar";
  if (lang() === "en") render("en"); else { wireLinks(); lecInit(); enableDrag(); syncDots(); setMode(state.mode); heroGo(); countUp(); }
})();
