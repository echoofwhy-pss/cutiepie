/* ============================================
   UTILITIES
============================================ */
const rand = (min, max) => Math.random() * (max - min) + min;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================
   CURSOR HEART
============================================ */
const cursorHeart = document.getElementById('cursor-heart');
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorHeart.style.left = e.clientX + 'px';
    cursorHeart.style.top = e.clientY + 'px';
  });
  document.addEventListener('mousedown', () => {
    cursorHeart.style.transform = 'translate(-50%,-50%) scale(1.6)';
    setTimeout(() => { cursorHeart.style.transform = 'translate(-50%,-50%) scale(1)'; }, 200);
  });
} else {
  cursorHeart.style.display = 'none';
}

/* ============================================
   PARTICLES + PETALS (ambient background)
============================================ */
function spawnParticles() {
  const container = document.getElementById('particles');
  const count = prefersReducedMotion ? 8 : 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = rand(2, 5);
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = rand(0, 100) + 'vw';
    p.style.bottom = rand(-20, 0) + 'vh';
    p.style.animationDuration = rand(14, 26) + 's';
    p.style.animationDelay = rand(0, 20) + 's';
    container.appendChild(p);
  }
}

function spawnPetals() {
  const container = document.getElementById('petals');
  const glyphs = ['✿', '❀', '🌸'];
  const count = prefersReducedMotion ? 5 : 14;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = glyphs[Math.floor(rand(0, glyphs.length))];
    p.style.left = rand(0, 100) + 'vw';
    p.style.fontSize = rand(12, 20) + 'px';
    p.style.animationDuration = rand(16, 30) + 's';
    p.style.animationDelay = rand(0, 24) + 's';
    container.appendChild(p);
  }
}
spawnParticles();
spawnPetals();

/* ============================================
   STARFIELD (canvas)
============================================ */
function initStarfield(canvasId, density = 0.00012) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
    const count = Math.floor(canvas.width * canvas.height * density);
    stars = Array.from({ length: count }, () => ({
      x: rand(0, canvas.width),
      y: rand(0, canvas.height),
      r: rand(0.5, 1.8),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.4, 1.2)
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    t += 0.01;
    stars.forEach(s => {
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${twinkle})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}
initStarfield('starfield', 0.00015);
initStarfield('finaleStars', 0.00025);

/* ============================================
   FINALE FLOATING HEARTS
============================================ */
function spawnFinaleHearts() {
  const container = document.getElementById('finaleHearts');
  const count = prefersReducedMotion ? 6 : 16;
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.className = 'finale-heart';
    h.textContent = '💗';
    h.style.left = rand(0, 100) + 'vw';
    h.style.fontSize = rand(10, 18) + 'px';
    h.style.animationDuration = rand(10, 20) + 's';
    h.style.animationDelay = rand(0, 16) + 's';
    container.appendChild(h);
  }
}
spawnFinaleHearts();

/* ============================================
   TYPEWRITER
============================================ */
function typeLines(el, lines, opts = {}) {
  const { speed = 42, pause = 900, onDone = () => {} } = opts;
  el.innerHTML = '<span class="type-text"></span><span class="cursor-blink">&nbsp;</span>';
  const textSpan = el.querySelector('.type-text');
  let lineIndex = 0;

  function typeOneLine() {
    if (lineIndex >= lines.length) { onDone(); return; }
    const line = lines[lineIndex];
    const wrap = document.createElement('div');
    textSpan.appendChild(wrap);
    let charIndex = 0;

    function typeChar() {
      if (charIndex < line.length) {
        wrap.textContent += line.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, speed);
      } else {
        lineIndex++;
        setTimeout(typeOneLine, pause);
      }
    }
    typeChar();
  }
  typeOneLine();
}

const heroLines = [
  'Hi, my love.',
  "This isn't just a website.",
  "It's every little piece of my heart,",
  'written only for you.'
];
typeLines(document.getElementById('heroType'), heroLines, { speed: 45, pause: 800 });

/* ============================================
   OPEN MY HEART BUTTON — ripple + smooth scroll
============================================ */
const openHeartBtn = document.getElementById('openHeart');
openHeartBtn.addEventListener('click', (e) => {
  const rect = openHeartBtn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  openHeartBtn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);

  document.getElementById('section-1').scrollIntoView({ behavior: 'smooth' });
});

/* ============================================
   SCROLL PROGRESS + FADE-IN OBSERVER
============================================ */
const progressFill = document.getElementById('progressFill');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressFill.style.width = pct + '%';
});

const fadeEls = document.querySelectorAll('.fade-el');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 40);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
fadeEls.forEach(el => fadeObserver.observe(el));

/* ============================================
   PARALLAX ON AURORA (mouse move, desktop only)
============================================ */
if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
  const auroras = document.querySelectorAll('.aurora');
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    auroras.forEach((a, i) => {
      a.style.transform = `translate(${x * (i + 1) * 0.4}px, ${y * (i + 1) * 0.4}px)`;
    });
  });
}

/* ============================================
   POLAROID FLIP
============================================ */
document.querySelectorAll('.polaroid').forEach(p => {
  p.addEventListener('click', () => p.classList.toggle('flipped'));
});

/* ============================================
   ENVELOPE / LETTER OPEN + CLOSE
============================================ */
const envelope = document.getElementById('envelope');
const envelopeSeal = document.getElementById('envelopeSeal');
const letterModal = document.getElementById('letterModal');
const letterClose = document.getElementById('letterClose');
const letterBackdrop = document.getElementById('letterBackdrop');

function openLetter() {
  envelope.classList.add('open');
  setTimeout(() => {
    letterModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }, 500);
}

function closeLetter() {
  letterModal.classList.remove('show');
  document.body.style.overflow = '';
  setTimeout(() => envelope.classList.remove('open'), 400);
}

envelopeSeal.addEventListener('click', openLetter);
letterClose.addEventListener('click', closeLetter);
letterBackdrop.addEventListener('click', closeLetter);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && letterModal.classList.contains('show')) closeLetter();
});

/* ============================================
   WILL YOU LEAVE ME — runaway Yes button
============================================ */
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const arena = document.getElementById('buttonArena');
const revealAnswer = document.getElementById('revealAnswer');
let yesEscapes = 0;
const maxEscapes = 5;

function moveYesButton() {
  const arenaRect = arena.getBoundingClientRect();
  const btnRect = btnYes.getBoundingClientRect();
  const maxX = arenaRect.width - btnRect.width - 10;
  const maxY = arenaRect.height - btnRect.height - 10;
  const newX = rand(0, Math.max(maxX, 10));
  const newY = rand(0, Math.max(maxY, 10));
  btnYes.style.left = newX + 'px';
  btnYes.style.top = newY + 'px';
}

// initial placement
window.addEventListener('load', () => {
  const arenaRect = arena.getBoundingClientRect();
  btnYes.style.position = 'absolute';
  btnYes.style.left = (arenaRect.width / 2 + 70) + 'px';
  btnYes.style.top = '48px';
});

btnYes.addEventListener('mouseenter', escapeYes);
btnYes.addEventListener('click', escapeYes);
btnYes.addEventListener('touchstart', (e) => { e.preventDefault(); escapeYes(); }, { passive: false });

function escapeYes() {
  yesEscapes++;
  if (yesEscapes >= maxEscapes) {
    btnYes.style.display = 'none';
    revealAnswer.classList.add('show');
  } else {
    moveYesButton();
  }
}

btnNo.addEventListener('click', () => {
  revealAnswer.classList.add('show');
  btnYes.style.display = 'none';
});

/* ============================================
   HIDDEN HEART SECRETS
============================================ */
const secretMessages = [
  'I still blush because of you.',
  'You make ordinary days magical.',
  "You'll always be my favorite notification.",
  'You are loved more than your mind lets you believe.',
  'Every little thing about you feels like home.',
  "I smile at my phone like an idiot when it's you."
];

function scatterSecretHearts() {
  const sections = document.querySelectorAll('.page');
  let msgIndex = 0;
  sections.forEach((section) => {
    const heartsInSection = Math.random() > 0.4 ? 1 : 0;
    for (let i = 0; i < heartsInSection + 1; i++) {
      const heart = document.createElement('div');
      heart.className = 'secret-heart';
      heart.textContent = '🤍';
      heart.style.top = rand(8, 92) + '%';
      heart.style.left = rand(4, 92) + '%';
      heart.style.animationDelay = rand(0, 3) + 's';
      const message = secretMessages[msgIndex % secretMessages.length];
      msgIndex++;
      heart.addEventListener('click', () => showSecretNote(message));
      section.style.position = 'relative';
      section.appendChild(heart);
    }
  });
}
scatterSecretHearts();

const secretNote = document.getElementById('secretNote');
const secretNoteText = document.getElementById('secretNoteText');
let secretTimeout;
function showSecretNote(message) {
  secretNoteText.textContent = message;
  secretNote.classList.add('show');
  clearTimeout(secretTimeout);
  secretTimeout = setTimeout(() => secretNote.classList.remove('show'), 3200);
}

/* ============================================
   MUSIC TOGGLE
============================================ */
const musicToggle = document.getElementById('music-toggle');
const bgAudio = document.getElementById('bg-audio');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    bgAudio.pause();
    musicToggle.classList.remove('playing');
    musicToggle.querySelector('.music-icon').textContent = '♪';
  } else {
    bgAudio.play().catch(() => {});
    musicToggle.classList.add('playing');
    musicToggle.querySelector('.music-icon').textContent = '❚❚';
  }
  isPlaying = !isPlaying;
});

// try gentle autoplay (muted-first fallback pattern), but respect browser policy silently
bgAudio.volume = 0.35;

/* ============================================
   FINALE TYPEWRITER (triggered on scroll into view)
============================================ */
const finaleLines = [
  'If life ever feels too loud...',
  'come back here.',
  'Read every page again.',
  "You'll find the same answer",
  'hidden between every sentence.',
  'I still choose you.',
  'Always.'
];

let finaleTyped = false;
const finaleSection = document.getElementById('finale');
const finaleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !finaleTyped) {
      finaleTyped = true;
      typeLines(document.getElementById('finaleType'), finaleLines, {
        speed: 48,
        pause: 750,
        onDone: () => {
          document.querySelector('.signature-line').classList.add('show');
        }
      });
    }
  });
}, { threshold: 0.3 });
finaleObserver.observe(finaleSection);
