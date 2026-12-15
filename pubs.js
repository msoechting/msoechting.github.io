// Publication previews: abstract + figure collage for each publication.
// Wide screens with a mouse: shown in a sticky panel next to the list on hover/focus.
// Narrow or touch screens: a toggle under each publication opens it inline.
(() => {
  const DATA = window.PUBS_DATA, list = document.querySelector(".pubs"), panel = document.querySelector(".pub-preview");
  if (!DATA || !list) return;
  const T = { abs: "Abstract", more: "Abstract & figures", less: "Close", fig: "Figure" };
  const base = new URL("img/pubs/", new URL(".", document.currentScript.src));
  const wide = matchMedia("(min-width: 1280px) and (hover: hover)");

  // Abstract and figures of one publication as a document fragment
  function content(d, title) {
    const frag = document.createDocumentFragment();
    const h = document.createElement("p"); h.className = "pp-h"; h.textContent = T.abs;
    const p = document.createElement("p"); p.className = "pp-abs"; p.textContent = d.abstract;
    frag.append(h, p);
    if (d.figs.length) {
      const figs = document.createElement("div"); figs.className = "pp-figs";
      // figures in the given order; [file, w, h, full]: full = 1 spans both columns
      d.figs.forEach(([src, w, h, full], i) => {
        const img = new Image(w, h);
        if (full) img.className = "wide";
        img.src = new URL(src, base).href; img.decoding = "async";
        img.alt = `${T.fig} ${i + 1}: ${title}`;
        figs.append(img);
      });
      frag.append(figs);
    }
    return frag;
  }

  const items = [...list.querySelectorAll("li")].map((li) => {
    const a = li.querySelector(".t"), d = a && DATA[a.getAttribute("href")];
    if (!d) return null;
    // inline toggle (hidden by CSS when the side panel is used)
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "pp-toggle"; btn.textContent = T.more; btn.setAttribute("aria-expanded", "false");
    const more = document.createElement("div"); more.className = "pp-inline"; more.hidden = true;
    btn.addEventListener("click", () => {
      const open = more.hidden;
      if (open && !more.firstChild) more.append(content(d, a.textContent));
      more.hidden = !open; btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? T.less : T.more;
    });
    li.querySelector("div").append(btn, more);
    return { li, d, title: a.textContent };
  }).filter(Boolean);

  if (!panel) return;
  let current = null;
  function clear() {
    current?.li.classList.remove("active");
    current = null; panel.replaceChildren();
  }
  function show(it) {
    if (!wide.matches || it === current) return;
    current?.li.classList.remove("active");
    current = it; it.li.classList.add("active");
    panel.replaceChildren(content(it.d, it.title));
    panel.classList.remove("in"); void panel.offsetWidth; panel.classList.add("in");   // restart the fade
  }
  items.forEach((it) => {
    it.li.addEventListener("mouseenter", () => show(it));
    it.li.addEventListener("focusin", () => show(it));
  });
  // leaving the section empties the panel again
  list.closest("section").addEventListener("mouseleave", clear);

  // Keep the panel vertically centred in the window while it sticks (CSS reads --pp-h)
  // and fade out its bottom edge when it is cut off by the window height
  const measure = () => {
    panel.style.setProperty("--pp-h", panel.offsetHeight + "px");
    panel.classList.toggle("clip", panel.scrollHeight > panel.clientHeight + 1);
  };
  new ResizeObserver(measure).observe(panel);
  // Cap the panel to the part of its track (the section) that is in the window, with a
  // margin, so its top (the abstract) never scrolls out of view at the section's end
  const track = panel.parentElement;
  let queued = false;
  const fit = () => {
    queued = false;
    const r = track.getBoundingClientRect();
    const avail = Math.min(innerHeight - 24, r.bottom) - Math.max(24, r.top);
    panel.style.setProperty("--pp-max", Math.max(80, Math.round(avail)) + "px");
    measure();
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(fit); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  fit();
  panel.addEventListener("load", measure, true);   // images finishing loading change the height
  wide.addEventListener("change", () => { if (!wide.matches) clear(); });
})();
