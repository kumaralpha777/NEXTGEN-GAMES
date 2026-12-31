// Original 9-scene opening cinematic, drawn procedurally on a 2D canvas.
const SCENES = [
  { dur: 4.2, cap: 'Deep space. A signal without a source. A ship without a choice.' },
  { dur: 4.2, cap: 'The exploration vessel ISV Ariadne leaves the last relay behind.' },
  { dur: 4.4, cap: 'The signal leads to an unnamed world at the edge of the chart.' },
  { dur: 4.4, cap: 'Atmospheric entry. The hull begins to fail.' },
  { dur: 4.4, cap: 'Hull breach. Altitude loss. All hands to the escape pods.' },
  { dur: 4.6, cap: 'Impact. The Ariadne breaks apart across an alien shore.' },
  { dur: 4.6, cap: 'You wake beneath an orange sky. The suit reboots. You are alive.' },
  { dur: 4.4, cap: 'The air is thin. The forest glows. Nothing here is on your charts.' },
  { dur: 5.0, cap: 'Survive. Explore. Build. Find a way to call home.' },
];

function makeStars(n = 180) {
  const arr = []; let s = 918273;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < n; i++) arr.push({ x: rnd() * 1280, y: rnd() * 720, r: 0.5 + rnd() * 1.8, p: rnd() * 6.28, s: 0.5 + rnd() * 2 });
  return arr;
}
const STARS = makeStars();
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (v) => Math.max(0, Math.min(1, v));

export class Cinematic {
  constructor(canvas, { onFinish, audio } = {}) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.onFinish = onFinish; this.audio = audio;
    this.index = 0; this.t = 0; this.active = false; this.last = 0; this.raf = 0; this.finished = false;
    this._loop = this._loop.bind(this);
  }
  start(from = 0) {
    this.active = true; this.finished = false; this.index = from; this.t = 0; this.last = performance.now();
    this.resize();
    cancelAnimationFrame(this.raf); this.raf = requestAnimationFrame(this._loop);
  }
  stop() { this.active = false; cancelAnimationFrame(this.raf); }
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.canvas.width = Math.floor(w * dpr); this.canvas.height = Math.floor(h * dpr);
  }
  next() {
    if (!this.active) return;
    this.index += 1; this.t = 0;
    if (this.index >= SCENES.length) this.finish();
  }
  skip() { if (this.active) this.finish(); }
  finish() {
    if (this.finished) return;
    this.finished = true; this.active = false; cancelAnimationFrame(this.raf);
    this.onFinish && this.onFinish();
  }
  _loop(now) {
    if (!this.active) return;
    const dt = Math.min(0.06, (now - this.last) / 1000); this.last = now; this.t += dt;
    this.draw();
    if (this.t >= SCENES[this.index].dur) { this.next(); if (!this.active) return; }
    this.raf = requestAnimationFrame(this._loop);
  }
  draw() {
    const c = this.ctx, W = 1280, H = 720;
    const sx = this.canvas.width / W, sy = this.canvas.height / H;
    c.setTransform(sx, 0, 0, sy, 0, 0); c.clearRect(0, 0, W, H);
    const sc = SCENES[this.index], k = clamp01(this.t / sc.dur), time = this.t;
    // fade in/out
    c.save();
    this['scene' + this.index](c, time, k);
    c.restore();
    const fade = Math.max(1 - k / 0.045, (k - 0.955) / 0.045, 0);
    if (fade > 0) { c.fillStyle = `rgba(2,4,10,${clamp01(fade)})`; c.fillRect(0, 0, W, H); }
    // film bars
    c.fillStyle = '#02040a'; c.fillRect(0, 0, W, 46); c.fillRect(0, H - 46, W, 46);
    // caption
    const a = clamp01((k - 0.08) / 0.1) * clamp01((1 - k) / 0.08);
    c.globalAlpha = a;
    c.fillStyle = '#eaf6ff'; c.font = '500 24px system-ui, "Segoe UI", Roboto, sans-serif'; c.textAlign = 'center';
    c.fillText(sc.cap, W / 2, H - 74);
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(160,220,255,0.65)'; c.font = '600 15px system-ui, sans-serif'; c.textAlign = 'left';
    c.fillText('ISV ARIADNE // MISSION RECORD', 44, 29);
    c.textAlign = 'right'; c.fillText(`SCENE ${String(this.index + 1).padStart(2, '0')} / 09`, W - 44, 29);
    // progress
    c.fillStyle = 'rgba(120,200,255,0.18)'; c.fillRect(44, 40, W - 88, 3);
    c.fillStyle = '#62e8ff'; c.fillRect(44, 40, (W - 88) * ((this.index + k) / SCENES.length), 3);
  }
  stars(c, t, alpha = 1) {
    c.save();
    for (const s of STARS) { c.globalAlpha = alpha * (0.35 + 0.65 * Math.abs(Math.sin(t * s.s + s.p))); c.fillStyle = '#d8ecff'; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill(); }
    c.restore();
  }
  ship(c, x, y, s, rot = 0, flame = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    // engine flame
    const fl = 55 + flame * 30 * Math.sin(performance.now() * 0.05 + 1);
    const fg = c.createLinearGradient(-150, 0, -150 - fl * 2.2, 0); fg.addColorStop(0, 'rgba(140,235,255,0.95)'); fg.addColorStop(0.45, 'rgba(70,150,255,0.55)'); fg.addColorStop(1, 'rgba(70,100,255,0)');
    c.fillStyle = fg; c.beginPath(); c.moveTo(-145, -12); c.lineTo(-145 - fl * 2.0, 0); c.lineTo(-145, 12); c.closePath(); c.fill();
    // hull
    const g = c.createLinearGradient(0, -45, 0, 45); g.addColorStop(0, '#e8eef5'); g.addColorStop(0.45, '#9aa9bb'); g.addColorStop(1, '#3a4658');
    c.fillStyle = g; c.beginPath(); c.moveTo(170, 0); c.lineTo(110, -22); c.lineTo(15, -32); c.lineTo(-55, -42); c.lineTo(-145, -30); c.lineTo(-125, -9); c.lineTo(-150, 0); c.lineTo(-125, 9); c.lineTo(-145, 30); c.lineTo(-55, 42); c.lineTo(15, 32); c.lineTo(110, 22); c.closePath(); c.fill();
    c.fillStyle = '#26394f'; c.beginPath(); c.moveTo(95, -38); c.lineTo(20, -30); c.lineTo(40, -8); c.lineTo(135, -10); c.closePath(); c.fill();
    c.fillStyle = '#d47a32'; c.beginPath(); c.moveTo(-80, -38); c.lineTo(-30, -40); c.lineTo(-38, -30); c.lineTo(-86, -28); c.closePath(); c.fill();
    c.fillStyle = '#72efff'; rr(c, 65, -6, 30, 8, 3); c.fill(); rr(c, 26, -4, 22, 6, 2); c.fill(); rr(c, -90, -5, 42, 5, 2); c.fill();
    c.fillStyle = '#1b2c42'; rr(c, -145, -16, 18, 32, 5); c.fill(); c.fillStyle = '#7de8ff'; rr(c, -148, -10, 5, 20, 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(112, -21); c.lineTo(-50, -34); c.stroke();
    c.restore();
  }
  scene0(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#02030b'); bg.addColorStop(1, '#071126'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    this.stars(c, t);
    const nx = 870, ny = 300, zoom = 1 + ease(k) * 0.14;
    c.save(); c.translate(nx, ny); c.scale(zoom, zoom);
    let g = c.createRadialGradient(0, 0, 20, 0, 0, 420); g.addColorStop(0, 'rgba(200,90,255,0.42)'); g.addColorStop(0.4, 'rgba(70,60,200,0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(-600, -500, 1200, 1000);
    // distant signal rings
    for (let i = 0; i < 4; i++) { const rr2 = ((t * 55 + i * 70) % 280); c.strokeStyle = `rgba(125,240,255,${0.5 * (1 - rr2 / 280)})`; c.lineWidth = 2; c.beginPath(); c.arc(-160, 40, rr2, 0, 6.283); c.stroke(); }
    c.fillStyle = '#7df9ff'; c.beginPath(); c.arc(-160, 40, 5, 0, 6.283); c.fill();
    c.restore();
    // small planet limb
    g = c.createRadialGradient(1080, 640, 60, 1080, 640, 360); g.addColorStop(0, '#2c5c8f'); g.addColorStop(0.6, '#122648'); g.addColorStop(1, '#050a18');
    c.fillStyle = g; c.beginPath(); c.arc(1080, 640, 330, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(120,220,255,0.35)'; c.lineWidth = 3; c.beginPath(); c.arc(1080, 640, 332, 3.4, 5.9); c.stroke();
  }
  scene1(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#030610'); bg.addColorStop(1, '#0a1830'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    this.stars(c, t);
    // sun off-screen light
    const g = c.createLinearGradient(1280, 0, 760, 300); g.addColorStop(0, 'rgba(255,170,90,0.5)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    // distant relay
    c.save(); c.translate(1030 + (1 - k) * 80, 230 + Math.sin(t * 0.8) * 4); c.strokeStyle = '#9fb6d0'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, 28, 0, 6.283); c.stroke(); c.beginPath(); c.moveTo(-50, -18); c.lineTo(50, -18); c.moveTo(-42, 18); c.lineTo(42, 18); c.stroke();
    c.fillStyle = '#5fe8ff'; c.beginPath(); c.arc(0, 0, 5, 0, 6.283); c.fill(); c.restore();
    const x = 250 + ease(k) * 560, y = 430 + Math.sin(t * 1.4) * 8 - (k - 0.5) * 60;
    // light trail
    const tr = c.createLinearGradient(x - 420, y, x - 100, y); tr.addColorStop(0, 'rgba(90,160,255,0)'); tr.addColorStop(1, 'rgba(120,210,255,0.25)'); c.strokeStyle = tr; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 450, y + 10); c.lineTo(x - 120, y + 2); c.stroke();
    this.ship(c, x, y, 1.35, 0.03, 1);
    c.fillStyle = 'rgba(210,235,255,0.65)'; c.font = '600 16px system-ui, sans-serif'; c.textAlign = 'left'; c.fillText('ISV ARIADNE  //  CREW 01  //  RANGE: 41.2 LY', 70, 640);
  }
  scene2(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#02040e'); bg.addColorStop(1, '#091328'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    this.stars(c, t, 0.8);
    const px = 780 - ease(k) * 70, py = 480, R = 310 + ease(k) * 30;
    // ring behind
    c.save(); c.translate(px, py); c.rotate(-0.32);
    c.strokeStyle = 'rgba(190,150,255,0.28)'; c.lineWidth = 26; c.beginPath(); c.ellipse(0, 0, 560, 118, 0, 0, 6.283); c.stroke();
    c.strokeStyle = 'rgba(110,230,255,0.2)'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 0, 610, 132, 0, 0, 6.283); c.stroke();
    c.restore();
    const g = c.createRadialGradient(px - 120, py - 120, 20, px, py, R); g.addColorStop(0, '#79d9e8'); g.addColorStop(0.35, '#2d7ea8'); g.addColorStop(0.7, '#173b72'); g.addColorStop(1, '#07102c');
    c.fillStyle = g; c.beginPath(); c.arc(px, py, R, 0, 6.283); c.fill();
    // bioluminescent surface swirls
    c.save(); c.beginPath(); c.arc(px, py, R - 1, 0, 6.283); c.clip();
    for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(120,255,200,${0.1 + 0.06 * Math.sin(t + i)})`; c.lineWidth = 14 - i; c.beginPath(); c.ellipse(px - 80 + i * 26, py - 90 + i * 34, 160 + i * 14, 26 + i * 5, -0.4 + i * 0.1, 0, 6.283); c.stroke(); }
    c.fillStyle = 'rgba(5,10,30,0.55)'; c.beginPath(); c.arc(px + 190, py + 80, R, 0, 6.283); c.fill();
    c.restore();
    c.save(); c.translate(px, py); c.rotate(-0.32); c.strokeStyle = 'rgba(215,185,255,0.5)'; c.lineWidth = 18; c.beginPath(); c.ellipse(0, 0, 560, 118, 0, 0.1, Math.PI - 0.1); c.stroke(); c.restore();
    const sx = 200 + ease(k) * 220, sy = 300 + Math.sin(t) * 5;
    this.ship(c, sx, sy, 0.55, -0.16, 0.6);
    c.fillStyle = 'rgba(210,235,255,0.65)'; c.font = '600 16px system-ui, sans-serif'; c.textAlign = 'left'; c.fillText('UNCATALOGUED WORLD  //  DESIGNATION: ECHO-7', 70, 640);
  }
  scene3(c, t, k) {
    c.fillStyle = '#0a0812'; c.fillRect(0, 0, 1280, 720);
    // planet limb
    const g = c.createRadialGradient(640, 1400, 300, 640, 1400, 1100); g.addColorStop(0, '#e0703a'); g.addColorStop(0.35, '#702a2c'); g.addColorStop(0.7, '#1a1024'); g.addColorStop(1, '#05040b');
    c.fillStyle = g; c.beginPath(); c.arc(640, 1500, 1080, 0, 6.283); c.fill();
    // plasma streaks
    const rnd = (i) => Math.abs(Math.sin(i * 127.1 + 3.7));
    for (let i = 0; i < 46; i++) {
      const px = rnd(i) * 1280, len = 120 + rnd(i + 9) * 380, py = ((t * (260 + rnd(i + 4) * 320) + rnd(i + 2) * 900) % 900) - 90;
      const sg = c.createLinearGradient(px, py, px + 140, py - 180); sg.addColorStop(0, `rgba(255,${110 + rnd(i) * 80 | 0},60,0)`); sg.addColorStop(0.5, `rgba(255,${150 + rnd(i) * 70 | 0},90,${0.35 + 0.4 * rnd(i + 5)})`); sg.addColorStop(1, 'rgba(255,240,190,0)');
      c.strokeStyle = sg; c.lineWidth = 2 + rnd(i + 7) * 5; c.beginPath(); c.moveTo(px, py); c.lineTo(px + len * 0.45, py - len * 0.55); c.stroke();
    }
    const shake = Math.sin(t * 38) * 3 * (0.3 + k);
    // capsule silhouette glowing
    c.save(); c.translate(640 + shake, 520 + Math.sin(t * 31) * 2); c.rotate(-0.22 + Math.sin(t * 21) * 0.015);
    const ag = c.createRadialGradient(0, 0, 10, 0, 0, 200); ag.addColorStop(0, 'rgba(255,210,140,0.9)'); ag.addColorStop(0.35, 'rgba(255,110,50,0.55)'); ag.addColorStop(1, 'rgba(255,80,30,0)');
    c.fillStyle = ag; c.beginPath(); c.arc(0, 0, 210, 0, 6.283); c.fill();
    c.fillStyle = '#1a1a26'; c.beginPath(); c.moveTo(55, 0); c.quadraticCurveTo(20, -42, -40, -30); c.lineTo(-48, 30); c.quadraticCurveTo(15, 42, 55, 0); c.fill();
    c.strokeStyle = 'rgba(255,225,170,0.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(55, 0); c.quadraticCurveTo(20, -42, -40, -30); c.stroke();
    c.fillStyle = 'rgba(255,230,190,0.8)'; c.font = '700 15px system-ui, sans-serif'; c.fillText('ARIADNE // ENTRY', -76, -48);
    c.restore();
    this.stars(c, t, 0.5);
  }
  scene4(c, t, k) {
    c.fillStyle = '#0c0508'; c.fillRect(0, 0, 1280, 720);
    const pulse = 0.5 + 0.5 * Math.sin(t * 9);
    const g = c.createRadialGradient(640, 340, 40, 640, 340, 760); g.addColorStop(0, `rgba(160,20,30,${0.5 + pulse * 0.25})`); g.addColorStop(0.6, 'rgba(50,8,16,0.9)'); g.addColorStop(1, '#08030a'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    // cockpit frame
    c.strokeStyle = 'rgba(255,90,90,0.22)'; c.lineWidth = 3;
    for (const r of [250, 340, 430]) { c.beginPath(); c.arc(640, 340, r, 0, 6.283); c.stroke(); }
    c.beginPath(); c.moveTo(60, 340); c.lineTo(520, 340); c.moveTo(760, 340); c.lineTo(1220, 340); c.moveTo(640, 46); c.lineTo(640, 120); c.stroke();
    // warning triangle
    c.save(); c.translate(640, 300 + Math.sin(t * 16) * 2); const ts = 1 + pulse * 0.05; c.scale(ts, ts);
    c.fillStyle = `rgba(255,70,70,${0.75 + pulse * 0.25})`; c.beginPath(); c.moveTo(0, -92); c.lineTo(96, 70); c.lineTo(-96, 70); c.closePath(); c.fill();
    c.fillStyle = '#1a0508'; c.font = '900 100px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('!', 0, 48); c.restore();
    c.textAlign = 'center'; c.fillStyle = '#ff5a64'; c.font = '800 46px system-ui, sans-serif'; c.fillText('HULL BREACH  //  ALTITUDE LOSS', 640, 190);
    c.font = '600 21px "Courier New", monospace'; c.fillStyle = `rgba(255,170,175,${0.65 + 0.3 * pulse})`;
    c.fillText('O2 PRESSURE 04%   //   GYRO FAIL   //   ESCAPE POD ARMED', 640, 480);
    c.fillText('ENTRY ANGLE: CRITICAL      RANGE TO SURFACE: 11.8 KM', 640, 514);
    // scanline flicker
    c.fillStyle = 'rgba(255,255,255,0.035)'; for (let y = (t * 90) % 8; y < 720; y += 8) c.fillRect(0, y, 1280, 2);
  }
  scene5(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#2a1730'); bg.addColorStop(0.55, '#b54c37'); bg.addColorStop(1, '#1a1420'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    // smoke columns
    for (const [bx, h] of [[250, 280], [640, 380], [960, 250]]) {
      for (let i = 0; i < 7; i++) { const r = 35 + i * 22; c.fillStyle = `rgba(28,20,26,${0.32 - i * 0.035})`; c.beginPath(); c.arc(bx + Math.sin(t * 0.5 + i) * 26, 560 - i * h * 0.13, r, 0, 6.283); c.fill(); }
    }
    // explosion flash
    const fl = Math.max(0, 1 - k * 2.2); if (fl > 0) { const fg = c.createRadialGradient(640, 520, 10, 640, 520, 520); fg.addColorStop(0, `rgba(255,250,220,${fl})`); fg.addColorStop(0.3, `rgba(255,160,70,${fl * 0.85})`); fg.addColorStop(1, 'rgba(255,90,40,0)'); c.fillStyle = fg; c.fillRect(0, 0, 1280, 720); }
    // horizon ridges
    c.fillStyle = '#1b1424'; c.beginPath(); c.moveTo(0, 560); c.lineTo(160, 500); c.lineTo(330, 545); c.lineTo(520, 480); c.lineTo(760, 560); c.lineTo(950, 505); c.lineTo(1120, 548); c.lineTo(1280, 500); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); c.fill();
    c.fillStyle = '#0e0a15'; c.beginPath(); c.moveTo(0, 620); c.lineTo(240, 570); c.lineTo(480, 610); c.lineTo(720, 575); c.lineTo(1010, 620); c.lineTo(1280, 580); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); c.fill();
    // debris arcs
    for (let i = 0; i < 9; i++) {
      const p = clamp01(k * 1.15 - i * 0.045); if (p <= 0) continue;
      const x = 640 + Math.cos(i * 1.9 + 0.4) * (220 + i * 32) * p, y = 550 - Math.sin(i * 1.1 + 0.5) * 260 * Math.sin(p * Math.PI) + p * 80;
      c.save(); c.translate(x, y); c.rotate(p * (i + 2) * 4); c.fillStyle = i % 2 ? '#3b3f52' : '#232634'; c.fillRect(-13, -7, 26 + (i % 3) * 6, 14); c.restore();
    }
    // shock ring
    const ring = clamp01(k * 1.4); if (ring < 1) { c.strokeStyle = `rgba(255,220,180,${0.55 * (1 - ring)})`; c.lineWidth = 10 * (1 - ring) + 1; c.beginPath(); c.ellipse(640, 565, 120 + ring * 560, 24 + ring * 110, 0, 0, 6.283); c.stroke(); }
  }
  scene6(c, t, k) {
    const open = ease(clamp01((k - 0.25) / 0.4)); // eyes opening
    c.fillStyle = '#02040a'; c.fillRect(0, 0, 1280, 720);
    const inner = 0.2 + open * 0.8;
    const g = c.createRadialGradient(640, 330, 80 * inner, 640, 340, 640); g.addColorStop(0, `rgba(255,170,100,${0.42 * inner})`); g.addColorStop(0.4, `rgba(120,70,70,${0.3 * inner})`); g.addColorStop(1, 'rgba(2,4,10,0)'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
    // helmet visor rim
    c.save(); c.translate(640, 360); c.strokeStyle = 'rgba(170,205,230,0.45)'; c.lineWidth = 26; c.beginPath(); c.ellipse(0, 0, 440, 270, 0, 0, 6.283); c.stroke();
    c.strokeStyle = 'rgba(90,235,255,0.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 420, 250, 0, 0, 6.283); c.stroke();
    // crack lines
    c.strokeStyle = 'rgba(230,245,255,0.5)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(280, -140); c.lineTo(330, -40); c.lineTo(300, 10); c.lineTo(360, 70); c.moveTo(330, -40); c.lineTo(410, -20); c.stroke();
    // reflection of alien sky in visor
    c.save(); c.beginPath(); c.ellipse(0, 0, 400, 234, 0, 0, 6.283); c.clip();
    const rg = c.createLinearGradient(0, -234, 0, 234); rg.addColorStop(0, '#c16a4a'); rg.addColorStop(0.5, '#5a3c62'); rg.addColorStop(1, '#1a1b33'); c.globalAlpha = 0.5 * inner; c.fillStyle = rg; c.fillRect(-420, -250, 840, 500); c.globalAlpha = 1;
    c.fillStyle = '#161326'; c.beginPath(); c.moveTo(-420, 160); c.lineTo(-240, 70); c.lineTo(-80, 130); c.lineTo(90, 55); c.lineTo(300, 140); c.lineTo(430, 110); c.lineTo(430, 270); c.lineTo(-420, 270); c.closePath(); c.fill();
    c.restore(); c.restore();
    // HUD boot text
    const lines = ['SUIT OS 7.4 // REBOOTING', `LIFE SUPPORT: ${Math.min(100, Math.floor(open * 100))}%`, 'O2 SCRUBBER: ONLINE', 'LOCATION: UNKNOWN'];
    c.font = '600 21px "Courier New", monospace'; c.textAlign = 'left';
    for (let i = 0; i < lines.length; i++) { if (k < i * 0.11) continue; c.fillStyle = i === 3 ? '#ffb454' : '#9ff4ff'; c.fillText(lines[i], 120, 170 + i * 34); }
    c.fillStyle = `rgba(255,180,90,${0.6 + 0.3 * Math.sin(t * 5)})`; c.font = '700 18px "Courier New", monospace'; c.textAlign = 'right'; c.fillText('WARNING: HULL BREACH DETECTED', 1160, 640);
  }
  scene7(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#1a2f5e'); bg.addColorStop(0.38, '#b85a5e'); bg.addColorStop(0.58, '#f0a25e'); bg.addColorStop(0.61, '#271f3e'); bg.addColorStop(1, '#0a0a16'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    // gas giant in orange sky
    const pg = c.createRadialGradient(950, 170, 20, 980, 190, 150); pg.addColorStop(0, 'rgba(255,215,170,0.85)'); pg.addColorStop(0.6, 'rgba(220,130,90,0.35)'); pg.addColorStop(1, 'rgba(160,90,90,0)'); c.fillStyle = pg; c.beginPath(); c.arc(980, 190, 140, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(255,230,200,0.32)'; c.lineWidth = 12; c.beginPath(); c.ellipse(980, 190, 230, 42, -0.25, 0, 6.283); c.stroke();
    // far mountains
    c.fillStyle = '#2b2548'; c.beginPath(); c.moveTo(0, 470); c.lineTo(120, 420); c.lineTo(260, 465); c.lineTo(430, 395); c.lineTo(600, 470); c.lineTo(780, 420); c.lineTo(960, 480); c.lineTo(1120, 430); c.lineTo(1280, 470); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); c.fill();
    // glowing forest
    const rnd = (i) => Math.abs(Math.sin(i * 91.7 + 2.3));
    for (let i = 0; i < 34; i++) {
      const x = rnd(i) * 1280, h = 40 + rnd(i + 3) * 110, base = 540 + rnd(i + 7) * 90;
      c.fillStyle = '#10152c'; c.beginPath(); c.moveTo(x - 8, base); c.lineTo(x, base - h); c.lineTo(x + 8, base); c.closePath(); c.fill();
      c.fillStyle = i % 3 === 0 ? '#7df9e6' : i % 3 === 1 ? '#c58bff' : '#5fe8c0'; c.globalAlpha = 0.45 + 0.4 * Math.sin(t * 2 + i); c.beginPath(); c.arc(x, base - h - 4, 5 + (i % 3) * 2, 0, 6.283); c.fill(); c.globalAlpha = 1;
    }
    // ridge
    c.fillStyle = '#0b0d1a'; c.beginPath(); c.moveTo(0, 610); c.lineTo(300, 570); c.lineTo(620, 600); c.lineTo(860, 560); c.lineTo(1280, 600); c.lineTo(1280, 720); c.lineTo(0, 720); c.closePath(); c.fill();
    // astronaut silhouette on ridge
    c.save(); c.translate(830 + ease(k) * 40, 562); const sc = 0.9;
    c.fillStyle = '#04050c'; c.beginPath(); c.arc(0, -92 * sc, 18 * sc, 0, 6.283); c.fill(); c.fillRect(-17 * sc, -74 * sc, 34 * sc, 50 * sc);
    c.fillRect(-15 * sc, -26 * sc, 12 * sc, 32 * sc); c.fillRect(4 * sc, -26 * sc, 12 * sc, 32 * sc); c.fillRect(-25 * sc, -68 * sc, 9 * sc, 40 * sc); c.fillRect(17 * sc, -68 * sc, 9 * sc, 40 * sc);
    c.fillStyle = '#7df3ff'; c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 3); c.beginPath(); c.arc(3 * sc, -94 * sc, 9 * sc, 0, 6.283); c.fill(); c.globalAlpha = 1;
    const lg = c.createLinearGradient(-6, -60, 80, 40); lg.addColorStop(0, 'rgba(190,235,255,0.35)'); lg.addColorStop(1, 'rgba(190,235,255,0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(2, -60); c.lineTo(34, -34); c.lineTo(112, 2); c.lineTo(38, -8); c.lineTo(2, -46); c.closePath(); c.fill();
    c.restore();
    // footprints
    for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(160,210,230,${0.3 - i * 0.04})`; c.beginPath(); c.ellipse(700 - i * 46, 628 + (i % 2) * 9 - i * 2, 12, 5, -0.2, 0, 6.283); c.fill(); }
  }
  scene8(c, t, k) {
    const bg = c.createLinearGradient(0, 0, 0, 720); bg.addColorStop(0, '#041020'); bg.addColorStop(0.6, '#0a2638'); bg.addColorStop(1, '#050a16'); c.fillStyle = bg; c.fillRect(0, 0, 1280, 720);
    // radar rings
    c.save(); c.translate(640, 330);
    for (let i = 0; i < 5; i++) { const r = 90 + i * 70 + ((t * 24) % 70); c.strokeStyle = `rgba(95,232,255,${0.22 * (1 - ((r - 90) % 70) / 70)})`; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.stroke(); }
    const sg = c.createRadialGradient(0, 0, 10, 0, 0, 380); sg.addColorStop(0, 'rgba(95,232,255,0.2)'); sg.addColorStop(1, 'rgba(95,232,255,0)'); c.fillStyle = sg; c.beginPath(); c.arc(0, 0, 380, 0, 6.283); c.fill();
    c.strokeStyle = '#62e8ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-190, 20); c.lineTo(-90, 20); c.lineTo(-64, -24); c.lineTo(-34, 52); c.lineTo(-4, -44); c.lineTo(28, 30); c.lineTo(56, 4); c.lineTo(86, 20); c.lineTo(190, 20); c.stroke();
    c.fillStyle = '#ffb454'; c.beginPath(); c.moveTo(0, -170); c.lineTo(16, -140); c.lineTo(0, -110); c.lineTo(-16, -140); c.closePath(); c.fill();
    c.restore();
    c.textAlign = 'center'; c.fillStyle = '#eaf7ff'; c.font = '800 44px system-ui, sans-serif'; c.fillText('SURVIVE.  EXPLORE.  SIGNAL HOME.', 640, 120 + Math.sin(t * 1.6) * 2);
    c.font = '500 22px system-ui, sans-serif'; c.fillStyle = '#9fd8ea'; c.fillText('Crash site located.  Oxygen low.  The forest is listening.', 640, 160);
    const steps = ['01  RECOVER EMERGENCY SUPPLIES', '02  BUILD A HABITAT', '03  ACTIVATE THE BEACON'];
    c.font = '600 22px "Courier New", monospace'; c.textAlign = 'left';
    for (let i = 0; i < steps.length; i++) { if (k < 0.15 + i * 0.16) continue; c.fillStyle = i === 0 ? '#ffcf7a' : '#9ff4ff'; c.fillText(steps[i], 380, 560 + i * 36); }
  }
}
