/* Hash router, global click handling, mobile menu and back-to-top. */
'use strict';

const app = $('#app');
const navToggle = $('#nav-toggle');
const mainNav = $('#main-nav');
const sidebar = $('#sidebar');
const scrim = $('#scrim');
const backToTop = $('#back-to-top');

function currentRoute() {
  const [page = '', id] = location.hash.replace(/^#\/?/, '').split('/');
  return { page: page || 'home', id };
}

function draw() {
  const { page, id } = currentRoute();
  const view = Object.prototype.hasOwnProperty.call(Pages, page) ? Pages[page] : null;
  app.innerHTML = view ? view.render(id) : notFound('Page', '#/home');
  view?.mount?.(id);
  FX.enter(`${page}/${id ?? ''}`);
  document.title = `${view ? view.title : 'Page not found'} | CampusConnect`;
  mainNav.querySelectorAll('a').forEach((link) => {
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

/* Redraw after a registration or join without losing scroll position or keyboard focus. */
function refresh() {
  const { action, id } = document.activeElement?.dataset ?? {};
  const y = window.scrollY;
  draw();
  window.scrollTo(0, y);
  if (action) $(`[data-action="${action}"][data-id="${id}"]`, app)?.focus({ preventScroll: true });
}

function setMenu(open) {
  sidebar.classList.toggle('open', open);
  scrim.hidden = !open;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.textContent = open ? 'Close' : 'Menu';
}

function onRouteChange() {
  setMenu(false);
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  draw();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

const actions = {
  register: (el) => registerForEvent(el.dataset.id),
  join: (el) => joinSociety(el.dataset.id),
  cancel: async (el) => {
    const { title } = EVENTS.find((e) => e.id === el.dataset.id);
    if (await confirmAction('Cancel registration?', `You will lose your place at ${title}.`, 'Yes, cancel it')) cancelRegistration(el.dataset.id);
  },
  leave: async (el) => {
    const { name } = SOCIETIES.find((s) => s.id === el.dataset.id);
    if (await confirmAction('Leave society?', `You will no longer be a member of the ${name}.`, 'Yes, leave')) leaveSociety(el.dataset.id);
  },
  'clear-filters': () => { Pages[currentRoute().page].clearFilters(); savePreferences(); draw(); }
};

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (el) actions[el.dataset.action]?.(el);
});

navToggle.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
sidebar.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
scrim.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) { setMenu(false); navToggle.focus(); }
});

$('#dialog-close').addEventListener('click', () => $('#dialog').close());
$('#dialog-link').addEventListener('click', () => $('#dialog').close());
$('#skip-link').addEventListener('click', () => app.focus());
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => { backToTop.hidden = window.scrollY < 300; }, { passive: true });
window.addEventListener('hashchange', onRouteChange);

/* Stay in step with changes made in another tab. */
window.addEventListener('storage', () => {
  loadState();
  applyTheme(readTheme());
  if (currentRoute().page !== 'contact') refresh(); // never wipe a half-typed form
});

$('#year').textContent = new Date().getFullYear();
draw();

/* Close and reopen the sidebar. */
$('#side-close').addEventListener('click', () => {
  if (window.innerWidth > 900) {
    document.body.classList.add('nav-closed');
    $('#side-open').focus();
  } else {
    setMenu(false);
    navToggle.focus();
  }
});
$('#side-open').addEventListener('click', () => {
  document.body.classList.remove('nav-closed');
  $('#side-close').focus();
});
