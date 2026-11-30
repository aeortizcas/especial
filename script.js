/* =========================================================
   Cindy · Feliz Cumpleaños
   ========================================================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

// ---------- Fotos (todas hechas por Cindy) ----------
const PHOTOS = [
  { n: 1,  cat: 'escenario', cap: 'Fuego rojo sobre el escenario' },
  { n: 2,  cat: 'escenario', cap: 'Boleto conmemorativo: Wake Up! · Bogotá' },
  { n: 3,  cat: 'escenario', cap: 'Un abrazo que hizo rugir al estadio' },
  { n: 4,  cat: 'caminos',   cap: 'Al borde del cráter, con el lago turquesa abajo' },
  { n: 5,  cat: 'caminos',   cap: 'Conquistando la arena volcánica' },
  { n: 6,  cat: 'caminos',   cap: 'Bajo la cascada, entre la roca negra' },
  { n: 7,  cat: 'caminos',   cap: 'Un mar tan turquesa que parece mentira' },
  { n: 8,  cat: 'caminos',   cap: 'Aguas verdes en medio de la selva' },
  { n: 9,  cat: 'caminos',   cap: 'Un árbol que guarda el lago' },
  { n: 10, cat: 'escenario', cap: 'Bandera, velo y voz: pura presencia' },
  { n: 11, cat: 'escenario', cap: 'Luces verdes y guitarras de guerra' },
  { n: 12, cat: 'escenario', cap: 'Cuernos arriba 🤘' },
  { n: 13, cat: 'piedra',    cap: 'Cúpulas blancas contra el cielo' },
  { n: 14, cat: 'piedra',    cap: 'El palacio cuando cae la noche' },
  { n: 15, cat: 'piedra',    cap: 'Agujas góticas que tocan el sol' },
  { n: 16, cat: 'caminos',   cap: 'La artista, de este lado de la lente' },
  { n: 17, cat: 'caminos',   cap: 'Atardecer de fuego sobre el lago y el volcán' },
  { n: 18, cat: 'caminos',   cap: 'Explorando las entrañas de la tierra' },
  { n: 19, cat: 'piedra',    cap: 'Hilos de colores y manos que tejen historia' },
  { n: 20, cat: 'piedra',    cap: 'Trajes que cuentan tradiciones' },
  { n: 21, cat: 'caminos',   cap: 'Detente. Respira. Explora. Sonríe.' },
  { n: 22, cat: 'piedra',    cap: 'Ruinas donde el tiempo se detuvo' },
  { n: 23, cat: 'piedra',    cap: 'Columnas iluminadas en la noche' },
  { n: 24, cat: 'piedra',    cap: 'Una silueta bajo la cúpula en ruinas' },
  { n: 25, cat: 'escenario', cap: 'Rayos de luz y niebla carmesí' },
  { n: 26, cat: 'escenario', cap: 'Melenas al viento, guitarras en alto' },
  { n: 27, cat: 'escenario', cap: 'Azul eléctrico desde la multitud' },
];

// ---------- Discografía de Dimmu Borgir, con un mensaje para ella ----------
const ALBUMS = [
  { t: 'For all tid', y: 1995, g: '☽', bg: 'linear-gradient(160deg,#1d2733,#06080b)', note: '“Para siempre”: así es su amistad. No caduca, no se oxida, no se rinde.' },
  { t: 'Stormblåst', y: 1996, g: 'ᛉ', bg: 'linear-gradient(160deg,#2a3440,#0a0c10)', note: 'Ni la tormenta más helada apaga el fuego que lleva dentro.' },
  { t: 'Enthrone Darkness Triumphant', y: 1997, g: '✠', bg: 'linear-gradient(160deg,#3a0a0a,#080404)', note: 'Entroniza la oscuridad… y la convierte en arte, en fotos y en carcajadas.' },
  { t: 'Spiritual Black Dimensions', y: 1999, g: '✦', bg: 'linear-gradient(160deg,#1c1530,#060409)', note: 'Explora dimensiones que otros ni imaginan: cuevas, cráteres, escenarios y ruinas.' },
  { t: 'Puritanical Euphoric Misanthropia', y: 2001, g: 'ᛟ', bg: 'linear-gradient(160deg,#30260f,#0a0803)', note: 'Euforia pura en cuanto suena el primer riff. Y una bondad que no le cabe en el pecho.' },
  { t: 'Death Cult Armageddon', y: 2003, g: '⚔', bg: 'linear-gradient(160deg,#3d1408,#0b0402)', note: 'En un concierto su energía es apocalíptica. Fuera de él, su corazón es enorme.' },
  { t: 'In Sorte Diaboli', y: 2007, g: '☩', bg: 'linear-gradient(160deg,#2b2b2b,#050505)', note: 'La suerte del diablo: la tenemos quienes la tenemos como amiga.' },
  { t: 'Abrahadabra', y: 2010, g: 'ᚦ', bg: 'linear-gradient(160deg,#0f2a2a,#030909)', note: 'Su magia: convertir cualquier día gris en algo épico y sinfónico.' },
  { t: 'Eonian', y: 2018, g: '♆', bg: 'linear-gradient(160deg,#34102a,#09030a)', note: 'Eterna. Así es el cariño que le tenemos. ¡Feliz cumpleaños, Cindy!' },
];

// =========================================================
// Banderines "FELIZ CUMPLEAÑOS"
// =========================================================
(() => {
  const g = $('#garland');
  const text = 'FELIZ CUMPLEAÑOS';
  const colors = ['#8b0000', '#141414', '#9a9a9a', '#c4161c', '#2a2a2a'];
  const mid = (text.length - 1) / 2;
  [...text].forEach((ch, i) => {
    const p = document.createElement('span');
    p.className = 'pennant' + (ch === ' ' ? ' gap' : '');
    p.textContent = ch;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dy', `${Math.round(22 * (1 - Math.pow((i - mid) / mid, 2)))}px`);
    p.style.animationDelay = `${(i % 5) * -0.6}s`;
    g.appendChild(p);
  });
})();

// =========================================================
// Galería + lightbox
// =========================================================
const gallery = $('#gallery');
PHOTOS.forEach((p, i) => {
  const fig = document.createElement('figure');
  fig.className = 'photo';
  fig.dataset.cat = p.cat;
  fig.dataset.index = i;
  fig.innerHTML = `<img src="fotos/foto_${pad(p.n)}.jpg" alt="${p.cap}" loading="lazy"><figcaption>${p.cap}</figcaption>`;
  gallery.appendChild(fig);
});

$$('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    $$('.photo').forEach(ph => {
      const show = f === 'all' || ph.dataset.cat === f;
      ph.classList.toggle('hide', !show);
      if (show) { ph.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => ph.classList.add('in'))); }
    });
  });
});

const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let current = 0;
const visible = () => $$('.photo:not(.hide)').map(el => +el.dataset.index);
function openLB(i) {
  current = i;
  const p = PHOTOS[i];
  lbImg.src = `fotos/foto_${pad(p.n)}.jpg`;
  lbImg.alt = p.cap;
  lbCap.textContent = p.cap;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
}
function closeLB() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}
function step(d) {
  const list = visible();
  const pos = list.indexOf(current);
  openLB(list[(pos + d + list.length) % list.length]);
}
gallery.addEventListener('click', e => {
  const fig = e.target.closest('.photo');
  if (fig) openLB(+fig.dataset.index);
});
$('.lightbox__close').onclick = closeLB;
$('.lightbox__prev').onclick = e => { e.stopPropagation(); step(-1); };
$('.lightbox__next').onclick = e => { e.stopPropagation(); step(1); };
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
let touchX = null;
lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  touchX = null;
});

// =========================================================
// Estante de discos y tocadiscos
// =========================================================
const shelf = $('#shelf'), vinyl = $('#vinyl');
ALBUMS.forEach((a, i) => {
  const b = document.createElement('button');
  b.className = 'album';
  b.style.background = a.bg;
  b.innerHTML = `<span class="album__glyph">${a.g}</span><span class="album__title">${a.t}</span><span class="album__year">${a.y}</span>`;
  b.addEventListener('click', () => playAlbum(i, b));
  shelf.appendChild(b);
});
function playAlbum(i, btn) {
  const a = ALBUMS[i];
  $$('.album').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  $('#albumTitle').textContent = a.t;
  $('#albumYear').textContent = `Dimmu Borgir · ${a.y}`;
  const note = $('#albumNote');
  note.textContent = a.note;
  note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop');
  $('#vinylGlyph').textContent = a.g;
  vinyl.classList.add('spin');
  const r = vinyl.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) burst(r.left + r.width / 2, r.top + r.height / 2, 30);
  if (playing) orchestraHit(i);
}

// =========================================================
// Aparición al hacer scroll, contadores, nav, glitch
// =========================================================
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
$$('.reveal, .photo').forEach(el => io.observe(el));

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count;
    const t0 = performance.now(), dur = 1800;
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
$$('[data-count]').forEach(el => counterIO.observe(el));

const nav = $('.nav');
addEventListener('scroll', () => nav.classList.toggle('show', scrollY > innerHeight * 0.6), { passive: true });

const heroTitle = $('.hero__title');
setInterval(() => {
  heroTitle.classList.add('glitch');
  setTimeout(() => heroTitle.classList.remove('glitch'), 350);
}, 4500);

$$('.rune').forEach(r => r.addEventListener('click', () => r.classList.toggle('flipped')));

// =========================================================
// Ceniza, nieve, brasas y confeti (canvas)
// =========================================================
const cv = $('#ash'), ctx = cv.getContext('2d');
let W, H, DPR = 1, particles = [];
function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = cv.width = innerWidth * DPR;
  H = cv.height = innerHeight * DPR;
}
resize();
addEventListener('resize', resize);

const CONFETTI = ['#c4161c', '#8b0000', '#e9e4d8', '#9a9a9a', '#f4c76b', '#1a1a1a'];

function makeParticle(kind, x, y) {
  if (kind === 'conf') {
    const a = rand(0, Math.PI * 2), v = rand(3, 12) * DPR;
    return { kind, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5 * DPR, w: rand(5, 11) * DPR, h: rand(3, 6) * DPR,
      rot: rand(0, 6), vr: rand(-.3, .3), c: pick(CONFETTI), life: 1 };
  }
  if (kind === 'spark') {
    return { kind, x, y, r: rand(1, 3) * DPR, vx: rand(-4, 4) * DPR, vy: -rand(2, 9) * DPR, life: 1, wob: 0 };
  }
  const ember = Math.random() < 0.25;
  return {
    kind: ember ? 'ember' : 'ash',
    x: Math.random() * W, y: ember ? H + 10 : -10,
    r: (ember ? rand(1, 3) : rand(.6, 2.8)) * DPR,
    vx: rand(-.3, .3), vy: ember ? -rand(.4, 1.6) : rand(.3, 1.4),
    wob: rand(0, 6), life: Infinity,
  };
}
for (let i = 0; i < 140; i++) { const p = makeParticle(); p.y = Math.random() * H; particles.push(p); }

function burst(x, y, n = 80) { for (let i = 0; i < n; i++) particles.push(makeParticle('spark', x * DPR, y * DPR)); }
function confetti(x, y, n = 120) { for (let i = 0; i < n; i++) particles.push(makeParticle('conf', x * DPR, y * DPR)); }

function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (p.kind === 'conf') {
      p.vy += .22 * DPR; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .005;
      if (p.life <= 0 || p.y > H + 30) { particles.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, p.life * 2); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + 1);
      ctx.restore();
      continue;
    }
    p.wob += 0.02;
    p.x += p.vx + Math.sin(p.wob) * 0.3;
    p.y += p.vy;
    if (p.kind === 'spark') {
      p.life -= 0.012; p.vy += 0.06 * DPR;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
    } else if (p.y > H + 20 || p.y < -20 || p.x < -20 || p.x > W + 20) {
      particles[i] = makeParticle();
      continue;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    if (p.kind === 'ash') {
      ctx.fillStyle = 'rgba(220, 215, 205, 0.55)';
      ctx.shadowBlur = 0;
    } else {
      const a = p.kind === 'spark' ? p.life : 0.8;
      ctx.fillStyle = `rgba(255, ${80 + Math.random() * 60 | 0}, 26, ${a})`;
      ctx.shadowBlur = 12; ctx.shadowColor = '#ff4a1a';
    }
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// =========================================================
// Globos
// =========================================================
const balloonBox = $('#balloons');
const BALLOON_COLORS = ['#111', '#8b0000', '#c4161c', '#8e8e8e', '#b8902f', '#1c1c1c', '#5a0000'];
const BALLOON_TEXT = ['', '', '', 'C', '✠', '🤘', '🖤'];
let balloonsOn = false;
function spawnBalloon() {
  if (document.hidden || balloonBox.children.length > 16) return;
  const b = document.createElement('div');
  b.className = 'balloon';
  const s = rand(44, 82);
  b.style.setProperty('--s', `${s}px`);
  b.style.setProperty('--c', pick(BALLOON_COLORS));
  b.style.setProperty('--t', `${rand(11, 19)}s`);
  b.style.left = `${rand(2, 94)}vw`;
  b.style.animationDelay = `0s, ${rand(-2, 0)}s`;
  b.innerHTML = `<span>${pick(BALLOON_TEXT)}</span>`;
  b.addEventListener('animationend', e => { if (e.animationName === 'rise' || e.animationName === 'pop') b.remove(); });
  b.addEventListener('click', () => {
    const r = b.getBoundingClientRect();
    b.style.bottom = 'auto';
    b.style.top = `${r.top}px`;
    b.style.left = `${r.left}px`;
    b.style.marginLeft = '0';
    b.classList.add('popped');
    confetti(r.left + r.width / 2, r.top + r.height / 2, 40);
    popSound();
  });
  balloonBox.appendChild(b);
}
function startBalloons() {
  if (balloonsOn) return;
  balloonsOn = true;
  for (let i = 0; i < 12; i++) setTimeout(spawnBalloon, i * 280);
  setInterval(spawnBalloon, 2600);
}

// =========================================================
// Relámpagos
// =========================================================
const lightning = $('#lightning');
function strike() {
  lightning.classList.remove('flash'); void lightning.offsetWidth; lightning.classList.add('flash');
  if (playing) thunder();
}
(function scheduleStrike() {
  setTimeout(() => { if (scrollY < innerHeight) strike(); scheduleStrike(); }, rand(7000, 14000));
})();

// =========================================================
// Pastel
// =========================================================
const candles = $$('.candle');
candles.forEach(c => c.addEventListener('click', () => {
  if (c.classList.contains('out')) return;
  c.classList.add('out');
  const r = c.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top, 25);
  if (candles.every(x => x.classList.contains('out'))) {
    $('#wish').classList.add('show');
    const cake = $('#cake').getBoundingClientRect();
    setTimeout(() => { confetti(cake.left + cake.width / 2, cake.top, 220); burst(cake.left + cake.width / 2, cake.top, 120); }, 300);
    setTimeout(() => confetti(innerWidth * 0.15, innerHeight * 0.7, 140), 700);
    setTimeout(() => confetti(innerWidth * 0.85, innerHeight * 0.7, 140), 1000);
    for (let i = 0; i < 8; i++) setTimeout(spawnBalloon, 400 + i * 150);
    if (playing) orchestraHit(8);
    setTimeout(() => candles.forEach(x => x.classList.remove('out')), 9000);
  }
}));

// =========================================================
// Regalo
// =========================================================
const gift = $('#gift');
function openGift() {
  if (gift.classList.contains('open')) return;
  gift.classList.add('open');
  const r = gift.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top, 200);
  burst(r.left + r.width / 2, r.top, 80);
  setTimeout(() => $('#coupon').classList.add('show'), 500);
  if (playing) orchestraHit(2);
}
gift.addEventListener('click', openGift);
gift.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });

// =========================================================
// Música: "Feliz cumpleaños" en Do menor, black metal SINFÓNICO
// (orquesta + coro + guitarras en trémolo + blast beats)
// =========================================================
let audioCtx = null, master = null, reverb = null, noiseBuf = null;
let playing = false, loopTimer = null, loopCount = 0;

const midi = m => 440 * Math.pow(2, (m - 69) / 12);
const BEAT = 0.6;
// Melodía [nota MIDI, tiempos]
const MELODY = [
  [55, .75], [55, .25], [56, 1], [55, 1], [60, 1], [59, 2],
  [55, .75], [55, .25], [56, 1], [55, 1], [62, 1], [60, 2],
  [55, .75], [55, .25], [67, 1], [63, 1], [60, 1], [59, 1], [56, 1],
  [65, .75], [65, .25], [63, 1], [60, 1], [62, 1], [60, 3],
];
const TOTAL_BEATS = MELODY.reduce((s, [, b]) => s + b, 0); // 25
// Armonía [inicio en tiempos, duración, notas]
const Cm = [48, 55, 60, 63], G = [43, 55, 59, 62], Fm = [41, 53, 56, 60];
const CHORDS = [
  [0, 1, Cm], [1, 3, Cm], [4, 3, G], [7, 3, G], [10, 3, Cm],
  [13, 3, Cm], [16, 3, Fm], [19, 2, Cm], [21, 1, G], [22, 3, Cm],
];

function distortionCurve(k) {
  const n = 22050, curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + k) * x * 20 * Math.PI / 180) / (Math.PI + k * Math.abs(x));
  }
  return curve;
}
const DIST = distortionCurve(90);

function initAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const comp = audioCtx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.ratio.value = 4;
  comp.connect(audioCtx.destination);
  master = audioCtx.createGain();
  master.gain.value = 0;
  master.connect(comp);

  // Reverb de catedral (impulso de ruido que decae)
  const len = audioCtx.sampleRate * 3.2;
  const imp = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = imp.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  reverb = audioCtx.createConvolver();
  reverb.buffer = imp;
  const wet = audioCtx.createGain(); wet.gain.value = 0.45;
  reverb.connect(wet); wet.connect(master);

  noiseBuf = audioCtx.createBuffer(1, audioCtx.sampleRate, audioCtx.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
}

// Envío a la salida seca + reverb
function out(node, dry = 1, wet = 0.5) {
  const d = audioCtx.createGain(); d.gain.value = dry;
  const w = audioCtx.createGain(); w.gain.value = wet;
  node.connect(d); d.connect(master);
  node.connect(w); w.connect(reverb);
}

function noise(t, dur, type, freq, q, vol, decay) {
  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuf;
  const f = audioCtx.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  src.connect(f); f.connect(g);
  out(g, 1, 0.15);
  src.start(t); src.stop(t + dur);
}

function kick(t, vol = 0.55, low = 45, decay = 0.15) {
  const o = audioCtx.createOscillator();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(low, t + 0.07);
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  o.connect(g); out(g, 1, 0.05);
  o.start(t); o.stop(t + decay + 0.02);
}
const snare = (t, v = .22) => noise(t, .15, 'bandpass', 1900, .8, v, .12);
const hat = (t, v = .05) => noise(t, .05, 'highpass', 8000, .5, v, .04);
const crash = (t, v = .16) => noise(t, 1.6, 'highpass', 4500, .4, v, 1.5);
const timpani = (t) => kick(t, 0.7, 55, 1.2);

// Cuerdas: sierras desafinadas con ataque lento
function strings(notes, t, dur, vol = 0.028) {
  notes.forEach(n => [-7, 7].forEach(det => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth'; o.frequency.value = midi(n); o.detune.value = det;
    const f = audioCtx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1700;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.25);
    g.gain.setValueAtTime(vol, t + dur - 0.05);
    g.gain.linearRampToValueAtTime(0, t + dur + 0.35);
    o.connect(f); f.connect(g); out(g, 0.8, 0.9);
    o.start(t); o.stop(t + dur + 0.4);
  }));
}

// Coro: "aaah" con formantes y vibrato
function choir(notes, t, dur, vol = 0.05) {
  notes.forEach(n => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth'; o.frequency.value = midi(n);
    const lfo = audioCtx.createOscillator(); lfo.frequency.value = rand(4.5, 5.5);
    const lg = audioCtx.createGain(); lg.gain.value = 9;
    lfo.connect(lg); lg.connect(o.detune);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.35);
    g.gain.setValueAtTime(vol, t + dur - 0.05);
    g.gain.linearRampToValueAtTime(0, t + dur + 0.5);
    [[750, 6, 1], [1150, 8, .6], [2600, 10, .25]].forEach(([fq, q, amp]) => {
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q;
      const a = audioCtx.createGain(); a.gain.value = amp * 3;
      o.connect(bp); bp.connect(a); a.connect(g);
    });
    out(g, 0.6, 1);
    o.start(t); o.stop(t + dur + 0.6); lfo.start(t); lfo.stop(t + dur + 0.6);
  });
}

// Guitarra distorsionada en trémolo
function guitar(notes, t, dur, vol = 0.08, rate = 12) {
  const shaper = audioCtx.createWaveShaper(); shaper.curve = DIST;
  const lp = audioCtx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
  const g = audioCtx.createGain(); g.gain.value = vol;
  shaper.connect(lp); lp.connect(g); out(g, 1, 0.3);
  notes.forEach((n, k) => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth'; o.frequency.value = midi(n); o.detune.value = k % 2 ? 6 : -6;
    const pg = audioCtx.createGain();
    const picks = Math.max(2, Math.round(dur * rate)), pd = dur / picks;
    pg.gain.setValueAtTime(0, t);
    for (let i = 0; i < picks; i++) {
      pg.gain.setValueAtTime(0.9, t + i * pd);
      pg.gain.exponentialRampToValueAtTime(0.2, t + i * pd + pd * 0.9);
    }
    pg.gain.setValueAtTime(0.0001, t + dur);
    o.connect(pg); pg.connect(shaper);
    o.start(t); o.stop(t + dur + 0.05);
  });
}

// Golpe orquestal (al sacar un disco, abrir el regalo, etc.)
function orchestraHit(seed = 0) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + 0.02;
  const chord = [Cm, G, Fm][seed % 3];
  strings(chord.map(n => n + 12), t, 0.5, 0.04);
  choir(chord.slice(1).map(n => n + 12), t, 0.7, 0.06);
  timpani(t); crash(t, 0.1);
}
function thunder() {
  const t = audioCtx.currentTime;
  noise(t, 3, 'lowpass', 180, .7, .5, 2.8);
  noise(t + .05, 1.2, 'lowpass', 600, .5, .2, 1);
}
function popSound() {
  if (!audioCtx || !playing) return;
  noise(audioCtx.currentTime, .08, 'highpass', 1200, .5, .35, .06);
}

function scheduleSong() {
  const t0 = audioCtx.currentTime + 0.25;
  const full = loopCount % 2 === 1; // Alterna: obertura orquestal ↔ black metal sinfónico completo
  const at = b => t0 + b * BEAT;

  // Armonía: cuerdas + coro siempre; guitarras rítmicas en modo completo
  CHORDS.forEach(([b, d, notes]) => {
    strings(notes.map(n => n + 12), at(b), d * BEAT);
    choir(notes.slice(1).map(n => n + 12), at(b), d * BEAT, full ? 0.035 : 0.05);
    if (full) guitar([notes[0] - 12, notes[0] - 5], at(b), d * BEAT, 0.06, 16);
  });

  // Melodía: coro/cuerdas solistas en la obertura, guitarra en trémolo en el modo completo
  let b = 0;
  MELODY.forEach(([m, d]) => {
    if (full) guitar([m, m + 12], at(b), d * BEAT, 0.075, 12);
    else { choir([m + 12], at(b), d * BEAT, 0.07); strings([m + 12], at(b), d * BEAT, 0.03); }
    b += d;
  });

  // Percusión
  for (let bar = 1; bar < TOTAL_BEATS; bar += 3) {
    if (full) crash(at(bar));
    else timpani(at(bar));
  }
  if (full) {
    // Blast beat: bombo y caja alternados en semicorcheas
    for (let s = 4; s < TOTAL_BEATS * 4; s++) {
      const t = at(s / 4);
      if (s % 2 === 0) kick(t, 0.4); else snare(t, 0.16);
      hat(t);
    }
  } else {
    timpani(at(TOTAL_BEATS - 3)); timpani(at(TOTAL_BEATS - 2.5));
  }
  crash(at(TOTAL_BEATS - 3), 0.2);

  loopCount++;
  loopTimer = setTimeout(() => { if (playing) scheduleSong(); }, (TOTAL_BEATS * BEAT + 2.2) * 1000);
}

function startMusic() {
  if (!audioCtx) initAudio();
  audioCtx.resume();
  master.gain.cancelScheduledValues(audioCtx.currentTime);
  master.gain.setValueAtTime(master.gain.value, audioCtx.currentTime);
  master.gain.linearRampToValueAtTime(0.85, audioCtx.currentTime + 1.5);
  playing = true;
  clearTimeout(loopTimer);
  scheduleSong();
  $('#soundToggle').classList.add('playing');
}
function stopMusic() {
  playing = false;
  clearTimeout(loopTimer);
  if (audioCtx) {
    master.gain.cancelScheduledValues(audioCtx.currentTime);
    master.gain.setValueAtTime(master.gain.value, audioCtx.currentTime);
    master.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8);
    setTimeout(() => { if (!playing) audioCtx.suspend(); }, 900);
  }
  $('#soundToggle').classList.remove('playing');
}
$('#soundToggle').addEventListener('click', () => (playing ? stopMusic() : startMusic()));

// =========================================================
// Portal de entrada
// =========================================================
document.body.classList.add('locked');
$('#enter').addEventListener('click', e => {
  burst(e.clientX, e.clientY, 120);
  confetti(innerWidth / 2, innerHeight * 0.45, 260);
  $('#portal').classList.add('gone');
  document.body.classList.remove('locked');
  try { startMusic(); } catch (_) { /* sin audio, no pasa nada */ }
  setTimeout(strike, 700);
  startBalloons();
});
