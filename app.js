(function () {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const body = document.body;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const SCENES = {
aurora: { label: '极光冬夜', icon: '🌌', snowFactor: 1, wind: 0.13, speed: 1, colors: ['#ffe28a', '#fff6d6', '#ffd05b', '#a8ffe3', '#ffb3a6'] },
storm: { label: '风雪夜归', icon: '❄️', snowFactor: 1.65, wind: 2.8, speed: 2.15, colors: ['#d8f3ff', '#ffffff', '#9bdfff', '#ffe59c', '#c8e5ff'] },
warm: { label: '暖金平安夜', icon: '🕯️', snowFactor: 0.8, wind: 0.08, speed: 0.85, colors: ['#ffd166', '#ff8c66', '#fff0b8', '#f4a261', '#ffe8a3'] }
};
let currentScene = 'aurora';
let cardData = { to: '', msg: '', from: '' };
function cleanText(v, max) { return String(v || '').trim().replace(/[<>]/g, '').slice(0, max); }
function readHash() {
try {
const raw = location.hash.replace(/^#/, '');
if (!raw) return;
const p = new URLSearchParams(raw);
cardData = { to: cleanText(p.get('to'), 20), msg: cleanText(p.get('msg'), 80), from: cleanText(p.get('from'), 20) };
const sc = p.get('scene');
if (SCENES[sc]) currentScene = sc;
} catch (e) {}
}
function buildHash(data) {
const p = new URLSearchParams();
const d = data || cardData;
if (d.to) p.set('to', d.to);
if (d.msg) p.set('msg', d.msg);
if (d.from) p.set('from', d.from);
if (currentScene !== 'aurora') p.set('scene', currentScene);
const s = p.toString();
return s ? '#' + s : '';
}
function shareUrl() {
if (location.protocol === 'file:') return '';
return location.origin + location.pathname + location.search + buildHash();
}
function renderCardData(updateUrl) {
const { to, msg, from } = cardData;
const hasCustom = !!(to || msg || from);
$('introTitle').textContent = to ? `亲爱的 ${to}，` : '为你准备了一棵圣诞树';
$('introDesc').innerHTML = '';
if (hasCustom) {
const desc = msg || '有一份冬日星光与祝福，专门为你点亮。';
$('introDesc').textContent = desc;
if (from) { $('introDesc').appendChild(document.createElement('br')); $('introDesc').appendChild(document.createTextNode('—— ' + from)); }
} else {
$('introDesc').innerHTML = '夜色、雪花和星光都已就位<br>轻点开启，收下这份冬日浪漫';
}
$('topKicker').textContent = to ? `To 亲爱的 ${to}` : 'Christmas Night · 2026';
$('topWish').textContent = msg || '轻点树许愿 · 双击或点烟花绽放夜空';
$('topFrom').textContent = from ? `—— ${from}` : '';
if (updateUrl) { try { history.replaceState(null, '', location.pathname + location.search + buildHash()); } catch (e) {} }
}
readHash();
renderCardData(false);
const skyStars = $('skyStars');
function addSkyStar(xPct, yPct, bright) {
const s = document.createElement('span'); s.className = 'sky-star';
const size = bright ? 2.7 : (Math.random() * 1.7 + 0.7).toFixed(2);
s.style.width = size + 'px'; s.style.height = size + 'px';
s.style.left = xPct.toFixed(2) + '%'; s.style.top = yPct.toFixed(2) + '%';
if (bright) s.style.boxShadow = '0 0 10px 2px rgba(255,218,117,.8)';
s.style.setProperty('--d', (2.4 + Math.random() * 4.5).toFixed(2) + 's');
s.style.setProperty('--delay', (-Math.random() * 6).toFixed(2) + 's');
skyStars.appendChild(s);
}
for (let i = 0; i < 85; i++) addSkyStar(Math.random() * 100, Math.random() * 88, false);
const bulbPaths = [
{ pts: [[174,164],[194,176],[218,180],[242,177],[269,166]], n: 9 },
{ pts: [[141,217],[172,233],[210,239],[250,236],[298,218]], n: 12 },
{ pts: [[110,277],[149,295],[202,303],[259,299],[331,277]], n: 15 },
{ pts: [[80,339],[130,359],[198,367],[270,362],[360,338]], n: 18 },
{ pts: [[58,400],[116,422],[190,430],[275,425],[383,399]], n: 21 }
];
const palette = ['#ffe082', '#ff6b5f', '#8ef5dc', '#fff6d6', '#ffd166', '#6fe3ff'];
const bulbFrag = document.createDocumentFragment();
function samplePath(pts, t) {
const segs = pts.length - 1, scaled = t * segs, idx = Math.min(Math.floor(scaled), segs - 1), local = scaled - idx;
return [pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * local, pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * local];
}
bulbPaths.forEach((row, rowIndex) => {
for (let i = 0; i < row.n; i++) {
const [x, y] = samplePath(row.pts, (i + 0.5) / row.n), color = palette[(i * 2 + rowIndex) % palette.length];
const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'bulb'); g.style.setProperty('--c', color);
g.style.setProperty('--dur', (1.6 + Math.random() * 2.2).toFixed(2) + 's'); g.style.setProperty('--delay', (1.0 + Math.random() * 2.4).toFixed(2) + 's');
const halo = document.createElementNS(NS, 'circle'); halo.setAttribute('cx', x.toFixed(1)); halo.setAttribute('cy', y.toFixed(1)); halo.setAttribute('r', '7'); halo.setAttribute('fill', color); halo.setAttribute('opacity', '.16');
const core = document.createElementNS(NS, 'circle'); core.setAttribute('cx', x.toFixed(1)); core.setAttribute('cy', y.toFixed(1)); core.setAttribute('r', (2.7 + Math.random() * 0.7).toFixed(1)); core.setAttribute('fill', color);
g.appendChild(halo); g.appendChild(core); bulbFrag.appendChild(g);
}
});
$('bulbs').appendChild(bulbFrag);
const sparkPositions = [[164,146],[278,154],[134,206],[306,207],[93,268],[347,269],[57,333],[385,334],[38,392],[405,392],[199,119],[238,125],[185,198],[253,197],[160,258],[284,254],[135,318],[308,316],[187,375],[255,374]];
const sparkFrag = document.createDocumentFragment();
sparkPositions.forEach(([x, y], i) => {
const size = 4 + (i % 3) * 1.7, p = document.createElementNS(NS, 'path');
p.setAttribute('d', `M${x} ${y - size} Q${x} ${y} ${x + size} ${y} Q${x} ${y} ${x} ${y + size} Q${x} ${y} ${x - size} ${y} Q${x} ${y} ${x} ${y - size}Z`);
p.setAttribute('class', 'spark'); p.style.setProperty('--sd', (2.1 + Math.random() * 2.6).toFixed(2) + 's'); p.style.setProperty('--sdelay', (1.3 + Math.random() * 4).toFixed(2) + 's');
sparkFrag.appendChild(p);
});
$('treeSparks').appendChild(sparkFrag);
let audioCtx = null, soundOn = true;
const notes = [523.25, 659.25, 783.99, 1046.50, 987.77, 783.99, 880.0, 783.99];
function playTone(freq, start, duration, volume, type) {
if (!audioCtx || !soundOn) return;
const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, start);
gain.gain.setValueAtTime(0.0001, start); gain.gain.exponentialRampToValueAtTime(volume, start + 0.025); gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
osc.connect(gain); gain.connect(audioCtx.destination); osc.start(start); osc.stop(start + duration + 0.05);
}
function ensureAudio() { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); return audioCtx; } catch (e) { return null; } }
function playChime(mode) {
if (!soundOn || !ensureAudio()) return; const t = audioCtx.currentTime + 0.04;
if (mode === 'big') notes.forEach((n, i) => { playTone(n, t + i * 0.13, 1.5, 0.05); playTone(n * 2, t + i * 0.13, 0.7, 0.01); });
else if (mode === 'firework') { [523.25, 783.99, 1046.5].forEach((n, i) => playTone(n, t + i * 0.16, 1.1, 0.03)); playTone(110, t, 0.35, 0.035, 'triangle'); }
else [1046.5, 1318.5, 1568].forEach((n, i) => playTone(n, t + i * 0.09, 1.3, 0.038));
}
const snowCanvas = $('snowCanvas'), sctx = snowCanvas.getContext('2d'), magicCanvas = $('magicCanvas'), mctx = magicCanvas.getContext('2d');
let W = 0, H = 0, dpr = 1, flakes = [], snowEnabled = true, opened = false, particles = [], rings = [], rockets = [], flyStars = [], lanterns = [];
const fireworkColors = ['#ffd166', '#ff6b6b', '#7bf1d3', '#8ecbff', '#fff1b8', '#e6a8ff', '#ff9f68'];
function resize() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; [snowCanvas, magicCanvas].forEach(c => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }); initSnow(); }
function makeFlake(anyY) { const r = 0.7 + Math.pow(Math.random(), 2) * 3.2; return { x: Math.random() * W, y: anyY ? Math.random() * H : -10 - Math.random() * 30, r, vy: 0.32 + r * 0.38 + Math.random() * 0.45, vx: (Math.random() - 0.5) * 0.32, phase: Math.random() * Math.PI * 2, sway: 0.25 + Math.random() * 0.7, alpha: 0.25 + Math.random() * 0.62, star: r > 2.7 && Math.random() > 0.55 }; }
function initSnow() { const target = Math.min(250, Math.max(80, Math.round(W * H / 7200))); flakes = Array.from({ length: target }, () => makeFlake(true)); }
function drawSnowflake(f, time, alphaScale) {
const x = f.x + Math.sin(time * 0.0008 + f.phase) * f.sway * 18;
sctx.save(); sctx.globalAlpha = Math.min(1, f.alpha * alphaScale); sctx.fillStyle = '#f2fffc';
if (f.r > 2.3) { sctx.shadowColor = 'rgba(210, 250, 245, .65)'; sctx.shadowBlur = 6; }
if (f.star) { sctx.translate(x, f.y); sctx.rotate(time * 0.0003 + f.phase); sctx.strokeStyle = '#f5fffd'; sctx.lineWidth = 0.8; for (let k = 0; k < 3; k++) { sctx.rotate(Math.PI / 3); sctx.beginPath(); sctx.moveTo(-f.r * 1.5, 0); sctx.lineTo(f.r * 1.5, 0); sctx.stroke(); } }
else { sctx.beginPath(); sctx.arc(x, f.y, f.r, 0, Math.PI * 2); sctx.fill(); }
sctx.restore();
}
function burst(x, y, count, spread, ringColor) {
const colors = SCENES[currentScene].colors;
for (let i = 0; i < count; i++) { const angle = Math.random() * Math.PI * 2, speed = (0.6 + Math.random() * 2.8) * (spread || 1); particles.push({ x, y, px: x, py: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.8, size: 1.6 + Math.random() * 3.2, color: colors[i % colors.length], life: 0, max: 800 + Math.random() * 1100, grav: 0.012, friction: 0.992, shape: 'star' }); }
rings.push({ x, y, radius: 80 + Math.random() * 45, life: 0, max: 950, color: ringColor || '#ffe08a' });
}
function explodeFirework(x, y, baseColor) {
const pal = [baseColor, fireworkColors[Math.floor(Math.random() * fireworkColors.length)], '#fff5cf'], style = Math.floor(Math.random() * 3), count = 68 + Math.floor(Math.random() * 26);
for (let i = 0; i < count; i++) {
const angle = (Math.PI * 2 * i) / count; let speed = 2.2 + Math.random() * 3.2;
if (style === 1) { const t = angle; particles.push({ x, y, px: x, py: y, vx: 16 * Math.pow(Math.sin(t), 3) * 0.34, vy: -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * 0.34, size: 2.2, color: pal[i % pal.length], life: 0, max: 1500 + Math.random() * 500, grav: 0.018, friction: 0.972, shape: 'line' }); continue; }
if (style === 2 && i % 3 === 0) speed *= 0.55;
particles.push({ x, y, px: x, py: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 1.5 + Math.random() * 1.6, color: pal[i % pal.length], life: 0, max: 1250 + Math.random() * 750, grav: 0.032, friction: 0.976, shape: 'line' });
}
rings.push({ x, y, radius: 55, life: 0, max: 420, color: baseColor });
}
function launchFirework(delayMs, offsetX) { setTimeout(() => { const tx = W * (0.18 + Math.random() * 0.64) + (offsetX || 0), ty = H * (0.13 + Math.random() * 0.24); rockets.push({ x: tx, y: H * 0.94, px: tx, py: H * 0.94, tx, ty, vy: -(H * 0.016) * (0.88 + Math.random() * 0.25), color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)] }); }, delayMs || 0); }
function grandFireworks() { if (!opened) return; for (let i = 0; i < 6; i++) launchFirework(i * 290, (i - 2.5) * 12); playChime('firework'); showToast('🎇 愿你所有的期待，都在夜空里开花'); }
function flyStarWish(sx, sy) { const tx = W * (0.12 + Math.random() * 0.76), ty = H * (0.08 + Math.random() * 0.22); flyStars.push({ x: sx, y: sy, startX: sx, startY: sy, tx, ty, t: 0, dur: 1050 + Math.random() * 350 }); burst(sx, sy, 34, 1.15); }
function releaseLantern(text) { const startX = W * 0.5 + (Math.random() - 0.5) * W * 0.36, targetX = W * (0.2 + Math.random() * 0.6); lanterns.push({ x: startX, startX, targetX, y: H * 0.84, startY: H * 0.84, targetY: H * 0.11, text: text || '平安喜乐，圣诞快乐', life: 0, max: 13500, phase: Math.random() * 6.28 }); playChime(false); burst(startX, H * 0.82, 34, 0.8, '#ffd27d'); }
function roundRectPath(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawStarShape(ctx, x, y, outer, inner) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 === 0 ? outer : inner, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.closePath(); }
function drawMagic(dt) {
const step = dt / 16.667; mctx.clearRect(0, 0, W, H);
rings = rings.filter(r => r.life < r.max); rings.forEach(r => { r.life += dt; const p = r.life / r.max; mctx.save(); mctx.globalAlpha = (1 - p) * 0.7; mctx.strokeStyle = r.color; mctx.lineWidth = 2 * (1 - p) + 0.4; mctx.beginPath(); mctx.arc(r.x, r.y, 12 + p * r.radius, 0, Math.PI * 2); mctx.stroke(); mctx.restore(); });
rockets = rockets.filter(rk => { rk.px = rk.x; rk.py = rk.y; rk.y += rk.vy * step; rk.x += (rk.tx - rk.x) * 0.035 * step; mctx.save(); mctx.globalCompositeOperation = 'lighter'; mctx.strokeStyle = rk.color; mctx.lineWidth = 2.2; mctx.shadowColor = rk.color; mctx.shadowBlur = 10; mctx.beginPath(); mctx.moveTo(rk.x, rk.y + 18); mctx.lineTo(rk.x, rk.y); mctx.stroke(); mctx.restore(); if (rk.y <= rk.ty || rk.vy > -2) { explodeFirework(rk.x, rk.y, rk.color); return false; } return true; });
mctx.save(); mctx.globalCompositeOperation = 'lighter';
particles = particles.filter(p => {
p.life += dt; if (p.life >= p.max) return false; p.px = p.x; p.py = p.y; p.x += p.vx * step; p.y += p.vy * step; p.vy += p.grav * step; p.vx *= Math.pow(p.friction, step); p.vy *= Math.pow(p.friction, step * 0.4);
const k = p.life / p.max; mctx.globalAlpha = Math.max(0, 1 - k) * (0.7 + Math.random() * 0.3); mctx.fillStyle = p.color; mctx.strokeStyle = p.color;
if (p.shape === 'line') { mctx.lineWidth = p.size * (1 - k * 0.6); mctx.lineCap = 'round'; mctx.beginPath(); mctx.moveTo(p.px - p.vx * 1.8, p.py - p.vy * 1.8); mctx.lineTo(p.x, p.y); mctx.stroke(); }
else { mctx.translate(p.x, p.y); mctx.rotate(k * 3); const s = p.size * (1 - k * 0.5); mctx.beginPath(); mctx.moveTo(0, -s * 1.8); mctx.quadraticCurveTo(0, 0, s * 1.8, 0); mctx.quadraticCurveTo(0, 0, 0, s * 1.8); mctx.quadraticCurveTo(0, 0, -s * 1.8, 0); mctx.quadraticCurveTo(0, 0, 0, -s * 1.8); mctx.fill(); mctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
return true;
}); mctx.restore();
flyStars = flyStars.filter(f => { f.t += dt; const p = Math.min(1, f.t / f.dur), ease = 1 - Math.pow(1 - p, 3); f.x = f.startX + (f.tx - f.startX) * ease + Math.sin(p * Math.PI) * 38; f.y = f.startY + (f.ty - f.startY) * ease - Math.sin(p * Math.PI) * 45; if (Math.random() < 0.65) particles.push({ x: f.x, y: f.y, px: f.x, py: f.y, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, size: 1.5, color: '#ffe28a', life: 0, max: 500, grav: 0, friction: 1, shape: 'dot' }); mctx.save(); mctx.fillStyle = '#fff4bf'; mctx.shadowColor = '#ffd05b'; mctx.shadowBlur = 18; drawStarShape(mctx, f.x, f.y, 8 * (1 - p * .4), 3.5); mctx.fill(); mctx.restore(); if (p >= 1) { addSkyStar(f.tx / W * 100, f.ty / H * 100, true); burst(f.tx, f.ty, 36, 0.85, '#ffe599'); playChime(false); return false; } return true; });
lanterns = lanterns.filter(l => {
l.life += dt; const p = Math.min(1, l.life / l.max), ease = p * p * (3 - 2 * p); l.y = l.startY + (l.targetY - l.startY) * ease; l.x = l.startX + (l.targetX - l.startX) * p + Math.sin(l.life * 0.0018 + l.phase) * 20;
const scale = 1 - p * 0.68, alpha = p > 0.88 ? (1 - p) / 0.12 : Math.min(1, l.life / 500);
mctx.save(); mctx.globalAlpha = alpha; mctx.translate(l.x, l.y); mctx.scale(scale, scale);
const glow = mctx.createRadialGradient(0, 0, 4, 0, 0, 62); glow.addColorStop(0, 'rgba(255, 205, 102, .52)'); glow.addColorStop(1, 'rgba(255, 160, 50, 0)'); mctx.fillStyle = glow; mctx.beginPath(); mctx.arc(0, 0, 62, 0, Math.PI * 2); mctx.fill();
const bodyGrad = mctx.createLinearGradient(-22, -30, 22, 30); bodyGrad.addColorStop(0, '#ffcf78'); bodyGrad.addColorStop(.5, '#ff9c45'); bodyGrad.addColorStop(1, '#d65c2a'); mctx.fillStyle = bodyGrad; mctx.beginPath(); mctx.moveTo(-17, -30); mctx.quadraticCurveTo(0, -38, 17, -30); mctx.lineTo(24, 26); mctx.quadraticCurveTo(0, 33, -24, 26); mctx.closePath(); mctx.fill(); mctx.strokeStyle = 'rgba(255,235,177,.65)'; mctx.lineWidth = 1.2; mctx.stroke();
mctx.fillStyle = '#fff5bf'; mctx.beginPath(); mctx.ellipse(0, 20, 6, 9, 0, 0, Math.PI * 2); mctx.fill(); mctx.restore();
if (p < 0.48 && l.text) { const labelAlpha = Math.min(1, l.life / 600) * (p > 0.34 ? (0.48 - p) / 0.14 : 1); mctx.save(); mctx.globalAlpha = Math.max(0, labelAlpha); mctx.font = '13px "Noto Serif SC", serif'; const label = l.text.length > 18 ? l.text.slice(0, 18) + '…' : l.text, tw = mctx.measureText(label).width, bw = tw + 28, bh = 30, bx = l.x - bw / 2, by = l.y - 78; roundRectPath(mctx, bx, by, bw, bh, 15); mctx.fillStyle = 'rgba(8, 30, 36, .76)'; mctx.fill(); mctx.strokeStyle = 'rgba(246, 207, 115, .38)'; mctx.lineWidth = 1; mctx.stroke(); mctx.fillStyle = '#fff0c6'; mctx.textAlign = 'center'; mctx.textBaseline = 'middle'; mctx.fillText(label, l.x, by + bh / 2 + 1); mctx.restore(); }
if (p >= 1) { addSkyStar(l.x / W * 100, l.y / H * 100, true); burst(l.x, l.y, 40, 0.85, '#ffd27d'); return false; } return true;
});
}
let lastTime = performance.now();
function loop(now) {
const dt = Math.min(32, now - lastTime), step = dt / 16.667; lastTime = now; sctx.clearRect(0, 0, W, H);
const sc = SCENES[currentScene], intensity = snowEnabled ? (opened ? sc.snowFactor : 0.55 * sc.snowFactor) : 0;
if (intensity > 0) { const activeCount = Math.min(flakes.length, Math.floor(flakes.length * intensity)); for (let i = 0; i < activeCount; i++) { const f = flakes[i]; if (!prefersReduced) { f.y += f.vy * sc.speed * step; f.x += (f.vx + sc.wind) * step; } if (f.y > H + 14) Object.assign(f, makeFlake(false)); if (f.x > W + 35) f.x = -30; if (f.x < -35) f.x = W + 30; drawSnowflake(f, now, opened ? 1 : 0.7); } }
drawMagic(dt); requestAnimationFrame(loop);
}
const toast = $('toast'); let toastTimer = null;
function showToast(text, duration) { toast.textContent = text; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), duration || 2400); }
function openChristmas(ev) { if (opened) return; opened = true; body.classList.add('opened'); playChime('big'); burst(ev && ev.clientX ? ev.clientX : W / 2, ev && ev.clientY ? ev.clientY : H * 0.45, 70, 1.4); setTimeout(() => launchFirework(0), 450); setTimeout(() => launchFirework(0), 850); }
$('inviteCard').addEventListener('click', e => { if (e.target.closest('button')) return; openChristmas(e); });
$('openBtn').addEventListener('click', openChristmas);
$('inviteCard').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openChristmas(); } });
function openModal(id) { $(id).classList.add('show'); } function closeModal(id) { $(id).classList.remove('show'); }
document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));
document.querySelectorAll('.modal').forEach(modal => modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.show').forEach(m => m.classList.remove('show')); });
const treeHolder = $('treeHolder'); let lastTapTime = 0, lastTapX = 0, lastTapY = 0, clickTimer = null;
treeHolder.addEventListener('pointerup', e => { if (!opened) return; const now = performance.now(), isDouble = now - lastTapTime < 320 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 45; lastTapTime = now; lastTapX = e.clientX; lastTapY = e.clientY; if (isDouble) { clearTimeout(clickTimer); grandFireworks(); return; } clickTimer = setTimeout(() => { flyStarWish(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); showToast('✨ 你的星光已飞进夜空'); }, 210); });
treeHolder.addEventListener('dblclick', e => { e.preventDefault(); clearTimeout(clickTimer); grandFireworks(); });
treeHolder.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flyStarWish(innerWidth / 2, innerHeight * 0.5); } });
$('fireworkBtn').addEventListener('click', grandFireworks);
const wishInput = $('wishInput'); function syncWishCount() { $('wishCount').textContent = wishInput.value.length + '/36'; }
wishInput.addEventListener('input', syncWishCount);
$('wishBtn').addEventListener('click', () => { openModal('wishModal'); syncWishCount(); setTimeout(() => wishInput.focus(), 220); });
document.querySelectorAll('[data-wish-chip]').forEach(chip => chip.addEventListener('click', () => { wishInput.value = chip.dataset.wishChip; syncWishCount(); }));
const fallbackWishes = ['愿所有努力都有温柔回响', '愿新的一年去看更辽阔的世界', '愿平安喜乐，得偿所愿', '愿想做的事都能一步步实现', '愿爱的人都健康平安'];
$('surpriseWishBtn').addEventListener('click', () => { wishInput.value = fallbackWishes[Math.floor(Math.random() * fallbackWishes.length)]; syncWishCount(); });
$('releaseWishBtn').addEventListener('click', () => { releaseLantern(wishInput.value.trim() || '平安喜乐，圣诞快乐'); closeModal('wishModal'); showToast('🏮 心愿已点亮，正在升向夜空', 3000); wishInput.value = ''; syncWishCount(); });
const toInput = $('toInput'), msgInput = $('msgInput'), fromInput = $('fromInput');
function fillCustomForm() { toInput.value = cardData.to; msgInput.value = cardData.msg; fromInput.value = cardData.from; $('msgCount').textContent = msgInput.value.length + '/80'; $('copyBox').classList.remove('show'); }
function readCustomForm() { return { to: cleanText(toInput.value, 20), msg: cleanText(msgInput.value, 80), from: cleanText(fromInput.value, 20) }; }
msgInput.addEventListener('input', () => { $('msgCount').textContent = msgInput.value.length + '/80'; });
function openCustomModal() { fillCustomForm(); openModal('customModal'); }
$('customIntroBtn').addEventListener('click', e => { e.stopPropagation(); openCustomModal(); }); $('customBtn').addEventListener('click', openCustomModal);
async function copyText(text) { try { await navigator.clipboard.writeText(text); return true; } catch (e) {} try { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.focus(); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; } }
async function doCopyLink() { cardData = readCustomForm(); renderCardData(true); const url = shareUrl(), ok = await copyText(url); $('copyLinkInput').value = url; $('copyBox').classList.toggle('show', !ok); if (!ok) { $('copyLinkInput').focus(); $('copyLinkInput').select(); } return ok; }
$('saveCustomBtn').addEventListener('click', () => { cardData = readCustomForm(); renderCardData(true); closeModal('customModal'); showToast(location.protocol === 'file:' ? '✉ 专属祝福已写入本页，可点「贺卡」保存分享' : '✉ 专属祝福已写入，点右上角 🔗 可复制链接分享', 3200); });
$('customForm').addEventListener('submit', async e => { e.preventDefault(); if (location.protocol === 'file:') { cardData = readCustomForm(); renderCardData(true); closeModal('customModal'); showToast('本地文件不支持分享链接，可用「贺卡」保存图片分享祝福', 3800); return; } const ok = await doCopyLink(); if (ok) { closeModal('customModal'); showToast('🔗 专属链接已复制，直接发给 TA 吧', 3200); } });
$('shareBtn').addEventListener('click', async () => {
if (location.protocol === 'file:') { showToast('本地文件不支持分享链接，可用「贺卡」保存图片分享', 3600); return; } const url = shareUrl();
if (!cardData.to && !cardData.msg && !cardData.from) { openCustomModal(); showToast('先写下收信人与祝福，就能生成专属链接'); return; }
if (navigator.share) { try { await navigator.share({ title: '一棵为你点亮的圣诞树', text: cardData.to ? `亲爱的 ${cardData.to}，送你一棵圣诞树` : '送你一棵圣诞树', url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
const ok = await copyText(url); if (ok) showToast('🔗 专属祝福链接已复制'); else { openCustomModal(); await doCopyLink(); }
});
const sceneBtn = $('sceneBtn'), sceneMenu = $('sceneMenu');
sceneBtn.addEventListener('click', e => { e.stopPropagation(); const show = !sceneMenu.classList.contains('show'); sceneMenu.classList.toggle('show', show); sceneBtn.setAttribute('aria-expanded', String(show)); });
document.addEventListener('click', e => { if (!e.target.closest('.scene-wrap')) { sceneMenu.classList.remove('show'); sceneBtn.setAttribute('aria-expanded', 'false'); } });
function setScene(key, notify) { if (!SCENES[key]) key = 'aurora'; currentScene = key; body.dataset.scene = key; $('sceneIcon').textContent = SCENES[key].icon; $('sceneLabel').textContent = SCENES[key].label; document.querySelectorAll('[data-scene-opt]').forEach(b => b.classList.toggle('active', b.dataset.sceneOpt === key)); sceneMenu.classList.remove('show'); sceneBtn.setAttribute('aria-expanded', 'false'); try { history.replaceState(null, '', location.pathname + location.search + buildHash()); } catch (e) {} if (notify) showToast(`${SCENES[key].icon} 已切换到「${SCENES[key].label}」`); }
document.querySelectorAll('[data-scene-opt]').forEach(btn => btn.addEventListener('click', () => setScene(btn.dataset.sceneOpt, true))); setScene(currentScene, false);
$('soundBtn').addEventListener('click', e => { e.stopPropagation(); soundOn = !soundOn; $('soundBtn').classList.toggle('off', !soundOn); $('soundBtn').textContent = soundOn ? '♪' : '♪̸'; if (soundOn) playChime(false); });
$('snowBtn').addEventListener('click', e => { e.stopPropagation(); snowEnabled = !snowEnabled; $('snowBtn').classList.toggle('off', !snowEnabled); });
function wrapLines(ctx, text, maxWidth) { const lines = []; let line = ''; String(text || '').split('').forEach(ch => { if (ch === '\n') { lines.push(line); line = ''; return; } const test = line + ch; if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = ch; } else line = test; }); if (line) lines.push(line); return lines.slice(0, 4); }
function drawPosterTree(ctx, cx, top, scale, palette) {
ctx.save(); ctx.translate(cx, top); ctx.scale(scale, scale);
const rg = ctx.createRadialGradient(0, 760, 10, 0, 760, 290); rg.addColorStop(0, 'rgba(210,248,238,.28)'); rg.addColorStop(1, 'rgba(210,248,238,0)'); ctx.fillStyle = rg; ctx.save(); ctx.scale(1, .22); ctx.beginPath(); ctx.arc(0, 3450, 290, 0, Math.PI * 2); ctx.restore(); ctx.fill();
ctx.fillStyle = '#56331e'; ctx.fillRect(-24, 670, 48, 72);
const tiers = [{ y: 25, h: 145, w: 92, c: '#278468' },{ y: 85, h: 155, w: 138, c: '#1d735b' },{ y: 155, h: 170, w: 186, c: '#19664f' },{ y: 235, h: 185, w: 236, c: '#145b48' },{ y: 320, h: 200, w: 286, c: '#104f40' }];
tiers.forEach((t, idx) => {
ctx.fillStyle = t.c; ctx.beginPath(); ctx.moveTo(0, t.y); ctx.quadraticCurveTo(-t.w * .45, t.y + t.h * .55, -t.w, t.y + t.h); ctx.quadraticCurveTo(-t.w * .7, t.y + t.h - 8, -t.w * .52, t.y + t.h - 2); ctx.quadraticCurveTo(-t.w * .3, t.y + t.h + 14, 0, t.y + t.h + 3); ctx.quadraticCurveTo(t.w * .3, t.y + t.h + 14, t.w * .52, t.y + t.h - 2); ctx.quadraticCurveTo(t.w * .7, t.y + t.h - 8, t.w, t.y + t.h); ctx.quadraticCurveTo(t.w * .45, t.y + t.h * .55, 0, t.y); ctx.fill(); ctx.strokeStyle = 'rgba(235,255,246,.22)'; ctx.lineWidth = 4; ctx.stroke();
ctx.strokeStyle = 'rgba(246,207,105,.62)'; ctx.lineWidth = 2.4; ctx.setLineDash([7, 8]); ctx.beginPath(); ctx.moveTo(-t.w * .72, t.y + t.h * .88); ctx.quadraticCurveTo(0, t.y + t.h * 1.1, t.w * .72, t.y + t.h * .88); ctx.stroke(); ctx.setLineDash([]);
for (let i = 0; i < 7 + idx * 2; i++) { const u = (i + .5) / (7 + idx * 2), lx = -t.w * .68 + u * t.w * 1.36, ly = t.y + t.h * .9 + Math.sin(u * Math.PI) * 18, col = palette.bulbs[i % palette.bulbs.length]; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(lx, ly, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; }
});
[[-32,150],[38,168],[-80,245],[5,262],[85,248],[-125,340],[-40,360],[55,355],[132,338],[-180,430],[-70,445],[40,448],[165,425]].forEach(([x, y], i) => { const g = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, 13), cols = ['#f2554d', '#f5c85b', '#55c4d2']; g.addColorStop(0, '#fff6db'); g.addColorStop(.3, cols[i % 3]); g.addColorStop(1, '#541b24'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill(); });
ctx.save(); ctx.translate(0, 16); ctx.fillStyle = '#ffe082'; ctx.shadowColor = '#ffd05b'; ctx.shadowBlur = 32; drawStarShape(ctx, 0, 0, 42, 18); ctx.fill(); ctx.restore();
[[-145,722,'#c4383e'],[-82,738,'#208477'],[95,726,'#d69d31']].forEach(([x, y, c]) => { ctx.fillStyle = c; roundRectPath(ctx, x - 32, y, 64, 44, 5); ctx.fill(); ctx.fillStyle = '#f4ce74'; ctx.fillRect(x - 5, y, 10, 44); ctx.fillRect(x - 36, y, 72, 10); ctx.strokeStyle = '#f7d67e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x - 10, y - 6, 9, 0, Math.PI * 2); ctx.arc(x + 10, y - 6, 9, 0, Math.PI * 2); ctx.stroke(); });
ctx.restore();
}
async function generatePoster() {
openModal('posterModal'); $('posterTip').textContent = '正在绘制星光与雪花…'; $('posterPreview').style.display = 'none'; $('downloadPosterBtn').style.display = 'none'; $('sharePosterBtn').style.display = 'none';
try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
const pw = 1080, ph = 1440, canvas = document.createElement('canvas'); canvas.width = pw; canvas.height = ph; const ctx = canvas.getContext('2d');
const themes = { aurora: { top: '#041521', mid: '#0a2d36', bot: '#0f3b3c', aur: 'rgba(64,214,170,.2)', accent: '#f6cf73', bulbs: ['#ffe082','#ff6b5f','#8ef5dc','#fff6d6'] }, storm: { top: '#0b1428', mid: '#182b45', bot: '#28485f', aur: 'rgba(135,195,255,.15)', accent: '#e6d6a8', bulbs: ['#d8f3ff','#ffe59c','#9bdfff','#ffffff'] }, warm: { top: '#1a0e1b', mid: '#361a24', bot: '#4a2821', aur: 'rgba(255,166,76,.2)', accent: '#f6cf73', bulbs: ['#ffd166','#ff8c66','#fff0b8','#f4a261'] } };
const pal = themes[currentScene], bg = ctx.createLinearGradient(0, 0, 0, ph); bg.addColorStop(0, pal.top); bg.addColorStop(.58, pal.mid); bg.addColorStop(1, pal.bot); ctx.fillStyle = bg; ctx.fillRect(0, 0, pw, ph);
const ag = ctx.createRadialGradient(pw * .5, 340, 20, pw * .5, 340, 620); ag.addColorStop(0, pal.aur); ag.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ag; ctx.fillRect(0, 0, pw, ph * .7);
for (let i = 0; i < 230; i++) { const x = (Math.sin(i * 127.1) * .5 + .5) * pw, y = (Math.sin(i * 311.7 + 2) * .5 + .5) * ph; ctx.globalAlpha = .15 + (i % 7) * .09; ctx.fillStyle = '#fff8dc'; ctx.beginPath(); ctx.arc(x, y, 1.2 + (i % 5) * .65, 0, Math.PI * 2); ctx.fill(); } ctx.globalAlpha = 1;
ctx.strokeStyle = 'rgba(246,207,115,.38)'; ctx.lineWidth = 2; roundRectPath(ctx, 42, 42, pw - 84, ph - 84, 34); ctx.stroke(); ctx.strokeStyle = 'rgba(246,207,115,.14)'; roundRectPath(ctx, 56, 56, pw - 112, ph - 112, 26); ctx.stroke();
ctx.textAlign = 'center'; ctx.fillStyle = pal.accent; ctx.font = '500 25px "Cormorant Garamond", Georgia, serif'; ctx.fillText('A LITTLE CHRISTMAS MAGIC', pw / 2, 126);
ctx.font = '600 46px "Noto Serif SC", "Songti SC", serif'; ctx.fillStyle = '#fff3d1'; ctx.fillText(cardData.to ? `亲爱的 ${cardData.to}` : 'Merry Christmas Night', pw / 2, 196);
drawPosterTree(ctx, pw / 2, 236, 0.91, pal);
const msg = cardData.msg || '愿这个冬天，所有美好都如约而至。'; ctx.font = '400 31px "Noto Serif SC", "Songti SC", serif'; ctx.fillStyle = 'rgba(247,250,241,.92)'; const lines = wrapLines(ctx, msg, 810), startY = 1092 - (lines.length - 1) * 24; lines.forEach((line, i) => ctx.fillText(line, pw / 2, startY + i * 48));
if (cardData.from) { ctx.font = '400 25px "Noto Serif SC", serif'; ctx.fillStyle = pal.accent; ctx.fillText(`—— ${cardData.from}`, pw / 2, startY + lines.length * 48 + 6); }
ctx.font = '600 78px "Cormorant Garamond", Georgia, serif'; ctx.fillStyle = '#fff4d6'; ctx.shadowColor = 'rgba(255,205,98,.38)'; ctx.shadowBlur = 24; ctx.fillText('Merry Christmas.', pw / 2, 1330); ctx.shadowBlur = 0;
const dataUrl = canvas.toDataURL('image/png'); $('posterPreview').src = dataUrl; $('posterPreview').style.display = 'block'; const dl = $('downloadPosterBtn'); dl.href = dataUrl; dl.style.display = 'block'; dl.textContent = '保存高清图片'; $('posterTip').textContent = '保存按钮未自动下载时，长按上方图片即可保存到相册';
canvas.toBlob(async blob => { if (!blob || !navigator.canShare) return; try { const file = new File([blob], 'Merry-Christmas.png', { type: 'image/png' }); if (navigator.canShare({ files: [file] })) { const sb = $('sharePosterBtn'); sb.style.display = 'block'; sb.onclick = async () => { try { await navigator.share({ files: [file], title: 'Merry Christmas.', text: msg }); } catch (e) {} }; } } catch (e) {} }, 'image/png');
}
$('posterBtn').addEventListener('click', generatePoster); window.addEventListener('resize', resize); resize(); requestAnimationFrame(loop);
})();
