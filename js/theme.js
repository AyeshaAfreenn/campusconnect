/* Light/dark theme with an ink-style circular reveal that starts at the toggle. */
'use strict';

const themeToggle = $('#theme-toggle');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
let themeBusy = false;

const readTheme = () => (readStore(STORE_KEYS.theme, 'dark') === 'light' ? 'light' : 'dark');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
}

/* A wobbly circle as a polygon. Equal point counts let the browser interpolate between sizes. */
function inkShape(x, y, radius, wobble) {
  const points = wobble.map((w, i) => {
    const angle = (i / wobble.length) * Math.PI * 2;
    return `${(x + Math.cos(angle) * radius * w).toFixed(1)}px ${(y + Math.sin(angle) * radius * w).toFixed(1)}px`;
  });
  return `polygon(${points.join(',')})`;
}

async function toggleTheme() {
  if (themeBusy) return;
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  writeStore(STORE_KEYS.theme, next);
  if (calm.matches) { applyTheme(next); return; }

  themeBusy = true;
  const box = themeToggle.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) / 0.82;
  const wobble = Array.from({ length: 72 }, (_, i) => 1 + Math.sin(i * 0.7) * 0.07 + (Math.random() - 0.5) * 0.14);
  const frames = [inkShape(x, y, 0, wobble), inkShape(x, y, reach, wobble)];
  const timing = { duration: 850, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' };
  const root = document.documentElement;

  try {
    if (document.startViewTransition) {
      root.classList.add('theme-switching');
      const transition = document.startViewTransition(() => applyTheme(next));
      await transition.ready;
      root.animate({ clipPath: frames }, { ...timing, pseudoElement: '::view-transition-new(root)' });
      await transition.finished;
    } else {
      // Older browsers: flood the screen with the new background colour, then fade it away.
      const ink = document.createElement('div');
      ink.className = 'ink';
      ink.style.background = next === 'light' ? '#FFF4F9' : '#0B0F2B';
      document.body.append(ink);
      await ink.animate({ clipPath: frames }, timing).finished;
      applyTheme(next);
      await ink.animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' }).finished;
      ink.remove();
    }
  } catch {
    applyTheme(next);
  } finally {
    root.classList.remove('theme-switching');
    themeBusy = false;
  }
}

themeToggle.addEventListener('click', toggleTheme);
applyTheme(readTheme());
