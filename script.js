/* =============================================
   BIRTHDAY WEBSITE — script.js
   Choti / Rahima
   ============================================= */

'use strict';

/* ============================================================
   1. LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.getElementById('main-content').style.opacity = '1';
    initReveal();
    startHearts();
    initParticles();
  }, 2400);
});

/* ============================================================
   2. SCROLL REVEAL
   ============================================================ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ============================================================
   3. FLOATING HEARTS
   ============================================================ */
function startHearts() {
  const container = document.getElementById('hearts-container');
  const emojis = ['❤️','🧡','💛','💕','💗','💖','🌸','✨'];

  function spawnHeart() {
    const el = document.createElement('span');
    el.classList.add('floating-heart');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const size = 0.9 + Math.random() * 1.2;
    const duration = 6 + Math.random() * 8;
    const delay = Math.random() * 4;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: 0;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay + 1) * 1000);
  }

  for (let i = 0; i < 12; i++) spawnHeart();
  setInterval(spawnHeart, 1500);
}

/* ============================================================
   4. GLOWING PARTICLES (Canvas)
   ============================================================ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#F5C97A','#F4A27B','#F0799A','#E8A444','#FAC0D0','#FFDEA0'];

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.2 + Math.random() * 2.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.1 + Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.2 - Math.random() * 0.4,
      life: 0,
      maxLife: 120 + Math.random() * 180,
    };
  }

  for (let i = 0; i < 80; i++) particles.push(createParticle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life++;
      const progress = p.life / p.maxLife;
      const fadeAlpha = progress < 0.2
        ? p.alpha * (progress / 0.2)
        : p.alpha * (1 - (progress - 0.2) / 0.8);

      ctx.save();
      ctx.globalAlpha = Math.max(0, fadeAlpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.r * 3;
      ctx.fill();
      ctx.restore();

      if (p.life >= p.maxLife) particles[i] = createParticle();
    });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ============================================================
   5. SCROLL LINKS (smooth)
   ============================================================ */
document.querySelectorAll('.scroll-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ============================================================
   6. GIFT BOX
   ============================================================ */
const giftBox     = document.getElementById('giftBox');
const giftLid     = document.getElementById('giftLid');
const giftMessage = document.getElementById('giftMessage');
const giftHint    = document.getElementById('giftHint');
const giftSparkles = document.getElementById('giftSparkles');
let giftOpened = false;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;

  giftLid.classList.add('open');
  giftHint.style.opacity = '0';

  // Sparkles
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('div');
    s.classList.add('sparkle');
    const angle = (i / 16) * Math.PI * 2;
    const dist  = 40 + Math.random() * 50;
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    s.style.left = `${45 + Math.random() * 10}%`;
    s.style.top  = `${45 + Math.random() * 10}%`;
    s.style.background = ['#F5C97A','#F0799A','#F4A27B','#FFFFFF'][i % 4];
    giftSparkles.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }

  setTimeout(() => {
    giftMessage.classList.add('visible');
  }, 600);
}

if (giftBox) {
  giftBox.addEventListener('click', openGift);
  giftBox.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') openGift();
  });
}

/* ============================================================
   7. LETTER ENVELOPE
   ============================================================ */
const openLetterBtn = document.getElementById('openLetterBtn');
const letterEnvelope = document.getElementById('letterEnvelope');
const letterCard = document.getElementById('letterCard');

if (openLetterBtn) {
  openLetterBtn.addEventListener('click', () => {
    letterEnvelope.classList.add('open-envelope');
    setTimeout(() => {
      letterEnvelope.style.display = 'none';
      letterCard.classList.remove('hidden');
      letterCard.classList.add('visible');
    }, 700);
  });
}

/* ============================================================
   8. FIREWORKS
   ============================================================ */
const fireworksBtn    = document.getElementById('fireworksBtn');
const fireworksCanvas = document.getElementById('fireworks-canvas');
const fwCtx           = fireworksCanvas.getContext('2d');
let fwW, fwH, rockets = [], fwActive = false;

function resizeFireworks() {
  fwW = fireworksCanvas.width  = window.innerWidth;
  fwH = fireworksCanvas.height = window.innerHeight;
}
resizeFireworks();
window.addEventListener('resize', resizeFireworks);

const fwColors = [
  '#FFD700','#FF69B4','#FFA500','#FF6347','#FF1493',
  '#FFB6C1','#FFF44F','#FF8C00','#DA70D6','#FFFACD',
];

class Particle {
  constructor(x, y, color) {
    this.x = x; this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = 0.012 + Math.random() * 0.018;
    this.radius = 2 + Math.random() * 2.5;
    this.gravity = 0.08;
  }
  update() {
    this.vx *= 0.97;
    this.vy = this.vy * 0.97 + this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.restore();
  }
}

class Rocket {
  constructor() {
    this.x = fwW * 0.15 + Math.random() * fwW * 0.7;
    this.y = fwH;
    this.targetY = fwH * 0.1 + Math.random() * fwH * 0.45;
    this.vy = -12 - Math.random() * 8;
    this.color = fwColors[Math.floor(Math.random() * fwColors.length)];
    this.exploded = false;
    this.particles = [];
    this.trail = [];
  }
  update() {
    if (!this.exploded) {
      this.trail.push({ x: this.x, y: this.y, alpha: 0.6 });
      if (this.trail.length > 12) this.trail.shift();
      this.vy += 0.25;
      this.y += this.vy;
      if (this.vy >= 0 || this.y <= this.targetY) this.explode();
    }
    this.trail.forEach(t => t.alpha -= 0.06);
    this.trail = this.trail.filter(t => t.alpha > 0);
    this.particles.forEach(p => p.update());
    this.particles = this.particles.filter(p => p.alpha > 0);
  }
  explode() {
    this.exploded = true;
    const count = 80 + Math.floor(Math.random() * 60);
    for (let i = 0; i < count; i++) {
      this.particles.push(new Particle(this.x, this.y, this.color));
    }
    // star burst extra ring
    const ring = fwColors[Math.floor(Math.random() * fwColors.length)];
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const p = new Particle(this.x, this.y, ring);
      const speed = 6;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      this.particles.push(p);
    }
  }
  draw(ctx) {
    // trail
    this.trail.forEach(t => {
      ctx.save();
      ctx.globalAlpha = t.alpha;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFD700';
      ctx.shadowColor = '#FFD700';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.restore();
    });
    // rocket body
    if (!this.exploded) {
      ctx.save();
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.restore();
    }
    this.particles.forEach(p => p.draw(ctx));
  }
  get done() {
    return this.exploded && this.particles.length === 0;
  }
}

function fireworkLoop() {
  if (!fwActive) return;
  fwCtx.clearRect(0, 0, fwW, fwH);
  rockets.forEach(r => { r.update(); r.draw(fwCtx); });
  rockets = rockets.filter(r => !r.done);
  requestAnimationFrame(fireworkLoop);
}

let launchInterval = null;
function launchFireworks() {
  if (fwActive) return;
  fwActive = true;
  fireworksBtn.textContent = '🎆 Fireworks!';
  fireworksBtn.disabled = true;

  let launched = 0;
  const totalBursts = 22;
  launchInterval = setInterval(() => {
    rockets.push(new Rocket());
    if (Math.random() > 0.55) rockets.push(new Rocket());
    launched++;
    if (launched >= totalBursts) {
      clearInterval(launchInterval);
      setTimeout(() => {
        fwActive = false;
        fwCtx.clearRect(0, 0, fwW, fwH);
        fireworksBtn.textContent = 'Launch Again 🎆';
        fireworksBtn.disabled = false;
      }, 6000);
    }
  }, 350);
  fireworkLoop();
}

if (fireworksBtn) {
  fireworksBtn.addEventListener('click', launchFireworks);
}

/* ============================================================
   9. MAIN CONTENT INIT
   ============================================================ */
// Keep main hidden until loader done
const main = document.getElementById('main-content');
if (main) main.style.opacity = '0';