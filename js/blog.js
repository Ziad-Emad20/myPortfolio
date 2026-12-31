/* Blog: category filter (index), reading progress, active table-of-contents item, copy link */
(function () {
  const $all = (s, r = document) => Array.from(r.querySelectorAll(s));

  // index: filter by category
  const tabs = $all(".bl-tab");
  if (tabs.length) {
    tabs.forEach((t) => t.addEventListener("click", () => {
      const f = t.dataset.f;
      tabs.forEach((x) => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", String(x === t)); });
      $all(".bl-card[data-cat]").forEach((c) => { c.hidden = f !== "all" && c.dataset.cat !== f; });
      // the hero says who this tab is for
      const who = document.querySelector(".bl-who"), say = document.querySelector(".bl-say");
      if (who && t.dataset.who) {
        [who, say].forEach((el) => el && el.classList.add("is-swap"));
        setTimeout(() => {
          who.textContent = t.dataset.who; if (say) say.textContent = t.dataset.say;
          [who, say].forEach((el) => el && el.classList.remove("is-swap"));
        }, 180);
      }
    }));
  }

  // article: reading progress + active TOC link
  const art = document.querySelector(".bl-art");
  const bar = document.querySelector(".bl-progress i");
  if (art) {
    const links = $all(".bl-toc a");
    const heads = links.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
    const onScroll = () => {
      const r = art.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.35 - r.top) / Math.max(1, r.height - innerHeight * 0.5)));
      if (bar) bar.style.transform = `scaleX(${p})`;
      let cur = -1; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) cur = i; });
      links.forEach((a, i) => a.classList.toggle("is-on", i === cur));
    };
    addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true }); onScroll();
    // close the table of contents on small screens so the article starts sooner
    const toc = document.querySelector(".bl-toc");
    if (toc && matchMedia("(max-width: 1024px)").matches) toc.open = false;
    links.forEach((a) => a.addEventListener("click", () => { if (toc && matchMedia("(max-width: 1024px)").matches) toc.open = false; }));
  }

  // copy link
  $all(".bl-copy").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.url); b.classList.add("is-done"); b.innerHTML = '<i class="fa-solid fa-check"></i>'; setTimeout(() => { b.classList.remove("is-done"); b.innerHTML = '<i class="fa-solid fa-link"></i>'; }, 1800); } catch (e) {}
  }));
})();
