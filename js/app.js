/* Shared helpers used by every page. */
'use strict';

const Pages = {};
const art = (key) => `assets/images/${key.toLowerCase().replace(/ /g, '-')}.svg`;

const $ = (selector, root = document) => root.querySelector(selector);
const formatDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const escapeHTML = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byDate = (direction) => (a, b) => (direction === 'asc' ? a.date - b.date : b.date - a.date);
const startOfToday = () => new Date(new Date().setHours(0, 0, 0, 0));
const upcomingEvents = () => EVENTS.filter((e) => e.date >= startOfToday()).sort(byDate('asc'));

const options = (values, selected) => ['All', ...values]
  .map((v) => `<option value="${v}"${v === selected ? ' selected' : ''}>${v === 'All' ? 'All categories' : v}</option>`)
  .join('');

const emptyState = (message) => `
  <div class="empty">
    <h3>No results found</h3>
    <p>${message}</p>
    <button type="button" class="btn" data-action="clear-filters">Clear filters</button>
  </div>`;

const notFound = (label, href) => `
  <h1>${label} not found</h1>
  <p>The page you asked for does not exist.</p>
  <a class="btn btn-primary" href="${href}">Go back</a>`;

function toast(message, type = 'good') {
  const el = document.createElement('div');
  el.className = `toast${type === 'bad' ? ' bad' : ''}`;
  el.textContent = message;
  $('#toasts').append(el);
  setTimeout(() => el.remove(), 3500);
}

function confirmAction(title, message, yesLabel) {
  const box = $('#confirm');
  $('#confirm-title').textContent = title;
  $('#confirm-message').textContent = message;
  $('#confirm-yes').textContent = yesLabel;
  box.returnValue = '';
  box.showModal();
  return new Promise((resolve) => box.addEventListener('close', () => resolve(box.returnValue === 'yes'), { once: true }));
}

function showDialog(title, message) {
  $('#dialog-title').textContent = title;
  $('#dialog-message').textContent = message;
  $('#dialog').showModal();
}
