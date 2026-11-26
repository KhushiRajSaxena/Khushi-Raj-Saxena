const EMAIL = 'khushivishishtsaxena12@gmail.com';
const toast = document.getElementById('toast');
let timer;

async function copyEmail(btn) {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    const t = document.createElement('textarea');
    t.value = EMAIL; document.body.appendChild(t); t.select();
    document.execCommand('copy'); t.remove();
  }
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 1800);
  const orig = btn.textContent;
  btn.textContent = 'Copied!';
  setTimeout(() => (btn.textContent = orig), 1800);
}

document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copyEmail(b)));
// Whole project card opens the project (uses the card's arrow link)
document.querySelectorAll('.pcard').forEach(card => {
  const link = card.querySelector('.arrow-btn');
  if (!link) return;
  card.addEventListener('click', e => { if (!e.target.closest('a')) window.open(link.href, '_blank', 'noopener'); });
});

document.getElementById('year').textContent = new Date().getFullYear();

/* Scroll choreography */
const nav = document.getElementById('nav');
const hero = document.getElementById('hero');
const reveal = document.getElementById('reveal');
const dark = document.getElementById('dark');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
let ticking = false;

function update() {
  const vh = innerHeight;

  // 1. Nav collapses to a centred pill after a small scroll
  nav.classList.toggle('compact', scrollY > 40);

  // 2. Hero scales to 0.86 and fades as the first screen scrolls away
  const p = clamp(scrollY / vh);
  hero.style.opacity = 1 - p;
  hero.style.transform = `scale(${1 - 0.14 * p})`;
  hero.style.visibility = p >= 1 ? 'hidden' : 'visible';

  // 3. Black circle grows from bottom-centre as the dark zone enters
  const r = clamp((vh - dark.getBoundingClientRect().top) / (vh * 0.6));
  reveal.style.clipPath = `circle(${(r * Math.hypot(innerWidth / 2, vh)).toFixed(1)}px at 50% 100%)`;

  ticking = false;
}

addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
addEventListener('resize', update);
update();
