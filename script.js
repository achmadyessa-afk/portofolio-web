// ============ THEME TOGGLE ============
const themeToggle = document.getElementById('theme-toggle');
const toggleLabel = document.getElementById('toggle-label');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  toggleLabel.textContent = theme;
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ============ TERMINAL TYPING EFFECT ============
const typedOutput = document.getElementById('typed-output');
const bioText = 'mahasiswa teknik informatika @ udinus\nbackground: SMK teknik jaringan komputer\nstack: C++, Linux, networking, belajar web dev';

function typeText(el, text, speed = 22) {
  let i = 0;
  el.textContent = '';
  function step() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(step, speed);
    }
  }
  step();
}

typeText(typedOutput, bioText);

// ============ NETWORK MAP: draw connecting lines between nodes ============
const svg = document.getElementById('network-svg');
const grid = document.getElementById('node-grid');
const cards = Array.from(document.querySelectorAll('.node-card'));

function drawNetworkLines() {
  if (!svg || !grid || cards.length < 2) return;

  const gridRect = grid.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${gridRect.width} ${gridRect.height}`);
  svg.innerHTML = '';

  const centers = cards.map(card => {
    const r = card.getBoundingClientRect();
    return {
      x: r.left - gridRect.left + r.width / 2,
      y: r.top - gridRect.top + r.height / 2
    };
  });

  // connect each node to the next one, plus a diagonal link, to look like a small topology
  const connections = [];
  for (let i = 0; i < centers.length - 1; i++) connections.push([i, i + 1]);
  if (centers.length > 2) connections.push([0, centers.length - 1]);

  connections.forEach(([a, b]) => {
    const p1 = centers[a];
    const p2 = centers[b];
    const midX = (p1.x + p2.x) / 2;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${p1.x} ${p1.y} Q ${midX} ${p1.y}, ${midX} ${(p1.y + p2.y) / 2} T ${p2.x} ${p2.y}`);
    svg.appendChild(path);
  });
}

window.addEventListener('load', drawNetworkLines);
window.addEventListener('resize', drawNetworkLines);
themeToggle.addEventListener('click', () => setTimeout(drawNetworkLines, 50));

// ============ MINION EASTER EGG ============
const minionEgg = document.getElementById('minion-egg');
const minionImg = document.getElementById('minion-img');
const minionBubble = document.getElementById('minion-bubble');

const minionMessages = [
  'yeay diklik! 🥰',
  'semangat ngoding! 💪',
  'project di atas keren lho 👆',
  'banana? 🍌'
];

let minionTimeout;

if (minionEgg) {
  minionEgg.addEventListener('click', () => {
    clearTimeout(minionTimeout);

    minionEgg.classList.add('excited');
    minionImg.src = 'assets/minion-wave.png';
    minionBubble.textContent = minionMessages[Math.floor(Math.random() * minionMessages.length)];

    minionTimeout = setTimeout(() => {
      minionEgg.classList.remove('excited');
      minionImg.src = 'assets/minion-peek.png';
    }, 1800);
  });
}

// ============ CLICK ANIMATION ON PROJECT CARDS ============
cards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.remove('pulse');
    // force reflow so the animation can restart on repeated clicks
    void card.offsetWidth;
    card.classList.add('pulse');
  });
});
