/* Vanilla versions of React Bits / Magic UI style effects, plus Motion entrance animations. */
'use strict';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

/* ---------- Markup ---------- */
function orbit(events) {
  const items = [
    ...events.slice(0, 5).map((e) => [e.id, e.title, e.category, `#/events/${e.id}`]),
    ...SOCIETIES.slice(0, 4).map((s) => [s.id, s.name.replace(' Society', ''), 'Society', '#/societies'])
  ];
  // Alternate events and societies around the ring.
  const mixed = [0, 5, 1, 6, 2, 7, 3, 8, 4].map((i) => items[i]).filter(Boolean);
  return `<div class="orbit" role="group" aria-label="Orbiting events and societies. Drag to spin.">
    <div class="orbit-ring" aria-hidden="true"></div>
    <div class="orbit-core" aria-hidden="true"><img src="assets/icons/logo.svg" alt="" width="64" height="64"><strong>CampusConnect</strong></div>
    ${mixed.map(([key, title, tag, href]) => `<a class="orbit-card" href="${href}" draggable="false"><img src="${art(key)}" alt="" draggable="false"><small>${tag}</small><span>${title}</span></a>`).join('')}
  </div>`;
}

function marquee() {
  const run = EVENT_CATEGORIES.map((c) => `<span>✦ ${c}</span>`).join('');
  return `<div class="marquee" aria-hidden="true"><div>${run.repeat(4)}</div></div>`;
}

function cardSwap() {
  return `<div class="swap">${SOCIETIES.map((s) => `
    <button type="button" class="swap-card" data-target="soc-${s.id}"><img src="${art(s.id)}" alt=""><span>${s.name}</span></button>`).join('')}</div>`;
}

/* ---------- Behaviour ---------- */
function startOrbit(box) {
  const cards = [...box.querySelectorAll('.orbit-card')];
  // Phones get a still layout: two cards, the logo, then two cards.
  if (window.matchMedia('(max-width: 600px)').matches) {
    cards.slice(4).forEach((card) => card.remove());
    box.classList.add('orbit-grid');
    box.setAttribute('aria-label', 'Featured events and societies');
    return;
  }
  const step = (Math.PI * 2) / cards.length;
  let turn = Math.PI / 2, lastX = null, moved = 0, velocity = 0, hover = false, visible = true, previous = performance.now();

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(box);
  const place = () => {
    const rx = Math.max(90, box.clientWidth / 2 - cards[0].offsetWidth / 2 - 8);
    const ry = box.clientHeight / 2 - cards[0].offsetHeight / 2 - 6;
    cards.forEach((card, i) => {
      const a = turn + i * step;
      const depth = (Math.sin(a) + 1) / 2; // 0 at the back, 1 at the front
      card.style.transform = `translate(-50%, -50%) translate(${Math.cos(a) * rx}px, ${Math.sin(a) * ry}px) scale(${0.62 + depth * 0.42})`;
      card.style.zIndex = Math.round(depth * 100) + (depth > 0.5 ? 10 : 0);
      card.style.opacity = 0.55 + depth * 0.45;
    });
  };

  box.addEventListener('pointerdown', (e) => { lastX = e.clientX; moved = 0; velocity = 0; });
  box.addEventListener('pointermove', (e) => {
    if (lastX === null) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    moved += Math.abs(dx);
    if (moved > 6 && !box.hasPointerCapture(e.pointerId)) box.setPointerCapture(e.pointerId);
    turn -= dx * 0.005;
    velocity = -dx * 0.005;
  });
  const release = () => { lastX = null; };
  box.addEventListener('pointerup', release);
  box.addEventListener('pointercancel', release);
  box.addEventListener('pointerleave', () => { if (moved <= 6) release(); hover = false; });
  box.addEventListener('pointerover', (e) => { hover = Boolean(e.target.closest('.orbit-card')); });
  box.addEventListener('click', (e) => { if (moved > 6) e.preventDefault(); moved = 0; }, true);
  // Keyboard users: bring the focused card to the front.
  box.addEventListener('focusin', (e) => {
    const i = cards.indexOf(e.target);
    if (i >= 0 && e.target.matches(':focus-visible')) { turn = Math.PI / 2 - i * step; place(); }
  });

  (function frame(now) {
    if (!box.isConnected) return; // page changed: stop the loop
    const seconds = Math.min(now - previous, 50) / 1000;
    previous = now;
    if (visible) {
      if (lastX === null) {
        turn += velocity;
        velocity *= 0.94;
        if (!still() && !hover && !box.contains(document.activeElement)) turn += seconds * 0.22;
      }
      place();
    }
    requestAnimationFrame(frame);
  })(previous);
}

function startSwap(box) {
  let order = [...box.children];
  let paused = false;
  const layout = () => order.forEach((card, i) => {
    card.style.transform = `translate(${i * 26}px, ${i * -22}px) skewY(4deg)`;
    card.style.zIndex = order.length - i;
    card.style.opacity = i > 3 ? 0 : 1;
    card.style.pointerEvents = i > 3 ? 'none' : 'auto';
  });
  layout();
  box.addEventListener('pointerenter', () => { paused = true; });
  box.addEventListener('pointerleave', () => { paused = false; });
  box.addEventListener('click', (e) => {
    const card = e.target.closest('[data-target]');
    if (!card) return;
    const target = document.getElementById(card.dataset.target);
    target.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'center' });
    target.focus({ preventScroll: true });
  });
  const timer = setInterval(() => {
    if (!box.isConnected) { clearInterval(timer); return; }
    if (paused || still() || box.contains(document.activeElement)) return;
    order.push(order.shift());
    layout();
  }, 2800);
}

function startRotator(el) {
  const words = [...el.children];
  let i = 0;
  words[0].classList.add('on');
  const timer = setInterval(() => {
    if (!el.isConnected) { clearInterval(timer); return; }
    if (still()) return;
    words[i].classList.remove('on');
    i = (i + 1) % words.length;
    words[i].classList.add('on');
  }, 2600);
}

function splitText(heading) {
  const words = heading.textContent.trim().split(' ');
  heading.setAttribute('aria-label', words.join(' '));
  heading.innerHTML = words.map((w, i) => `<span aria-hidden="true" class="word" style="--i:${i}">${w}</span>`).join(' ');
}

const FX = {
  last: null,
  /* Called after each page draw. Entrance effects only run when the page actually changes. */
  enter(route) {
    const fresh = route !== this.last;
    this.last = route;
    const root = $('#app');
    root.querySelectorAll('.orbit').forEach(startOrbit);
    root.querySelectorAll('.swap').forEach(startSwap);
    root.querySelectorAll('.rotator').forEach(startRotator);
    if (!fresh) return;
    root.querySelectorAll('.split-text').forEach(splitText);
    if (still() || !window.Motion) return;

    const { animate, inView } = window.Motion;
    animate(root, { opacity: [0, 1] }, { duration: 0.35 });
    root.querySelectorAll('.card, .panel, .stat, .section-head, .cta').forEach((el, i) => {
      if (el.getBoundingClientRect().top > innerHeight) el.style.opacity = 0;
      inView(el, () => {
        animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.55, delay: (i % 3) * 0.08 })
          .then(() => { el.style.transform = ''; el.style.opacity = ''; }); // hand control back to CSS tilt
      }, { amount: 0.1 });
    });
    root.querySelectorAll('[data-count]').forEach((el) => {
      inView(el, () => {
        animate(0, Number(el.dataset.count), { duration: 1.2, ease: 'easeOut', onUpdate: (v) => { el.textContent = Math.round(v); } });
      });
    });
  }
};

/* Spotlight and tilt on cards. Delegated, so re-rendered search results work too. */
let tilted = null;
function resetTilt() {
  tilted?.style.removeProperty('--rx');
  tilted?.style.removeProperty('--ry');
  tilted = null;
}
document.addEventListener('pointermove', (e) => {
  if (!finePointer.matches || still()) return;
  const card = e.target.closest?.('.card:not(.detail), .panel, .stat');
  if (card !== tilted) resetTilt();
  if (!card) return;
  tilted = card;
  const box = card.getBoundingClientRect();
  const x = e.clientX - box.left, y = e.clientY - box.top;
  card.style.setProperty('--mx', `${x}px`);
  card.style.setProperty('--my', `${y}px`);
  if (card.matches('.card:not(.row):not(.important)')) {
    card.style.setProperty('--rx', `${(0.5 - y / box.height) * 6}deg`);
    card.style.setProperty('--ry', `${(x / box.width - 0.5) * 6}deg`);
  }
}, { passive: true });

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}, { passive: true });
