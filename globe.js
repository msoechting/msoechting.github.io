// Small spinning globe: cartoon-style continents (0.5° land/ice map) with the
// mean seasonal cycle of kNDVI (vegetation greenness, 2000–2023) overlaid as a
// 2.5° grid of rounded pixels. Low greenness is transparent. Orthographic, drawn
// per pixel into one ImageData: no vector paths and no extra canvases per frame.
(() => {
  const canvas = document.getElementById("globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const label = document.getElementById("globe-month");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const D = Math.PI / 180;
  const CORNER = 0.5;   // corner radius of the greenness pixels, as a share of their half-width

  // Base colours (cartoon, contrasting with the greens)
  const OCEAN = [190, 208, 226], LAND = [232, 214, 178], ICE = [248, 250, 252], COAST = [120, 104, 82];
  const GRID = 0.94;    // graticule: darkens the sea by this factor
  // Greenness overlay: colour ramp + opacity (0 = fully transparent)
  const LUT = [];
  const STOPS = [[0, [196, 214, 120]], [0.5, [104, 166, 82]], [1, [30, 98, 60]]];
  for (let i = 0; i < 256; i++) {
    const t = i / 254;
    const k = t > STOPS[1][0] ? 1 : 0;
    const [t0, c0] = STOPS[k], [t1, c1] = STOPS[k + 1];
    const f = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    const alpha = Math.min(1, Math.max(0, (t - 0.12) / 0.45)) ** 0.8 * 0.95;
    LUT[i] = [...c0.map((c, j) => Math.round(c + (c1[j] - c) * f)), alpha];
  }

  let size = 0, R, dpr, img, out, disc, latA, lonA;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    // The layout may not be ready yet (width 0): fall back to the figure or a default size
    const css = canvas.clientWidth || canvas.parentElement.clientWidth || 250;
    const next = Math.max(64, Math.round(css * dpr));
    if (next === size) return;
    size = next;
    canvas.width = canvas.height = size;
    R = size / 2 - 2 * dpr;
    img = ctx.createImageData(size, size);
    out = new Uint32Array(img.data.buffer);           // one write per pixel (little-endian ABGR)
    // Pixels inside the disc with their view-space coordinates
    const idx = [], sx = [], sy = [], sz = [];
    for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
      const x = (px + 0.5 - size / 2) / R, y = (size / 2 - py - 0.5) / R, r2 = x * x + y * y;
      if (r2 < 1) { idx.push(py * size + px); sx.push(x); sy.push(y); sz.push(Math.sqrt(1 - r2)); }
    }
    disc = { idx: Int32Array.from(idx), sx: Float32Array.from(sx), sy: Float32Array.from(sy), sz: Float32Array.from(sz) };
    // Per-pixel lat/lon (NaN outside the disc), to measure each pixel's footprint
    latA = new Float32Array(size * size).fill(NaN);
    lonA = new Float32Array(size * size).fill(NaN);
  }

  // Rotation state: auto spin + drag + gentle mouse nudge
  let dragLon = 0, dragLat = 0, dragging = false, lastX = 0, lastY = 0;
  let mx = 0, my = 0, ox = 0, oy = 0;
  addEventListener("pointermove", (e) => {
    if (dragging) return;
    mx = (e.clientX / innerWidth - 0.5) * 40;
    my = (e.clientY / innerHeight - 0.5) * 20;
  }, { passive: true });
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId); canvas.classList.add("dragging");
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const k = 180 / canvas.clientWidth;               // a full drag across = half a turn
    dragLon -= (e.clientX - lastX) * k;
    dragLat = Math.max(-60, Math.min(60, dragLat + (e.clientY - lastY) * k));
    lastX = e.clientX; lastY = e.clientY;
  });
  const end = () => { dragging = false; canvas.classList.remove("dragging"); };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  // zlib-compressed base64 -> bytes, using the browser's built-in decompressor
  // (no canvas read-back, so canvas fingerprinting protection does not interfere)
  const inflate = (s) => new Response(new Blob([b64(s)]).stream().pipeThrough(new DecompressionStream("deflate")))
    .arrayBuffer().then((b) => new Uint8Array(b));

  // Data comes bundled in globe-data.js (works on file:// too)
  const G = window.GLOBE_DATA;
  if (!G) { console.error("[globe] globe-data.js not loaded"); canvas.style.display = "none"; return; }
  Promise.all([G, inflate(G.land), inflate(G.values)]).then(([d, cls, vals]) => {
    // Land/ice classes (0 ocean, 1 land, 2 ice) at 0.5°, plus coastlines
    const TW = d.landW, TH = d.landH;
    const coast = new Uint8Array(TW * TH);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const i = y * TW + x;
      if (!cls[i]) continue;
      const l = y * TW + (x + TW - 1) % TW, r = y * TW + (x + 1) % TW;
      if (!cls[l] || !cls[r] || (y > 0 && !cls[i - TW]) || (y < TH - 1 && !cls[i + TW])) coast[i] = 1;
    }

    // The base map (graticule every 30° baked in) as a "ripmap": the 0.5° map plus
    // copies averaged over 2, 4, 8, 16 cells in longitude and 2, 4, 8 in latitude.
    // Each screen pixel reads the copy that matches how many cells it covers instead
    // of a single cell; otherwise coastlines and grid lines shimmer while spinning
    // towards the rim and near the poles, where the meridians converge.
    // Channels: r, g, b, dot mask (land inside the coastline).
    const C = 4, LX = 5, LY = 4, GSTEP = 30 * TW / 360;
    const base = new Uint8ClampedArray(TW * TH * C);
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const i = y * TW + x, c = cls[i], col = c === 0 ? OCEAN : coast[i] ? COAST : c === 2 ? ICE : LAND;
      const g = c === 0 && (x % GSTEP === 0 || (y > 0 && y % GSTEP === 0)) ? GRID : 1;
      base.set([col[0] * g, col[1] * g, col[2] * g, c && !coast[i] ? 255 : 0], i * C);
    }
    const halve = (L, inLon) => {
      const w = inLon ? L.w / 2 : L.w, h = inLon ? L.h : L.h / 2, d = new Uint8ClampedArray(w * h * C);
      const s1 = inLon ? C : L.w * C;              // offset of the neighbour that is averaged in
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const o = (y * w + x) * C, s = ((inLon ? y : 2 * y) * L.w + (inLon ? 2 * x : x)) * C;
        for (let k = 0; k < C; k++) d[o + k] = (L.d[s + k] + L.d[s + s1 + k]) / 2;
      }
      return { w, h, d };
    };
    const levels = [{ w: TW, h: TH, d: base }];      // levels[ly * LX + lx]
    for (let lx = 1; lx < LX; lx++) levels.push(halve(levels[lx - 1], true));
    for (let ly = 1; ly < LY; ly++) for (let lx = 0; lx < LX; lx++) levels.push(halve(levels[(ly - 1) * LX + lx], false));

    // kNDVI cells: 2.5° grid, odd rows shifted by half a cell; vals is step-major
    // (S x n), 0..254 greenness, 255 = ice
    const idx = new Uint16Array(b64(d.cells).buffer);
    const n = idx.length, S = d.steps, res = d.res, NLON = d.nlon, NLAT = d.nlat;
    const cellOf = new Int16Array(NLAT * NLON).fill(-1);
    for (let k = 0; k < n; k++) cellOf[idx[k]] = k;
    const half = res / 2 - 0.2 * res;                 // half-width of a dot, in degrees
    const cR = new Float32Array(n), cG = new Float32Array(n), cB = new Float32Array(n), cA = new Float32Array(n);

    resize();
    addEventListener("resize", resize);
    // Re-measure once the real layout width is known (and whenever it changes)
    if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(canvas);
    let visible = true;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(canvas);

    // Light from the upper left, in view space (right, up, towards viewer)
    const Lx = -0.45, Ly = 0.55, Lz = 0.70;
    const start = performance.now();

    // The globe spins about its own axis, so everything about a pixel except its
    // longitude depends only on the tilt: latitude, footprint, ripmap level and row,
    // lighting, and its row and vertical position in the greenness grid. All of it is
    // computed here, and again only when the tilt changes (drag, mouse nudge).
    let tilt = NaN, prepSize = 0, P;
    function prepare(lat0) {
      const cp = Math.cos(lat0), sp = Math.sin(lat0), { idx: di, sx, sy, sz } = disc, m = di.length;
      for (let p = 0; p < m; p++) {                     // lat/lon of every pixel at spin 0...
        const yr = sx[p], up = sy[p], dep = sz[p], g = di[p];
        latA[g] = Math.asin(dep * sp + up * cp) / D; lonA[g] = Math.atan2(yr, dep * cp - up * sp) / D;
      }
      if (prepSize !== size) {
        P = { lon: new Float32Array(m), lvl: new Uint8Array(m), row0: new Int32Array(m), row1: new Int32Array(m),
          fv: new Float32Array(m), sh: new Float32Array(m), shDot: new Float32Array(m), cRow: new Int32Array(m),
          cShift: new Float32Array(m), invF: new Float32Array(m), dy: new Float32Array(m), hx: new Float32Array(m),
          hy: new Float32Array(m), rad: new Float32Array(m) };
        prepSize = size;
      }
      for (let p = 0; p < m; p++) {                     // ...then how many degrees each pixel spans
        const g = di[p], lat = latA[g], lon = lonA[g];
        const gx = latA[g + 1] === latA[g + 1] ? g + 1 : g - 1;   // right neighbour, or left at the rim
        const gy = latA[g + size] === latA[g + size] ? g + size : g - size;
        let ax = Math.abs(lonA[gx] - lon), ay = Math.abs(lonA[gy] - lon);
        if (ax > 180) ax = 360 - ax; if (ay > 180) ay = 360 - ay;
        const fLon = Math.max(ax, ay) || 0.01, fLat = Math.max(Math.abs(latA[gx] - lat), Math.abs(latA[gy] - lat)) || 0.01;
        // ripmap level (cells are 0.5°) and the two texel rows this pixel reads
        const lx = Math.min(LX - 1, Math.max(0, Math.round(Math.log2(fLon * TW / 360))));
        const ly = Math.min(LY - 1, Math.max(0, Math.round(Math.log2(fLat * TH / 180))));
        const L = levels[ly * LX + lx], v = (90 - lat) / 180 * L.h - 0.5, y0 = Math.floor(v);
        P.lvl[p] = ly * LX + lx; P.fv[p] = v - y0;
        P.row0[p] = Math.max(0, y0) * L.w * C; P.row1[p] = Math.min(L.h - 1, y0 + 1) * L.w * C;
        P.lon[p] = lon;
        const dep = sz[p];
        P.sh[p] = 0.78 + 0.3 * Math.max(0, sx[p] * Lx + sy[p] * Ly + dep * Lz);
        P.shDot[p] = 0.8 + 0.2 * Math.min(1, dep / 0.7);
        // greenness grid: row, its shift, and the vertical distance to the dot centre, in pixels
        const i = Math.min(NLAT - 1, Math.floor((90 - lat) / res));
        P.cRow[p] = i * NLON; P.cShift[p] = d.stagger && i % 2 ? res / 2 : 0;
        P.invF[p] = 1 / fLon;
        P.dy[p] = Math.abs(90 - lat - (i + 0.5) * res) / fLat;
        P.hx[p] = half / fLon; P.hy[p] = half / fLat;
        P.rad[p] = CORNER * Math.min(P.hx[p], P.hy[p]);
      }
    }

    let shown = -1, drawn = -1e9;
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) return;
      // The spin moves less than half a pixel per frame at 30 fps, so drawing more
      // often (60 or 120 Hz screens) only costs battery; full rate while dragging
      if (!dragging && now - drawn < 30) return;
      drawn = now;
      const t = Math.max(0, now - start) / 1000;    // rAF time can be slightly before start (Firefox)
      ox += (mx - ox) * 0.05; oy += (my - oy) * 0.05;
      const spin = (reduceMotion ? 0 : t * 6) + dragLon + ox - 20;
      const lat0 = (18 + dragLat + oy) * D;
      // tilt changes below 0.01° are invisible: keep the prepared one
      if (prepSize !== size || Math.abs(lat0 - tilt) > 2e-4) { tilt = lat0; prepare(lat0); }

      // Greenness per cell, interpolated smoothly between 8-day steps
      const phase = reduceMotion ? 0 : (((t / (14 / 1.5) * S) % S) + S) % S;
      const s0 = Math.floor(phase), s1 = (s0 + 1) % S;
      let f = phase - s0; f = f * f * (3 - 2 * f);
      const month = Math.floor(((phase * 8) / 365.25) * 12) % 12;
      if (label && month !== shown) { label.textContent = MONTHS[month]; shown = month; }
      for (let k = 0; k < n; k++) {
        const a = vals[s0 * n + k], b = vals[s1 * n + k];
        if (a === 255) { cA[k] = 0; continue; }         // ice: shown by the base map
        const c = LUT[Math.round(a * (1 - f) + b * f)];
        cR[k] = c[0]; cG[k] = c[1]; cB[k] = c[2]; cA[k] = c[3] < 0.03 ? 0 : c[3] / 255;
      }

      const di = disc.idx, m = di.length;
      const { lon: pLon, lvl: pLvl, row0: pR0, row1: pR1, fv: pFv, sh: pSh, shDot: pShD, cRow: pCRow,
        cShift: pCS, invF: pInvF, dy: pDy, hx: pHx, hy: pHy, rad: pRad } = P;
      for (let p = 0; p < m; p++) {
        let lon = pLon[p] + spin;
        lon -= Math.floor((lon + 180) / 360) * 360;     // wrap to -180..180
        // 1) base map: bilinear lookup in this pixel's ripmap level
        const L = levels[pLvl[p]], w = L.w, dd = L.d;
        const u = (lon + 180) / 360 * w - 0.5;
        let x0 = Math.floor(u), x1 = x0 + 1;
        const fu = u - x0, fv = pFv[p];
        if (x0 < 0) x0 += w; if (x1 >= w) x1 -= w;
        const a = pR0[p] + x0 * C, b = pR0[p] + x1 * C, c = pR1[p] + x0 * C, e = pR1[p] + x1 * C;
        const wa = (1 - fu) * (1 - fv), wb = fu * (1 - fv), wc = (1 - fu) * fv, we = fu * fv;
        const sh = pSh[p];
        let r = (dd[a] * wa + dd[b] * wb + dd[c] * wc + dd[e] * we) * sh;
        let g = (dd[a + 1] * wa + dd[b + 1] * wb + dd[c + 1] * wc + dd[e + 1] * we) * sh;
        let bl = (dd[a + 2] * wa + dd[b + 2] * wb + dd[c + 2] * wc + dd[e + 2] * we) * sh;
        const land = dd[a + 3] * wa + dd[b + 3] * wb + dd[c + 3] * wc + dd[e + 3] * we;
        // 2) greenness dot on land: a rounded square, antialiased by its distance in pixels
        if (land > 0) {
          const jf = (lon + 180 - pCS[p]) / res;
          let j = Math.floor(jf);
          const k = cellOf[pCRow[p] + (j < 0 ? j + NLON : j >= NLON ? j - NLON : j)];
          if (k >= 0 && cA[k] > 0) {
            const rad = pRad[p];
            const qx = Math.abs(jf - j - 0.5) * res * pInvF[p] - pHx[p] + rad, qy = pDy[p] - pHy[p] + rad;
            const ex = qx > 0 ? qx : 0, ey = qy > 0 ? qy : 0;
            const sdf = Math.sqrt(ex * ex + ey * ey) + Math.min(Math.max(qx, qy), 0) - rad;
            const cov = sdf < -0.5 ? 1 : sdf > 0.5 ? 0 : 0.5 - sdf;
            if (cov > 0) {
              const al = cA[k] * cov * land, s = pShD[p] * al;
              r += cR[k] * s - r * al; g += cG[k] * s - g * al; bl += cB[k] * s - bl * al;
            }
          }
        }
        out[di[p]] = 0xff000000 | (bl > 255 ? 255 : bl) << 16 | (g > 255 ? 255 : g) << 8 | (r > 255 ? 255 : r);
      }
      ctx.putImageData(img, 0, 0);

      // 3) Ink outline
      ctx.beginPath(); ctx.arc(size / 2, size / 2, R, 0, Math.PI * 2);
      ctx.strokeStyle = "#161616"; ctx.lineWidth = 1.6 * dpr; ctx.stroke();
    }
    requestAnimationFrame(frame);
  }).catch((e) => { console.error("[globe]", e); canvas.style.display = "none"; });
})();
