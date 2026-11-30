/* =========================================================
   Cindy · Feliz Cumpleaños
   ========================================================= */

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

const pad = n => String(n).padStart(2, '0');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ---------- Galería ----------
const gallery = $('#gallery');
PHOTOS.forEach((p, i) => {
  const fig = document.createElement('figure');
  fig.className = 'photo';
  fig.dataset.cat = p.cat;
  fig.dataset.index = i;
  fig.innerHTML = `<img src="fotos/foto_${pad(p.n)}.jpg" alt="${p.cap}" loading="lazy"><figcaption>${p.cap}</figcaption>`;
  gallery.appendChild(fig);
});

// Filtros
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

// ---------- Lightbox ----------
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

// ---------- Aparición al hacer scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal, .photo').forEach(el => io.observe(el));

// Contadores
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

// Nav visible al bajar
const nav = $('.nav');
addEventListener('scroll', () => nav.classList.toggle('show', scrollY > innerHeight * 0.6), { passive: true });

// Glitch periódico en el título
const heroTitle = $('.hero__title');
setInterval(() => {
  heroTitle.classList.remove('glitch');
  void heroTitle.offsetWidth;
  heroTitle.classList.add('glitch');
  setTimeout(() => heroTitle.classList.remove('glitch'), 350);
}, 4500);

// Runas: tocar en móvil
$$('.rune').forEach(r => r.addEventListener('click', () => r.classList.toggle('flipped')));

// ---------- Ceniza, nieve y brasas ----------
const cv = $('#ash'), ctx = cv.getContext('2d');
let W, H, particles = [];
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.width = innerWidth * dpr;
  H = cv.height = innerHeight * dpr;
}
resize();
addEventListener('resize', resize);

function makeParticle(burst, x, y) {
  const ember = burst || Math.random() < 0.25;
  return {
    x: x ?? Math.random() * W,
    y: y ?? (ember ? H + 10 : -10),
    r: (ember ? 1 + Math.random() * 2 : 0.6 + Math.random() * 2.2) * (W / innerWidth),
    vx: burst ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 0.6,
    vy: burst ? -(2 + Math.random() * 7) : ember ? -(0.4 + Math.random() * 1.2) : 0.3 + Math.random() * 1.1,
    ember,
    life: burst ? 1 : Infinity,
    wob: Math.random() * Math.PI * 2,
  };
}
for (let i = 0; i < 140; i++) {
  const p = makeParticle();
  p.y = Math.random() * H;
  particles.push(p);
}

function burst(x, y, n = 80) {
  const dpr = W / innerWidth;
  for (let i = 0; i < n; i++) particles.push(makeParticle(true, x * dpr, y * dpr));
}

function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.wob += 0.02;
    p.x += p.vx + Math.sin(p.wob) * 0.3;
    p.y += p.vy;
    if (p.life !== Infinity) {
      p.life -= 0.012;
      p.vy += 0.06;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
    }
    if (p.life === Infinity && (p.y > H + 20 || p.y < -20 || p.x < -20 || p.x > W + 20)) {
      particles[i] = makeParticle();
      continue;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    if (p.ember) {
      const a = p.life === Infinity ? 0.8 : p.life;
      ctx.fillStyle = `rgba(255, ${80 + Math.random() * 60 | 0}, 26, ${a})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#ff4a1a';
    } else {
      ctx.fillStyle = 'rgba(220, 215, 205, 0.55)';
      ctx.shadowBlur = 0;
    }
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---------- Pastel ----------
const candles = $$('.candle');
candles.forEach(c => c.addEventListener('click', e => {
  if (c.classList.contains('out')) return;
  c.classList.add('out');
  const r = c.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top, 25);
  if (candles.every(x => x.classList.contains('out'))) {
    $('#wish').classList.add('show');
    const cake = $('#cake').getBoundingClientRect();
    setTimeout(() => burst(cake.left + cake.width / 2, cake.top, 200), 300);
    setTimeout(() => burst(innerWidth * 0.2, innerHeight * 0.6, 120), 700);
    setTimeout(() => burst(innerWidth * 0.8, innerHeight * 0.6, 120), 1000);
    setTimeout(() => {
      candles.forEach(x => x.classList.remove('out'));
    }, 9000);
  }
}));

// ---------- Música: "Feliz cumpleaños" en tono menor, versión black metal ----------
let audioCtx = null, master = null, playing = false, loopTimer = null, droneNodes = [];

const midi = m => 440 * Math.pow(2, (m - 69) / 12);
// Melodía en Do menor armónico (3/4). [nota MIDI, duración en tiempos]
const MELODY = [
  [55, .75], [55, .25], [56, 1], [55, 1], [60, 1], [59, 2],
  [55, .75], [55, .25], [56, 1], [55, 1], [62, 1], [60, 2],
  [55, .75], [55, .25], [67, 1], [63, 1], [60, 1], [59, 1], [56, 1],
  [65, .75], [65, .25], [63, 1], [60, 1], [62, 1], [60, 3],
];
const BEAT = 0.62;

function distortionCurve(k = 60) {
  const n = 44100, curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = ((3 + k) * x * 20 * Math.PI / 180) / (Math.PI + k * Math.abs(x));
  }
  return curve;
}

function initAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  master = audioCtx.createGain();
  master.gain.value = 0;

  // Eco cavernoso
  const delay = audioCtx.createDelay();
  delay.delayTime.value = 0.33;
  const fb = audioCtx.createGain(); fb.gain.value = 0.35;
  const wet = audioCtx.createGain(); wet.gain.value = 0.35;
  delay.connect(fb); fb.connect(delay); delay.connect(wet);
  master.connect(audioCtx.destination);
  wet.connect(audioCtx.destination);
  master.connect(delay);
}

function startDrone() {
  [36, 43, 48].forEach((m, i) => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = midi(m);
    o.detune.value = (i - 1) * 6;
    const f = audioCtx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 380;
    const g = audioCtx.createGain(); g.gain.value = 0.05;
    o.connect(f); f.connect(g); g.connect(master);
    o.start();
    droneNodes.push(o);
  });
}

function playNote(m, t, dur) {
  // Tremolo picking: varias púas rápidas por nota
  const shaper = audioCtx.createWaveShaper();
  shaper.curve = distortionCurve(80);
  const lp = audioCtx.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 2400;
  const out = audioCtx.createGain(); out.gain.value = 0.11;
  shaper.connect(lp); lp.connect(out); out.connect(master);

  [0, 12].forEach((oct, k) => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = midi(m + oct - 12);
    o.detune.value = k ? 7 : -5;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0, t);
    const picks = Math.max(2, Math.round(dur * 12));
    const pd = dur / picks;
    for (let i = 0; i < picks; i++) {
      const pt = t + i * pd;
      g.gain.setValueAtTime(0.9, pt);
      g.gain.exponentialRampToValueAtTime(0.25, pt + pd * 0.9);
    }
    g.gain.setValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(shaper);
    o.start(t); o.stop(t + dur + 0.05);
  });
}

function scheduleMelody() {
  let t = audioCtx.currentTime + 0.3;
  MELODY.forEach(([m, b]) => { playNote(m, t, b * BEAT); t += b * BEAT; });
  const total = MELODY.reduce((s, [, b]) => s + b, 0) * BEAT;
  loopTimer = setTimeout(() => { if (playing) scheduleMelody(); }, (total + 2.5) * 1000);
}

function startMusic() {
  if (!audioCtx) { initAudio(); startDrone(); }
  audioCtx.resume();
  master.gain.cancelScheduledValues(audioCtx.currentTime);
  master.gain.linearRampToValueAtTime(0.7, audioCtx.currentTime + 2);
  playing = true;
  clearTimeout(loopTimer);
  scheduleMelody();
  $('#soundToggle').classList.add('playing');
}
function stopMusic() {
  playing = false;
  clearTimeout(loopTimer);
  if (audioCtx) {
    master.gain.cancelScheduledValues(audioCtx.currentTime);
    master.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8);
    setTimeout(() => { if (!playing) audioCtx.suspend(); }, 900);
  }
  $('#soundToggle').classList.remove('playing');
}
$('#soundToggle').addEventListener('click', () => (playing ? stopMusic() : startMusic()));

// ---------- Portal ----------
document.body.classList.add('locked');
$('#enter').addEventListener('click', e => {
  burst(e.clientX, e.clientY, 120);
  $('#portal').classList.add('gone');
  document.body.classList.remove('locked');
  try { startMusic(); } catch (_) { /* sin audio, no pasa nada */ }
});
