/* =========================================================
   Jennifer · Feliz Cumpleaños 💖
   ========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

// ---------- Fotos ----------
const FOTOS = [
  { f: 'foto_01.jpg', cap: 'Esa sonrisa ☀️', r: '-4deg' },
  { f: 'foto_03.jpg', cap: 'Atardeceres de plata 🌊', r: '3deg' },
  { f: 'foto_02.jpg', cap: 'Brillando más que el sol ✨', r: '-2deg' },
  { f: 'foto_04.jpg', cap: 'De viaje con su gente 🚌💕', r: '4deg', wide: true },
];

// ---------- Playlist de Bruno Mars ----------
const SONGS = [
  { t: 'Just the Way You Are', y: 2010, a: 'Bruno Mars', d: 'Porque es increíble tal y como es. No le cambiaríamos nada.' },
  { t: 'Count on Me', y: 2010, a: 'Bruno Mars', d: 'Para recordarle que siempre puede contar con nosotros.' },
  { t: 'Treasure', y: 2013, a: 'Bruno Mars', d: 'Ella es un tesoro, de los que se cuidan siempre.' },
  { t: '24K Magic', y: 2016, a: 'Bruno Mars', d: 'Brilla como oro de 24 quilates. Magia pura.' },
  { t: 'Uptown Funk', y: 2014, a: 'Mark Ronson ft. Bruno Mars', d: 'Para bailar sin pena hasta que se acabe la noche.' },
  { t: 'Marry You', y: 2010, a: 'Bruno Mars', d: 'Para celebrar como si fuera la fiesta más grande del año.' },
  { t: 'Locked Out of Heaven', y: 2012, a: 'Bruno Mars', d: 'Su sonrisa es un pedacito de cielo.' },
  { t: "That's What I Like", y: 2016, a: 'Bruno Mars', d: 'Que hoy tenga todo lo que le gusta, y más.' },
  { t: 'Talking to the Moon', y: 2010, a: 'Bruno Mars', d: 'Para las noches tranquilas frente al mar.' },
  { t: 'Leave the Door Open', y: 2021, a: 'Silk Sonic', d: 'La puerta de nuestro cariño siempre abierta para ella.' },
  { t: 'Die With A Smile', y: 2024, a: 'Lady Gaga & Bruno Mars', d: 'Que nunca, nunca le falte una sonrisa.' },
];

// ---------- Razones ----------
const REASONS = [
  'Porque su sonrisa arregla cualquier día malo 😊',
  'Porque canta Bruno Mars como si fuera su concierto 🎤',
  'Porque es buena amiga, de las de verdad 💕',
  'Porque ama el mar y los atardeceres 🌅',
  'Porque tiene un corazón enorme 💖',
  'Porque siempre tiene buena vibra ✨',
  'Porque hace que todos se sientan bienvenidos 🏡',
  'Porque es auténtica y no se parece a nadie 🌸',
  'Porque sabe disfrutar los pequeños momentos 🍓',
  'Porque con ella los viajes son mejores 🚌',
  'Porque brilla como oro de 24K 👑',
  'Porque sí. Porque es Jennifer. 💗',
];

// =========================================================
// Banderines
// =========================================================
(() => {
  const g = $('#garland'), text = 'FELIZ CUMPLEAÑOS';
  const colors = ['#ff2e9a', '#2ef2ff', '#ffe14d', '#9b5cff', '#b6ff3b'];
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
// Texto que se escribe solo
// =========================================================
const PHRASES = ['Baila, corazón 💃', 'Hoy la pista es tuya 🪩', 'Eres un tesoro 💎', 'Hoy brillas en 24K ✨', 'Que nunca te falte una sonrisa 😊', 'Te mereces el mundo entero 🌎', '¡A bailar Uptown Funk! 🕺'];
(function typer() {
  const el = $('#typed');
  let p = 0, i = 0, del = false;
  (function tick() {
    const word = PHRASES[p];
    el.textContent = word.slice(0, i);
    if (!del && i < word.length) i++;
    else if (!del) { del = true; return setTimeout(tick, 1600); }
    else if (i > 0) i--;
    else { del = false; p = (p + 1) % PHRASES.length; }
    setTimeout(tick, del ? 35 : 75);
  })();
})();

// =========================================================
// Polaroids + lightbox
// =========================================================
const pol = $('#polaroids');
FOTOS.forEach((f, i) => {
  const fig = document.createElement('figure');
  fig.className = 'polaroid reveal' + (f.wide ? ' polaroid--wide' : '');
  fig.style.setProperty('--r', f.r);
  fig.innerHTML = `<img src="fotos/${f.f}" alt="${f.cap}" loading="lazy"><figcaption>${f.cap}</figcaption>`;
  fig.addEventListener('click', () => openLB(i));
  pol.appendChild(fig);
});
const lb = $('#lightbox');
let cur = 0;
function openLB(i) {
  cur = (i + FOTOS.length) % FOTOS.length;
  $('#lbImg').src = `fotos/${FOTOS[cur].f}`;
  $('#lbImg').alt = FOTOS[cur].cap;
  $('#lbCap').textContent = FOTOS[cur].cap;
  lb.classList.add('open'); document.body.classList.add('locked');
}
function closeLB() { lb.classList.remove('open'); document.body.classList.remove('locked'); }
$('.lightbox__close').onclick = closeLB;
$('.lightbox__prev').onclick = e => { e.stopPropagation(); openLB(cur - 1); };
$('.lightbox__next').onclick = e => { e.stopPropagation(); openLB(cur + 1); };
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') openLB(cur - 1);
  if (e.key === 'ArrowRight') openLB(cur + 1);
});
let tx = null;
lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) openLB(cur + (dx < 0 ? 1 : -1));
  tx = null;
});

// =========================================================
// Playlist
// =========================================================
const tracks = $('#tracks');
SONGS.forEach((s, i) => {
  const li = document.createElement('li');
  li.className = 'track';
  li.tabIndex = 0;
  li.innerHTML = `<div class="track__info"><div class="track__title">${s.t}</div><div class="track__meta">${s.a} · ${s.y}</div></div><span class="track__heart">♥</span>`;
  li.addEventListener('click', () => playSong(i, li));
  li.addEventListener('keydown', e => { if (e.key === 'Enter') playSong(i, li); });
  tracks.appendChild(li);
});
function playSong(i, li) {
  const s = SONGS[i];
  $$('.track').forEach(t => t.classList.remove('active'));
  li.classList.add('active');
  $('#songTitle').textContent = s.t;
  $('#songArtist').textContent = `${s.a} · ${s.y}`;
  const d = $('#songDedic');
  d.textContent = s.d;
  d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop');
  const q = encodeURIComponent(`${s.a} ${s.t}`);
  $('#ytLink').href = `https://www.youtube.com/results?search_query=${q}`;
  $('#spLink').href = `https://open.spotify.com/search/${q}`;
  $('#record').classList.add('spin');
  $('#tonearm').classList.add('on');
  $('#eq').classList.add('on');
  const pr = $('#progress');
  pr.classList.remove('run'); void pr.offsetWidth; pr.classList.add('run');
  const r = $('#record').getBoundingClientRect();
  hearts(r.left + r.width / 2, r.top + r.height / 2, 30);
  chime(i);
}

// =========================================================
// Tarjetas, frasco, pastel, regalo, botón dorado
// =========================================================
$$('.hcard').forEach(c => c.addEventListener('click', () => c.classList.toggle('flipped')));

// Frasco con corazoncitos dentro
const jarBody = $('#jarBody');
for (let i = 0; i < 22; i++) {
  const h = document.createElement('i');
  h.textContent = pick(['💗', '💖', '💕', '💌', '💘']);
  h.style.left = `${rand(5, 78)}%`;
  h.style.bottom = `${rand(0, 55)}%`;
  h.style.transform = `rotate(${rand(-30, 30)}deg)`;
  jarBody.appendChild(h);
}
let lastReason = -1;
function pullReason() {
  let i;
  do { i = Math.floor(Math.random() * REASONS.length); } while (i === lastReason);
  lastReason = i;
  const jar = $('#jar'), note = $('#note');
  jar.classList.remove('shake'); void jar.offsetWidth; jar.classList.add('shake');
  $('#noteText').textContent = REASONS[i];
  note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop');
  const r = jar.getBoundingClientRect();
  hearts(r.left + r.width / 2, r.top, 25);
  chime(i + 3);
}
$('#jar').addEventListener('click', pullReason);
$('#jar').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pullReason(); } });

// Pastel
const candles = $$('.candle');
candles.forEach(c => c.addEventListener('click', () => {
  if (c.classList.contains('out')) return;
  c.classList.add('out');
  const r = c.getBoundingClientRect();
  sparkle(r.left + r.width / 2, r.top - 20, 18);
  if (candles.every(x => x.classList.contains('out'))) {
    $('#wish').classList.add('show');
    const k = $('#cake').getBoundingClientRect();
    confetti(k.left + k.width / 2, k.top, 220);
    hearts(k.left + k.width / 2, k.top, 60);
    setTimeout(() => confetti(innerWidth * .15, innerHeight * .7, 140), 400);
    setTimeout(() => confetti(innerWidth * .85, innerHeight * .7, 140), 700);
    for (let i = 0; i < 10; i++) setTimeout(spawnBalloon, i * 140);
    fanfare();
    setTimeout(() => candles.forEach(x => x.classList.remove('out')), 9000);
  }
}));

// Regalo
const gift = $('#gift');
function openGift() {
  if (gift.classList.contains('open')) return;
  gift.classList.add('open');
  const r = gift.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top, 200);
  hearts(r.left + r.width / 2, r.top, 40);
  setTimeout(() => $('#coupon').classList.add('show'), 450);
  fanfare();
}
gift.addEventListener('click', openGift);
gift.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });

// 24K Magic: lluvia dorada
$('#gold').addEventListener('click', e => {
  for (let i = 0; i < 6; i++) setTimeout(() => gold(rand(0, innerWidth), -10, 40), i * 120);
  sparkle(e.clientX, e.clientY, 40);
  fanfare();
});

// Aparición al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

// =========================================================
// Efectos: corazones, confeti, chispas, oro (canvas)
// =========================================================
const cv = $('#fx'), ctx = cv.getContext('2d');
let W, H, DPR = 1, P = [];
function resize() { DPR = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR; }
resize(); addEventListener('resize', resize);

const PINKS = ['#ff2e9a', '#ff8fd0', '#2ef2ff', '#b6ff3b', '#ffe14d', '#9b5cff', '#ffffff'];
function heartPath(c, s) {
  c.beginPath();
  c.moveTo(0, s * .3);
  c.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3);
  c.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s);
  c.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3);
  c.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3);
  c.closePath();
}
function add(kind, x, y, o = {}) {
  const a = rand(0, Math.PI * 2), v = rand(2, 10) * DPR;
  P.push(Object.assign({ kind, x: x * DPR, y: y * DPR, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * DPR, rot: rand(0, 6), vr: rand(-.2, .2),
    s: rand(8, 18) * DPR, c: pick(PINKS), life: 1, g: .2 * DPR, decay: rand(.006, .012) }, o));
}
const hearts = (x, y, n = 30) => { for (let i = 0; i < n; i++) add('heart', x, y); };
const confetti = (x, y, n = 120) => { for (let i = 0; i < n; i++) add('conf', x, y, { s: rand(6, 11) * DPR }); };
const sparkle = (x, y, n = 20) => { for (let i = 0; i < n; i++) add('spark', x, y, { s: rand(2, 4) * DPR, c: pick(['#fff', '#ffd86b', '#ff8ab5']), g: .05 * DPR, decay: .02 }); };
const gold = (x, y, n = 40) => { for (let i = 0; i < n; i++) add('conf', x + rand(-60, 60), y, { vx: rand(-1, 1) * DPR, vy: rand(1, 4) * DPR, c: pick(['#e6b450', '#ffd86b', '#f7e08a', '#c9952e']), s: rand(5, 10) * DPR, g: .08 * DPR, decay: .004 }); };

// Corazones flotando de fondo
for (let i = 0; i < 24; i++) P.push({ kind: 'bg', x: rand(0, 1), y: rand(0, 1), s: rand(8, 22), sp: rand(.0004, .0012), w: rand(0, 6), c: pick(['#ff2e9a', '#2ef2ff', '#9b5cff', '#ff8fd0']), a: rand(.12, .3) });

// Rastro de corazoncitos al mover el mouse
let lastTrail = 0;
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const t = performance.now();
  if (t - lastTrail < 45) return;
  lastTrail = t;
  add('heart', e.clientX, e.clientY, { vx: rand(-.5, .5) * DPR, vy: rand(-1.5, -.5) * DPR, s: rand(6, 11) * DPR, g: -.01 * DPR, decay: .025 });
});

function loop() {
  ctx.clearRect(0, 0, W, H);
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i];
    if (p.kind === 'bg') {
      p.y -= p.sp; p.w += .01;
      if (p.y < -.05) { p.y = 1.05; p.x = rand(0, 1); }
      ctx.save(); ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
      ctx.translate((p.x + Math.sin(p.w) * .02) * W, p.y * H); ctx.rotate(Math.sin(p.w) * .3);
      heartPath(ctx, p.s * DPR); ctx.fill(); ctx.restore();
      continue;
    }
    p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= p.decay;
    if (p.life <= 0 || p.y > H + 40) { P.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = Math.min(1, p.life * 1.6); ctx.fillStyle = p.c;
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.kind === 'heart') { heartPath(ctx, p.s); ctx.fill(); }
    else if (p.kind === 'conf') ctx.fillRect(-p.s / 2, -p.s / 4, p.s, (p.s / 2) * Math.abs(Math.cos(p.rot * 2)) + 1);
    else { ctx.beginPath(); ctx.arc(0, 0, p.s, 0, Math.PI * 2); ctx.shadowBlur = 10; ctx.shadowColor = p.c; ctx.fill(); }
    ctx.restore();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// =========================================================
// Globos de corazón
// =========================================================
const balloonBox = $('#balloons');
const BALLOON_COLORS = ['#ff2e9a', '#ff8fd0', '#2ef2ff', '#b6ff3b', '#ffe14d', '#9b5cff', '#ffffff'];
let balloonsOn = false;
function spawnBalloon() {
  if (document.hidden || balloonBox.children.length > 16) return;
  const c = pick(BALLOON_COLORS);
  const b = document.createElement('div');
  b.className = 'balloon';
  b.style.setProperty('--s', `${rand(50, 90)}px`);
  b.style.setProperty('--t', `${rand(11, 19)}s`);
  b.style.left = `${rand(2, 92)}vw`;
  b.style.animationDelay = `0s, ${rand(-2, 0)}s`;
  b.innerHTML = `<svg viewBox="0 0 100 160" aria-hidden="true">
      <path d="M50 92 C20 72 2 55 2 32 C2 14 16 2 31 2 C41 2 47 8 50 16 C53 8 59 2 69 2 C84 2 98 14 98 32 C98 55 80 72 50 92Z" fill="${c}" stroke="rgba(0,0,0,.08)"/>
      <ellipse cx="28" cy="24" rx="9" ry="6" fill="rgba(255,255,255,.55)" transform="rotate(-30 28 24)"/>
      <path d="M46 92 L54 92 L50 99Z" fill="${c}"/>
      <path d="M50 99 C44 115 56 128 48 158" stroke="rgba(160,90,124,.6)" stroke-width="1.4" fill="none"/>
    </svg>`;
  b.addEventListener('animationend', e => { if (e.animationName === 'rise' || e.animationName === 'popOut') b.remove(); });
  b.addEventListener('click', () => {
    const r = b.getBoundingClientRect();
    b.style.bottom = 'auto'; b.style.top = `${r.top}px`; b.style.left = `${r.left}px`; b.style.marginLeft = '0';
    b.classList.add('popped');
    confetti(r.left + r.width / 2, r.top + r.height / 3, 35);
    hearts(r.left + r.width / 2, r.top + r.height / 3, 12);
    popSound();
  });
  balloonBox.appendChild(b);
}
function startBalloons() {
  if (balloonsOn) return;
  balloonsOn = true;
  for (let i = 0; i < 12; i++) setTimeout(spawnBalloon, i * 260);
  setInterval(spawnBalloon, 2400);
}

// =========================================================
// Música: "Feliz cumpleaños" en versión electropop (4/4, 118 BPM)
// bombo a negras, bajo a contratiempo, arpegio, pad y lead synth
// =========================================================
let ac = null, master = null, rev = null, dly = null, pump = null, playing = false, loopT = null, beatTimers = [];
const midi = m => 440 * Math.pow(2, (m - 69) / 12);
const BPM = 118, BEAT = 60 / BPM;
// [inicio en tiempos, duración, nota]: entra en el tiempo 7 (anacrusa) tras 2 compases de intro
const MEL = [
  [7, .75, 72], [7.75, .25, 72], [8, 1, 74], [9, 1, 72], [10, 1, 77], [11, 3, 76],
  [15, .75, 72], [15.75, .25, 72], [16, 1, 74], [17, 1, 72], [18, 1, 79], [19, 3, 77],
  [23, .75, 72], [23.75, .25, 72], [24, 1, 84], [25, 1, 81], [26, 1, 77], [27, 1, 76], [28, 3, 74],
  [31, .75, 82], [31.75, .25, 82], [32, 1, 81], [33, 1, 77], [34, 1, 79], [35, 4, 77],
];
const LOOP = 40;
const F = [53, 57, 60, 65], C7 = [48, 55, 58, 64], Bb = [46, 53, 58, 62];
// acorde por compás (4 tiempos); un par = dos acordes de 2 tiempos
const BARS = [F, Bb, F, C7, C7, F, F, Bb, [F, C7], F];

function initAudio() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = 0;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  master.connect(comp); comp.connect(ac.destination);
  const len = ac.sampleRate * 1.8, imp = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = imp.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  rev = ac.createConvolver(); rev.buffer = imp;
  const wet = ac.createGain(); wet.gain.value = .25; rev.connect(wet); wet.connect(master);
  // delay a corchea con puntillo
  dly = ac.createDelay(1); dly.delayTime.value = BEAT * .75;
  const fb = ac.createGain(); fb.gain.value = .32; const dw = ac.createGain(); dw.gain.value = .22;
  dly.connect(fb); fb.connect(dly); dly.connect(dw); dw.connect(master);
  // bus "sidechain": lo melódico se agacha en cada bombo
  pump = ac.createGain(); pump.gain.value = 1; pump.connect(master);
}
function send(node, { wet = .3, delay = 0, bus = pump } = {}) {
  node.connect(bus);
  if (wet) { const w = ac.createGain(); w.gain.value = wet; node.connect(w); w.connect(rev); }
  if (delay) { const d = ac.createGain(); d.gain.value = delay; node.connect(d); d.connect(dly); }
}
let noiseBuf = null;
function noise() {
  if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ac.createBufferSource(); s.buffer = noiseBuf; return s;
}
function kick(t, vol = .9) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .12);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .35);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + .4);
  pump.gain.setValueAtTime(.45, t); pump.gain.linearRampToValueAtTime(1, t + BEAT * .8);
}
function clap(t, vol = .35) {
  [0, .012, .024].forEach(off => {
    const s = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 1.2;
    g.gain.setValueAtTime(vol, t + off); g.gain.exponentialRampToValueAtTime(.001, t + off + .14);
    s.connect(f); f.connect(g); send(g, { wet: .35, bus: master }); s.start(t + off, rand(0, .5)); s.stop(t + off + .16);
  });
}
function hat(t, open = false, vol = .09) {
  const s = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = 'highpass'; f.frequency.value = 8000;
  const d = open ? .22 : .04;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, rand(0, .5)); s.stop(t + d + .02);
}
function synthBass(m, t, dur, vol = .2) {
  const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'sawtooth'; o.frequency.value = midi(m - 12);
  f.type = 'lowpass'; f.Q.value = 8; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(220, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(f); f.connect(g); send(g, { wet: 0 }); o.start(t); o.stop(t + dur + .02);
}
function pad(notes, t, dur, vol = .03) {
  notes.forEach(n => [-7, 7].forEach(det => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = midi(n + 12); o.detune.value = det;
    f.type = 'lowpass'; f.frequency.value = 1800;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .25); g.gain.setValueAtTime(vol, t + dur - .1); g.gain.linearRampToValueAtTime(0, t + dur + .2);
    o.connect(f); f.connect(g); send(g, { wet: .5 }); o.start(t); o.stop(t + dur + .25);
  }));
}
function pluck(m, t, vol = .06) {
  const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
  o.type = 'square'; o.frequency.value = midi(m);
  f.type = 'lowpass'; f.frequency.setValueAtTime(4000, t); f.frequency.exponentialRampToValueAtTime(500, t + .15);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
  o.connect(f); f.connect(g); send(g, { wet: .2, delay: .5 }); o.start(t); o.stop(t + .2);
}
function lead(m, t, dur, vol = .11) {
  const g = ac.createGain(), f = ac.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = 3200; f.Q.value = 2;
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.5; vg.gain.value = 6;
  vib.connect(vg);
  [['square', 0], ['sawtooth', 8]].forEach(([type, det]) => {
    const o = ac.createOscillator(); o.type = type; o.frequency.value = midi(m); o.detune.value = det;
    vg.connect(o.detune); o.connect(f); o.start(t); o.stop(t + dur + .3);
  });
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02);
  g.gain.setValueAtTime(vol * .8, t + Math.max(.05, dur - .05)); g.gain.linearRampToValueAtTime(0, t + dur + .2);
  f.connect(g); send(g, { wet: .35, delay: .35 }); vib.start(t); vib.stop(t + dur + .3);
}
// campanita para efectos (clics, globos)
function bell(m, t, vol = .12, dec = 1) {
  [[1, 1], [2, .35], [3, .12]].forEach(([mul, a]) => {
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = midi(m) * mul;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + .005);
    g.gain.exponentialRampToValueAtTime(.0001, t + dec / mul);
    o.connect(g); send(g, { wet: .4, delay: .3, bus: master }); o.start(t); o.stop(t + dec + .05);
  });
}
function riser(t, dur) {
  const s = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.loop = true; f.type = 'bandpass'; f.Q.value = 3;
  f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(9000, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur);
}

let loopCount = 0;
function song() {
  const t0 = ac.currentTime + .15, at = b => t0 + b * BEAT;
  const intro = loopCount === 0;
  beatTimers = [];
  BARS.forEach((ch, bar) => {
    const split = Array.isArray(ch[0]);
    for (let k = 0; k < 4; k++) {
      const b = bar * 4 + k;
      const chord = split ? ch[k < 2 ? 0 : 1] : ch;
      const root = chord[0];
      if (!(intro && bar < 1)) {
        kick(at(b));
        if (k % 2 === 1) clap(at(b));
        hat(at(b + .5), true);
        hat(at(b + .25), false, .05); hat(at(b + .75), false, .05);
      } else hat(at(b + .5), false, .06);
      // bajo a contratiempo
      synthBass(root, at(b + .5), BEAT * .45);
      if (k === 3) synthBass(root + 12, at(b + .75), BEAT * .2, .14);
      // arpegio en semicorcheas
      const arp = [...chord.slice(1).map(n => n + 12), chord[1] + 24];
      for (let s = 0; s < 4; s++) pluck(arp[(b * 4 + s) % arp.length] + (s === 3 ? 12 : 0), at(b + s * .25), .035);
      // pulso visual sincronizado
      beatTimers.push(setTimeout(() => onBeat(b, k), Math.max(0, (at(b) - ac.currentTime) * 1000)));
    }
    if (!split) pad(ch, at(bar * 4), BEAT * 4);
    else { pad(ch[0], at(bar * 4), BEAT * 2); pad(ch[1], at(bar * 4 + 2), BEAT * 2); }
  });
  if (intro) riser(at(4), BEAT * 3);
  MEL.forEach(([s, d, m]) => { lead(m, at(s), d * BEAT * .92); if (loopCount % 2) lead(m + 12, at(s), d * BEAT * .92, .04); });
  [84, 89, 93, 96].forEach((m, i) => pluck(m, at(LOOP - 1 + i * .25), .05));
  loopCount++;
  loopT = setTimeout(() => { if (playing) song(); }, LOOP * BEAT * 1000 - 120);
}

// ---------- Efectos de sonido ----------
function chime(seed = 0) {
  if (!ac || !playing) return;
  const t = ac.currentTime + .01, base = [72, 74, 76, 77, 79, 81, 84][seed % 7];
  [0, 4, 7, 12].forEach((iv, i) => bell(base + iv, t + i * .07, .08, .8));
}
function fanfare() {
  if (!ac || !playing) return;
  const t = ac.currentTime + .01;
  [77, 81, 84, 89].forEach((m, i) => bell(m, t + i * .09, .1, 1.4));
  pad([65, 69, 72, 77], t, 1.2, .03);
}
function popSound() {
  if (!ac || !playing) return;
  const t = ac.currentTime, s = noise(), g = ac.createGain();
  g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .08);
  s.connect(g); g.connect(master); s.start(t); s.stop(t + .1);
  bell(96, t + .02, .05, .4);
}
function startMusic() {
  if (!ac) initAudio();
  ac.resume();
  master.gain.cancelScheduledValues(ac.currentTime);
  master.gain.setValueAtTime(master.gain.value, ac.currentTime);
  master.gain.linearRampToValueAtTime(.85, ac.currentTime + .8);
  playing = true; clearTimeout(loopT); loopCount = 0; song();
  stopIdleBeat();
  $('#soundToggle').classList.add('playing');
}
function stopMusic() {
  playing = false; clearTimeout(loopT);
  beatTimers.forEach(clearTimeout); beatTimers = [];
  if (ac) {
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.setValueAtTime(master.gain.value, ac.currentTime);
    master.gain.linearRampToValueAtTime(0, ac.currentTime + .6);
    setTimeout(() => { if (!playing) ac.suspend(); }, 700);
  }
  startIdleBeat();
  $('#soundToggle').classList.remove('playing');
}
$('#soundToggle').addEventListener('click', () => (playing ? stopMusic() : startMusic()));

// =========================================================
// Pista de baile: todo se mueve al ritmo
// =========================================================
const NEON = ['#ff2e9a', '#2ef2ff', '#b6ff3b', '#ffe14d', '#9b5cff', '#ff8fd0'];
const floorEl = $('#dancefloor'), eqEl = $('#eqwall');
const tiles = [], eqBars = [];
for (let i = 0; i < 24; i++) { const t = document.createElement('i'); floorEl.appendChild(t); tiles.push(t); }
for (let i = 0; i < 26; i++) { const b = document.createElement('i'); eqEl.appendChild(b); eqBars.push(b); }
let kOff = null;
function onBeat(b = 0, k = 0) {
  const root = document.documentElement;
  root.classList.add('k');
  clearTimeout(kOff); kOff = setTimeout(() => root.classList.remove('k'), 110);
  // baldosas: un patrón distinto por compás
  const pat = Math.floor(b / 4) % 4;
  tiles.forEach((t, i) => {
    const x = i % 8, y = Math.floor(i / 8);
    let on;
    if (pat === 0) on = (x + y + k) % 2 === 0;
    else if (pat === 1) on = Math.abs(x - 3.5) <= k + .5;
    else if (pat === 2) on = (x + k * 2) % 8 < 2 || y === k % 3;
    else on = Math.random() < .45;
    t.style.setProperty('--c', on ? NEON[(i + b) % NEON.length] : '#2a0f3d');
    t.style.setProperty('--on', on ? 1 : 0);
  });
  eqBars.forEach((bar, i) => {
    const c = Math.abs(i - 12.5) / 12.5;
    bar.style.setProperty('--h', `${Math.round(rand(15, 100) * (1 - c * .6) * (k % 2 ? .75 : 1))}%`);
  });
  if (document.body.classList.contains('fiesta') && k === 0 && !document.hidden) {
    confetti(rand(innerWidth * .1, innerWidth * .9), -10, 25);
  }
}
// Sin música la pista sigue latiendo suave
let idle = null, idleN = 0;
function startIdleBeat() { if (!idle) idle = setInterval(() => { onBeat(idleN, idleN % 4); idleN++; }, BEAT * 1000); }
function stopIdleBeat() { clearInterval(idle); idle = null; }
startIdleBeat();

const bigheart = $('#bigheart');
bigheart.addEventListener('click', () => {
  bigheart.classList.remove('wiggle'); void bigheart.offsetWidth; bigheart.classList.add('wiggle');
  const r = bigheart.getBoundingClientRect();
  hearts(r.left + r.width / 2, r.top + r.height / 2, 40);
  sparkle(r.left + r.width / 2, r.top + r.height / 2, 25);
  if (!playing) { try { startMusic(); } catch (_) { /* sin audio */ } } else chime(Math.floor(rand(0, 7)));
});
bigheart.addEventListener('animationend', e => { if (e.animationName === 'wiggle') bigheart.classList.remove('wiggle'); });

const fiestaBtn = $('#fiestaBtn');
fiestaBtn.addEventListener('click', () => {
  const on = document.body.classList.toggle('fiesta');
  fiestaBtn.textContent = on ? '✨ Bajarle tantito ✨' : '💃 ¡Que empiece la fiesta! 🕺';
  if (on) {
    if (!playing) { try { startMusic(); } catch (_) { /* sin audio */ } }
    confetti(innerWidth * .2, innerHeight * .6, 150);
    confetti(innerWidth * .8, innerHeight * .6, 150);
    for (let i = 0; i < 8; i++) setTimeout(spawnBalloon, i * 150);
    fanfare();
  }
});

// =========================================================
// Sobre de entrada
// =========================================================
const env = $('#envelope');
function openEnvelope() {
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  try { startMusic(); } catch (_) { /* sin audio */ }
  const r = env.getBoundingClientRect();
  setTimeout(() => { hearts(r.left + r.width / 2, r.top + r.height / 2, 80); confetti(r.left + r.width / 2, r.top, 160); }, 500);
  setTimeout(() => {
    $('#intro').classList.add('gone');
    document.body.classList.remove('locked');
    startBalloons();
    $$('.hero .reveal').forEach(el => el.classList.add('in'));
  }, 1300);
}
env.addEventListener('click', openEnvelope);
env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); } });
