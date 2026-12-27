/* หิมะหน้าร้าน (บังสั่ง 24 ธ.ค. 2026): เกล็ดโรยลงมา → กองบนขอบกล่อง/กรอบ/ปุ่มจริงๆ → ใช้นิ้วปัดออกได้ แล้วค่อยๆ กองใหม่
   SNOW.start() เริ่ม · SNOW.scan() หาของใหม่บนหน้า · SNOW.shake(el) สะบัดหิมะออกจากกล่อง · SNOW.onbrush = (แรง) => เสียง */
(() => {
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, DPR = Math.min(2, devicePixelRatio || 1), ST = 2, M = 10;
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v) };
  const nz = (x, s) => { const f = i => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v) }, i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t); return f(i) * (1 - u) + f(i + 1) * u };
  /* ของที่หิมะเกาะได้: [ตัวเลือก, หนาสุด(px), โอกาสติด] */
  const CFG = window.SNOWCFG || {}; /* ฟอร์มตั้งเองได้: T ของที่หิมะเกาะ · n จำนวนเกล็ด */
  const T = CFG.T || [['.cat', 17, .75], ['.gp .ph', 17, 1], ['#phone', 24, 1], ['.track', 7, .7], ['.back', 8, .7], ['.buy', 9, .7], ['.pkg>div', 9, .6], ['.snd', 9, .8], ['.device-toggle', 9, .8]];
  const heaps = []; let on = false, W = 0, H = 0, cv, c, bv, bc, fl = [], bits = [], last = 0, tick = 0, acc = 0;

  /* ---------- กองหิมะบนขอบของ 1 ชิ้น ---------- */
  function rad(el, w, h) { const v = getComputedStyle(el, el.classList.contains('cat') ? '::before' : null).borderTopLeftRadius.split(' '), f = (s, b) => s.endsWith('%') ? parseFloat(s) / 100 * b : parseFloat(s) || 0; return Math.min(Math.max(f(v[0], w), v[1] ? f(v[1], h) : 0), w / 2, h / 2) }
  class Heap {
    constructor(el, max, p) {
      this.el = el; this.max = max; this.p = p; this.s = Math.random() * 99; this.ov = el.classList.contains('cat') ? 4 : 0; this.a = null; this.id = ++Heap.n;
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const k = this.cv = document.createElement('canvas'); k.className = 'sncap'; k.setAttribute('aria-hidden', 'true'); this.x = k.getContext('2d'); el.appendChild(k); this.size(1);
      if (window.ResizeObserver) { this.ro = new ResizeObserver(() => this.size()); this.ro.observe(el) }
    }
    size(first) {
      const w = this.el.offsetWidth + this.ov * 2, h = this.el.offsetHeight; if (w < 20 || (w === this.w && h === this.h0)) return;
      const old = this.a, n = Math.ceil(w / ST) + 1; this.w = w; this.h0 = h; this.r = rad(this.el, w, h); this.n = n; this.a = new Float32Array(n);
      for (let i = 0; i < n; i++) this.a[i] = old ? old[Math.min(old.length - 1, Math.round(i / (n - 1) * (old.length - 1)))] : this.max * (.2 + .3 * nz(i * ST / 26, this.s) + .1 * nz(i * ST / 9, this.s + 5));
      this.ys = new Float32Array(n); this.nf = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = Math.min(i * ST, w), r = this.r, d = x < r ? r - x : x > w - r ? x - (w - r) : 0, q = r ? clamp(d / r, 0, 1) : 0; this.ys[i] = r - r * Math.sqrt(1 - q * q); this.nf[i] = sm(.16, .86, Math.sqrt(1 - q * q)) }
      const k = this.cv, cw = w + M * 2, ch = this.max + 8 + Math.min(this.r, 60) + 12; k.style.cssText = `left:${-(this.ov + M)}px;top:${-(this.max + 8)}px;width:${cw}px;height:${ch}px`; k.width = cw * DPR; k.height = ch * DPR; this.cw = cw; this.ch = ch; this.dirty = 1; this.draw();
    }
    top(lx) { const i = clamp(Math.round(lx / ST), 0, this.n - 1); return this.ys[i] - this.a[i] * this.nf[i] }
    add(lx, m) { const c0 = lx / ST, R = 7; for (let i = Math.max(0, Math.floor(c0 - R)); i <= Math.min(this.n - 1, c0 + R); i++) { const d = (i - c0) / 2.9; this.a[i] += m * Math.exp(-d * d) * Math.max(0, 1 - this.a[i] / this.max) } this.dirty = 1 }
    /* ไหลลงข้างๆ เมื่อชันเกิน */
    settle() { const a = this.a, L = 1.25; for (let i = 1; i < this.n; i++) { const d = a[i] - a[i - 1]; if (d > L) { const q = (d - L) * .3; a[i] -= q; a[i - 1] += q } else if (d < -L) { const q = (-d - L) * .3; a[i] += q; a[i - 1] -= q } } for (let i = 1; i < this.n - 1; i++) a[i] += (a[i - 1] + a[i + 1] - 2 * a[i]) * .035 }
    /* นิ้วปัดที่ตำแหน่ง lx: คืนปริมาณที่หลุด · บางส่วนดันไปกองข้างหน้า */
    wipe(lx, R, pw, dir) { let q = 0; const i0 = Math.max(0, Math.floor((lx - R) / ST)), i1 = Math.min(this.n - 1, Math.ceil((lx + R) / ST)); for (let i = i0; i <= i1; i++) { const d = (i * ST - lx) / R, k = Math.max(0, 1 - d * d); const m = this.a[i] * Math.min(1, k * pw); this.a[i] -= m; q += m * this.nf[i] } if (q > .5) { this.dirty = 1; if (dir) this.add(lx + dir * (R + 3), Math.min(3, q * .05)) } return q * ST }
    draw() {
      if (!this.dirty || !this.a) return; this.dirty = 0; const x = this.x, n = this.n, a = this.a, ys = this.ys, nf = this.nf, s = this.s; x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, this.cw, this.ch); x.translate(M, this.max + 8);
      const tp = [], bt = []; let any = 0; for (let i = 0; i < n; i++) { const X = Math.min(i * ST, this.w), t = a[i] * nf[i]; if (t > .6) any = 1; const e = sm(.3, 2.2, t); tp.push([X, ys[i] - t]); const drip = Math.pow(nz(X / 13, s + 3), 3) * clamp(t - 4, 0, 9) * .75; bt.push([X, ys[i] + e * (1.1 + clamp(t, 0, 9) * .26 * (.5 + nz(X / 8, s)) + drip)]) }
      if (!any) return;
      const seg = (P, rev) => { const Q = rev ? P.slice().reverse() : P; for (let i = 0; i < Q.length - 1; i++) x.quadraticCurveTo(Q[i][0], Q[i][1], (Q[i][0] + Q[i + 1][0]) / 2, (Q[i][1] + Q[i + 1][1]) / 2); x.lineTo(Q[Q.length - 1][0], Q[Q.length - 1][1]) };
      const path = () => { x.beginPath(); x.moveTo(tp[0][0], tp[0][1]); seg(tp); x.lineTo(bt[n - 1][0], bt[n - 1][1]); seg(bt, 1); x.closePath() };
      x.save(); x.shadowColor = 'rgba(38,50,76,.42)'; x.shadowBlur = 4 * DPR; x.shadowOffsetY = 1.6 * DPR; path(); const g = x.createLinearGradient(0, -this.max, 0, 7); g.addColorStop(0, '#ffffff'); g.addColorStop(.62, '#fbfdff'); g.addColorStop(1, '#d9e5f2'); x.fillStyle = g; x.fill(); x.restore();
      x.save(); path(); x.clip(); x.lineJoin = 'round';
      x.beginPath(); x.moveTo(bt[0][0], bt[0][1]); seg(bt); x.strokeStyle = 'rgba(132,160,196,.30)'; x.lineWidth = 6; x.stroke(); x.strokeStyle = 'rgba(112,142,184,.34)'; x.lineWidth = 2.6; x.stroke();
      x.beginPath(); x.moveTo(tp[0][0], tp[0][1] + 4.4); seg(tp.map(p => [p[0], p[1] + 4.4])); x.strokeStyle = 'rgba(178,199,224,.26)'; x.lineWidth = 2.4; x.stroke();
      for (let i = 2; i < n; i += 3) { const t = a[i] * nf[i]; if (t < 3) continue; const u = nz(i * 7.3, s + 9), v = nz(i * 3.1, s + 17); x.fillStyle = u > .6 ? 'rgba(255,255,255,.95)' : 'rgba(140,168,206,.34)'; x.beginPath(); x.arc(i * ST + u * 3, ys[i] - t * (.1 + v * .8), .5 + u * .5, 0, 7); x.fill() }
      x.restore();
    }
    rect() { const r = this.el.getBoundingClientRect(); this.k = r.width / (this.w - this.ov * 2) || 1; this.L = r.left - this.ov * this.k; this.Y = r.top; this.R = r.right + this.ov * this.k; this.B = r.bottom; this.vis = r.width > 0 && r.bottom > -30 && r.top < H + 30 }
  }
  Heap.n = 0;

  function scan() {
    for (let i = heaps.length - 1; i >= 0; i--) if (!heaps[i].el.isConnected) { heaps[i].ro && heaps[i].ro.disconnect(); heaps.splice(i, 1) }
    T.forEach(([s, m, p]) => document.querySelectorAll(s).forEach(el => { if (el.offsetWidth > 20 && !heaps.some(h => h.el === el)) heaps.push(new Heap(el, m, p)) })); heaps.forEach(h => h.rect())
  }

  /* ---------- เกล็ดหิมะที่ตกด้านหน้า ---------- */
  const spr = []; function sprites() {
    const mk = (R, f) => { const k = document.createElement('canvas'); k.width = k.height = R * 2 * DPR; const x = k.getContext('2d'); x.scale(DPR, DPR); x.translate(R, R); f(x, R); spr.push([k, R]) };
    mk(6, x => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 5.4); g.addColorStop(0, '#fff'); g.addColorStop(.48, '#fff'); g.addColorStop(.62, 'rgba(208,221,238,.8)'); g.addColorStop(1, 'rgba(150,172,204,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 5.4, 0, 7); x.fill() });
    [[.36, .62, .2], [.3, .55, .26], [.45, .72, .16]].forEach(([b1, b2, bl]) => mk(16, (x, R) => { const r = R - 3; x.lineCap = 'round'; const go = (st, lw) => { x.strokeStyle = st; x.lineWidth = lw; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); [[b1, bl * 1.3], [b2, bl]].forEach(([p, l]) => { x.moveTo(0, -r * p); x.lineTo(-r * l, -r * (p + l * .95)); x.moveTo(0, -r * p); x.lineTo(r * l, -r * (p + l * .95)) }); x.stroke(); x.restore() } }; go('rgba(120,146,186,.55)', 3); go('#fff', 1.7) }));
  }
  const mk = any => { const big = Math.random() < .3; return { x: rnd(-20, W + 20), y: any ? rnd(-H * .3, H) : rnd(-40, -10), v: big ? rnd(.75, 1.25) : rnd(.9, 1.9), w: rnd(0, 6.3), ws: rnd(.01, .028), am: rnd(.25, .8), q: big ? 1 + (Math.random() * 3 | 0) : 0, s: big ? rnd(.34, .62) : rnd(.34, .72), r: rnd(0, 6), rs: rnd(-.02, .02), o: rnd(.75, 1), vx: 0, no: 0 } };
  function size() { W = innerWidth; H = innerHeight; cv.width = bv.width = W * DPR; cv.height = bv.height = H * DPR; const n = CFG.n ? CFG.n() : Math.round(clamp(W * H / 6800, 34, 120)); while (fl.length < n) fl.push(mk(1)); fl.length = n }
  function chunk(x, y, vx, vy, r) { if (bits.length < 260) bits.push({ x, y, vx, vy, r, l: 1, no: 0 }) }
  /* ตกโดนขอบของชิ้นไหน */
  function land(f, py, m, all) { for (const h of heaps) { if (!h.vis || f.no === h.id || f.x < h.L || f.x > h.R) continue; const lx = (f.x - h.L) / h.k, ty = h.Y + h.top(lx) * h.k; if (py <= ty + 1 && f.y >= ty) { const e = h.nf[clamp(Math.round(lx / ST), 0, h.n - 1)]; if (e > .2 && (all || Math.random() < h.p)) { h.add(lx, m); return 1 } f.no = h.id } } return 0 }

  function loop(t) {
    requestAnimationFrame(loop); if (document.hidden || SNOW.off) { last = t; return } const dt = clamp((t - last) / 16.7, .3, 3); last = t; tick++;
    heaps.forEach(h => { if (h.vis || tick % 12 === h.id % 12) h.rect() });
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, W, H); bc.setTransform(DPR, 0, 0, DPR, 0, 0); bc.clearRect(0, 0, W, H);
    if (!RM) for (let i = 0; i < fl.length; i++) {
      const f = fl[i], py = f.y; f.w += f.ws * dt; f.vx *= Math.pow(.95, dt); f.y += (f.v + Math.abs(f.vx) * .05) * dt; f.x += (Math.sin(f.w) * f.am + f.vx) * dt; f.r += f.rs * dt;
      if (f.y > H + 14 || f.x < -60 || f.x > W + 60 || land(f, py, f.q ? 4.6 : 3)) { fl[i] = mk(); continue }
      /* เกล็ดอยู่หลังตัวหนังสือเสมอ · ผ่านหน้ากล่องได้เฉพาะครึ่งบน แล้วจางก่อนถึงชื่อหมวด */
      let x = bc, o = f.o; for (const h of heaps) if (h.vis && h.ov && f.x > h.L && f.x < h.R && f.y > h.Y && f.y < h.B) { x = c; o *= 1 - sm(.26, .44, (f.y - h.Y) / (h.B - h.Y)); break } if (o < .02) continue;
      const [k, R] = spr[f.q], s = f.s; x.globalAlpha = o; const cs = Math.cos(f.r) * s * DPR, sn = Math.sin(f.r) * s * DPR; x.setTransform(cs, sn, -sn, cs, f.x * DPR, f.y * DPR); x.drawImage(k, -R, -R, R * 2, R * 2);
    }
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i], py = b.y; b.vy += .2 * dt; b.vx *= Math.pow(.985, dt); b.x += b.vx * dt; b.y += b.vy * dt; b.l -= .011 * dt; if (b.l <= 0 || b.y > H + 10 || (b.vy > 0 && b.l < .9 && land(b, py, b.r * .5, 0))) { bits.splice(i, 1); continue } c.globalAlpha = Math.min(1, b.l * 2.4); c.fillStyle = 'rgba(140,164,200,.75)'; c.beginPath(); c.arc(b.x + .5, b.y + .9, b.r, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(b.x, b.y, b.r * .92, 0, 7); c.fill() }
    c.globalAlpha = 1;
    /* ของที่อยู่นอกจอ หิมะก็กองไปเรื่อยๆ */
    if (!RM && tick % 14 === 0) heaps.forEach(h => { if (!h.vis && h.el.offsetWidth) h.add(Math.random() * h.w, 2.4) });
    for (const h of heaps) if (h.dirty && h.vis && (tick + h.id) % 3 === 0) { h.settle(); h.draw() }
  }

  /* ---------- นิ้วปัด ---------- */
  let P = null, sAt = 0; const say = q => { const n = performance.now(); if (q > 14 && n - sAt > 75) { sAt = n; SNOW.onbrush && SNOW.onbrush(clamp(q / 130, .15, 1)) } };
  function brush(x, y, x0, y0, touch) {
    const dx = x - x0, dy = y - y0, L = Math.hypot(dx, dy), n = Math.max(1, Math.ceil(L / 7)), R = touch ? 19 : 15; let sum = 0;
    for (let s = 1; s <= n; s++) { const X = x0 + dx * s / n, Y = y0 + dy * s / n; for (const h of heaps) { if (!h.vis || X < h.L - R || X > h.R + R) continue; const lx = (X - h.L) / h.k, ly = (Y - h.Y) / h.k, tp = h.top(clamp(lx, 0, h.w)); if (ly < tp - 16 || ly > h.ys[clamp(Math.round(lx / ST), 0, h.n - 1)] + 15) continue; const q = h.wipe(lx, R / h.k, L < 2 ? .5 : .85, Math.abs(dx) > 1 ? Math.sign(dx) : 0); sum += q; for (let i = 0, m = Math.min(9, q / 9); i < m; i++) chunk(X + rnd(-R, R) * .8, h.Y + tp * h.k + rnd(-3, 5), clamp(dx * .16, -5, 5) + rnd(-1.1, 1.1), clamp(dy * .1, -3, 2) - rnd(.5, 2.6), rnd(.8, 3)) } }
    for (const f of fl) { const d = Math.hypot(f.x - x, f.y - y); if (d < 70) f.vx += dx * .05 * (1 - d / 70) } /* ลมจากนิ้ว */
    const g = document.getElementById('garland'); if (g && L > 3) { const r = g.getBoundingClientRect(); if (y < r.top + 34 && r.bottom > 0) { for (let i = 0; i < 3; i++) chunk(x + rnd(-14, 14), r.top + rnd(16, 26), dx * .08 + rnd(-.8, .8), rnd(-.4, 1), rnd(.8, 2.4)); sum += 20 } }
    say(sum);
  }
  function input() {
    const o = { passive: true, capture: true }, tp = e => { const q = e.touches[0]; return q && [q.clientX, q.clientY] };
    addEventListener('touchstart', e => { P = tp(e); P && brush(...P, ...P, 1) }, o); addEventListener('touchmove', e => { const q = tp(e); if (q && P) { brush(...q, ...P, 1); P = q } }, o); ['touchend', 'touchcancel'].forEach(t => addEventListener(t, () => P = null, o));
    let m = null; addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const q = [e.clientX, e.clientY]; if (m) brush(...q, ...m, 0); m = q }, o);
  }
  /* สะบัดหิมะออกทั้งกล่อง (ตอนเปิดกล่อง) */
  function shake(el, p = 1) { const h = heaps.find(h => h.el === el); if (!h || !h.a) return; h.rect(); for (let x = 6; x < h.w; x += 7) { const q = h.wipe(x, 9, .9 * p, 0); if (q > 3) for (let i = 0; i < 2; i++) chunk(h.L + x * h.k, h.Y - rnd(0, 8), rnd(-2.2, 2.2), -rnd(1, 4.4), rnd(1, 3.2)) } h.dirty = 1; h.draw() }

  /* ---------- ฉากหลัง: ป่าสนในหมอกหิมะ (วาดครั้งเดียว) ---------- */
  function back() {
    const k = document.getElementById('xbg'); if (!k) return; const w = innerWidth, h = Math.max(innerHeight, screen.height && innerWidth < 900 ? Math.min(screen.height, innerHeight * 1.2) : 0); if (k._w === w) return; k._w = w; const D = Math.min(DPR, 1.5); k.width = w * D; k.height = h * D; k.style.height = h + 'px'; const x = k.getContext('2d'); x.scale(D, D);
    let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f3f4f5'); g.addColorStop(.45, '#e4e8ec'); g.addColorStop(1, '#d2dae3'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    g = x.createRadialGradient(w * .5, h * .72, 0, w * .5, h * .72, Math.max(w, h) * .5); g.addColorStop(0, 'rgba(255,222,170,.5)'); g.addColorStop(1, 'rgba(255,222,170,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    let sd = 11; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647, U = clamp(w / 390, 1, 1.9);
    const pine = (X, Y, S, col, cap) => { const n = 6; for (let i = 0; i < n; i++) { const t = i / n, yy = Y - S * (1 - t * .86), hw = S * (.07 + t * .19), hh = S * .25; x.fillStyle = col; x.beginPath(); x.moveTo(X, yy - hh * .55); x.quadraticCurveTo(X + hw * .35, yy + hh * .2, X + hw, yy + hh * .62); x.quadraticCurveTo(X + hw * .5, yy + hh * .5, X + hw * .3, yy + hh * .7); x.quadraticCurveTo(X, yy + hh * .55, X - hw * .3, yy + hh * .7); x.quadraticCurveTo(X - hw * .5, yy + hh * .5, X - hw, yy + hh * .62); x.quadraticCurveTo(X - hw * .35, yy + hh * .2, X, yy - hh * .55); x.fill(); x.fillStyle = cap; x.beginPath(); x.moveTo(X, yy - hh * .55); x.quadraticCurveTo(X + hw * .33, yy + hh * .18, X + hw * .96, yy + hh * .58); x.quadraticCurveTo(X + hw * .3, yy + hh * .3, X, yy + hh * .16); x.quadraticCurveTo(X - hw * .4, yy + hh * .26, X - hw * .96, yy + hh * .58); x.quadraticCurveTo(X - hw * .33, yy + hh * .18, X, yy - hh * .55); x.fill() } };
    const hill = (y, a, col, s) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w + 10; X += 10) x.lineTo(X, y + Math.sin(X / (150 * U) + s) * a + Math.sin(X / (61 * U) + s * 2) * a * .35); x.lineTo(w, h); x.fill() };
    const row = (y, S, n, col, cap) => { for (let i = 0; i < n; i++) pine((i + .2 + R() * .6) * w / n, y + R() * 14, S * (.7 + R() * .6), col, cap) };
    const N = Math.max(1, w / 390); row(h * .75, 96 * U, Math.round(9 * N / U), '#dfe5ea', 'rgba(255,255,255,.35)'); hill(h * .75, 9, '#e3e8ed', 1); row(h * .84, 140 * U, Math.round(7 * N / U), '#d8e0e7', 'rgba(255,255,255,.45)'); hill(h * .845, 11, '#e8edf2', 3);
    for (let i = 0; i < 26 * N; i++) { const X = R() * w, Y = h * (.66 + R() * .24), r = 1.2 + R() * 2, gg = x.createRadialGradient(X, Y, 0, X, Y, r * 6); gg.addColorStop(0, 'rgba(255,214,140,.7)'); gg.addColorStop(.25, 'rgba(255,200,120,.35)'); gg.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = gg; x.fillRect(X - r * 6, Y - r * 6, r * 12, r * 12) }
    row(h * .95, 190 * U, Math.round(4 * N / U) + 1, '#d0dae2', 'rgba(255,255,255,.6)'); hill(h * .94, 12, '#f1f5f8', 5);
  }

  const SNOW = window.SNOW = {
    heaps, scan() { if (on) scan() }, shake, back, onbrush: null, brush,
    start() { if (on) return; on = true; SNOW.on = true; cv = document.getElementById('snowF'); c = cv.getContext('2d'); bv = document.getElementById('snow'); bc = bv.getContext('2d'); sprites(); size(); addEventListener('resize', () => { size(); back(); scan() }); scan(); input(); requestAnimationFrame(t => { last = t; loop(t) }) }
  };
  back();
})();
