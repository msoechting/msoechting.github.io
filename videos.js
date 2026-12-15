// Project videos: a play button next to a project title. Hovering it (or tapping/focusing
// it) plays the project's video muted across the whole window, with only that project's
// box left in front of it, recoloured for the dark background; the button's triangle
// turns into a line that snakes along and draws a cube.
(() => {
  const works = document.querySelectorAll(".work[data-video]");
  if (!works.length) return;
  const base = new URL("video/", new URL(".", document.currentScript.src));

  const video = document.createElement("video");
  video.className = "bg-video";
  // muted/playsinline also as attributes: some autoplay policies only look at those
  video.muted = true; video.defaultMuted = true; video.loop = true; video.playsInline = true;
  video.preload = "none";
  for (const a of ["muted", "playsinline", "aria-hidden"]) video.setAttribute(a, a === "aria-hidden" ? "true" : "");
  document.body.append(video);

  // Play button (viewBox 24 x 24). On hover the triangle turns into a snake that draws a
  // cube: the triangle is a band along a route (its back edge at x 8.6, its tip at x 18.4)
  // whose width shrinks to zero at the tip. The triangle's axis runs through the centre of
  // the cube, and the cube's first edge leaves the centre up and to the right, close to the
  // triangle's direction: so while the back gets squeezed into a line, the front half
  // simply tilts onto that edge, and the head goes on to draw all of the cube's edges in
  // one go. The tail follows only up to the centre, so what is left is the cube. Leaving
  // just fades back to the play button.
  const STEP = 0.25, BACK = 8.6, TIPX = 18.4, HALF = 5.6;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));   // sine in-out
  // like CSS cubic-bezier(.42, 0, .2, 1): eases in, then brakes gently over a long tail
  const glide = (x) => {
    x = clamp(x); let lo = 0, hi = 1, t = x;
    const bz = (t, p1, p2) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3;
    for (let k = 0; k < 24; k++) { t = (lo + hi) / 2; if (bz(t, 0.42, 0.2) < x) lo = t; else hi = t; }
    return bz(t, 0, 1);
  };

  // The cube, seen from above at a corner: a hexagon around the centre plus the three edges
  // of the top face's front corner. The snake draws all nine edges in one stroke from the
  // centre, going over centre -> upper right and centre -> bottom twice (each time in the
  // same direction, so it never doubles back).
  const CR = 8.5, cx = (a) => 12 + CR * Math.cos(a), cy = (a) => 12 + CR * Math.sin(a);
  const V = { T: [12, 12 - CR], UR: [cx(-Math.PI / 6), cy(-Math.PI / 6)], LR: [cx(Math.PI / 6), cy(Math.PI / 6)],
    B: [12, 12 + CR], LL: [cx(5 * Math.PI / 6), cy(5 * Math.PI / 6)], UL: [cx(-5 * Math.PI / 6), cy(-5 * Math.PI / 6)], C: [12, 12] };
  const CUBE = ["C", "UR", "LR", "B", "C", "UR", "T", "UL", "LL", "B", "C", "UL"].map((k) => V[k]);

  // the route as a fine polyline with cumulative lengths: the back half of the triangle's
  // axis up to the centre, then the cube's edges
  const ROUTE = (() => {
    const pts = [];
    const add = (p, q) => {          // straight piece, finely subdivided
      const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / STEP));
      for (let k = 1; k <= n; k++) pts.push([lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n)]);
    };
    pts.push([BACK, 12]); add([BACK, 12], V.C);
    const start = pts.length - 1;
    for (let k = 1; k < CUBE.length; k++) add(CUBE[k - 1], CUBE[k]);
    const len = [0];
    for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    return { pts, len, axis: TIPX - BACK, corner: len[start], total: len[len.length - 1] };
  })();
  function routeAt(u) {        // point and unit normal at length u along the route
    const { pts, len } = ROUTE;
    let lo = 0, hi = len.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= u) lo = m; else hi = m; }
    const f = clamp((u - len[lo]) / (len[hi] - len[lo] || 1));
    const a = pts[lo], b = pts[hi], dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1;
    return [a[0] + dx * f, a[1] + dy * f, -dy / dl, dx / dl];
  }
  const P = (x, y) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  // point and normal at length u, bent from the straight triangle axis (k = 0) onto the
  // route (k = 1)
  function at(u, k) {
    const [x, y, nx, ny] = routeAt(u);
    if (k >= 1) return [x, y, nx, ny];
    const mx = lerp(0, nx, k), my = lerp(1, ny, k), ml = Math.hypot(mx, my) || 1;
    return [lerp(BACK + u, x, k), lerp(12, y, k), mx / ml, my / ml];
  }
  // the route between lengths a and b: as a centre line, and as the outline of a band
  // with half width hw(v), v = 0..1 from a to b
  function line(a, b, k) {
    const { len } = ROUTE, out = [P(...at(a, k))];
    for (let i = 0; i < len.length; i++) if (len[i] > a && len[i] < b) out.push(P(...at(len[i], k)));
    out.push(P(...at(b, k)));
    return "M" + out.join("L");
  }
  function band(a, b, hw, k) {
    const n = Math.max(2, Math.ceil((b - a) / STEP)), L = [], Rt = [];
    for (let i = 0; i <= n; i++) {
      const v = i / n, w = hw(v), [x, y, nx, ny] = at(a + (b - a) * v, k);
      L.push(P(x + nx * w, y + ny * w)); Rt.push(P(x - nx * w, y - ny * w));
    }
    return "M" + L.join("L") + "L" + Rt.reverse().join("L") + "Z";
  }

  function makeButton(work) {
    const name = work.querySelector("h3").textContent.trim();
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "vid-btn";
    btn.setAttribute("aria-label", `Play ${name} video`);
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
      <g class="vb-anim"><path class="vb-line"/><path class="vb-shape"/></g>
      <path class="vb-play" d="M${TIPX} 12 L${BACK} ${12 + HALF} L${BACK} ${12 - HALF} Z"/></svg>`;
    const hint = document.createElement("span");
    hint.className = "vid-hint"; hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Click to play";
    work.querySelector("h3").append(btn, hint);
    const tri = btn.querySelector(".vb-play"), anim = btn.querySelector(".vb-anim"),
      shape = btn.querySelector(".vb-shape"), stroke = btn.querySelector(".vb-line");

    const DUR = 1700;
    let s = 0, t0 = 0, raf = 0, on = false, fadeTimer = 0;
    function draw() {
      const { axis, corner, total } = ROUTE;
      const sq = ease(s / 0.3);                       // squeeze of the triangle's back
      const bend = ease(s / 0.22);                    // front half tilting onto the edge
      // head: from the tip along all the cube's edges; tail: from the back up to the
      // centre, where the cube starts
      const head = lerp(axis, total, glide(s / 0.97));
      const tail = Math.min(corner * ease(s / 0.35), head - 1.6);
      // the line itself, and on top what is left of the triangle around it (full at the
      // back, zero at the tip), squeezed down to nothing
      stroke.setAttribute("d", line(tail, head, bend));
      stroke.style.strokeWidth = lerp(0.6, 1.7, sq);
      shape.setAttribute("d", sq < 1 ? band(tail, head, (v) => HALF * (1 - v) * (1 - sq), bend) : "");
    }
    function step(now) {
      s = clamp((now - t0) / DUR);
      draw();
      raf = s < 1 ? requestAnimationFrame(step) : 0;
    }
    function show(morph) {           // morph in from the play button, or hold the triangle
      clearTimeout(fadeTimer);
      on = true; s = 0; t0 = performance.now();
      cancelAnimationFrame(raf); raf = 0;
      tri.style.transition = anim.style.transition = "none";
      tri.style.opacity = 0; anim.style.opacity = 1;
      draw();
      if (morph) raf = requestAnimationFrame(step);
    }
    const animate = (to) => {
      if (to) return show(true);
      clearTimeout(fadeTimer);       // just fade back to the play button
      on = false;
      cancelAnimationFrame(raf); raf = 0;
      tri.style.transition = anim.style.transition = "opacity .3s ease";
      tri.style.opacity = 1; anim.style.opacity = 0;
      fadeTimer = setTimeout(() => { if (!on) s = 0; }, 320);
    };
    const hold = () => show(false);  // autoplay refused: stay a play triangle
    anim.style.opacity = 0;
    return { btn, animate, hold };
  }

  let active = null;
  function load(it) {
    const src = new URL(it.work.dataset.video + ".mp4", base).href;
    if (video.src !== src) {
      video.preload = "auto";
      video.poster = new URL(it.work.dataset.video + ".webp", base).href;
      video.src = src;
    }
  }
  function open(it) {
    if (active === it) return;
    if (active) close(active, true);
    active = it;
    it.ui.animate(1);
    it.ui.btn.setAttribute("aria-pressed", "true");
    load(it);
    if (video.currentTime > 0.1) video.currentTime = 0;   // no needless seek on a fresh load
    play();
    it.work.classList.add("lit");
    document.body.classList.add("vid-on");
  }
  function close(it, switching) {
    if (active !== it) return;
    active = null;
    it.ui.animate(0);
    it.ui.btn.setAttribute("aria-pressed", "false");
    it.work.classList.remove("lit", "blocked");
    if (!switching) {
      document.body.classList.remove("vid-on");
      setTimeout(() => { if (!active) video.pause(); }, 700);   // after the fade-out
    }
  }

  // Start playback and keep trying while a project is active: a play() call can be refused
  // (autoplay policy) or cut off (load still starting), and then nothing would retry it
  // Browsers that block autoplay until the page was clicked (e.g. Firefox set to "Block
  // audio and video") refuse even muted playback on hover: then the first frame stays up
  // and a hint asks for a click on the button, which counts as user activation

  function play() {
    if (!active || !video.paused) return;
    // once refused, wait for a real click/key press instead of retrying on every mouse move
    const ua = navigator.userActivation;
    if (active.work.classList.contains("blocked") && ua && !ua.hasBeenActive) return;
    const it = active, p = video.play();
    if (p) p.then(() => {
      // played after all: start the morph now that the video really runs
      if (it.work.classList.contains("blocked")) { it.work.classList.remove("blocked"); if (active === it) it.ui.animate(1); }
    }, (e) => {
      if (e.name === "NotAllowedError" && active === it) { it.work.classList.add("blocked"); it.ui.hold(); }
    });
  }
  for (const e of ["loadedmetadata", "loadeddata", "canplay", "canplaythrough"]) video.addEventListener(e, play);
  // a click/key press counts as user activation, which even strict autoplay settings accept
  for (const e of ["pointermove", "pointerdown", "pointerup", "keydown"]) addEventListener(e, play, { passive: true });

  works.forEach((work) => {
    const it = { work };
    it.ui = makeButton(work);
    const b = it.ui.btn;
    // start fetching the video as soon as the pointer is over the project box
    work.addEventListener("pointerenter", () => { if (!active) load(it); });
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") open(it); });
    // stays on until the pointer leaves the whole card, so its links can still be clicked
    work.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") close(it); });
    // touch and keyboard toggle; with a mouse it is already on from the hover, and a click
    // starts playback where autoplay was refused
    b.addEventListener("click", (e) => {
      if (e.pointerType === "mouse") { if (active === it) play(); else open(it); }
      else active === it ? close(it) : open(it);
    });
    // keyboard: stays on while focus moves to the card's links, closes when it leaves the card
    work.addEventListener("focusout", (e) => { if (!work.contains(e.relatedTarget)) close(it); });
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && active) close(active); });
})();
