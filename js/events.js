'use strict';

function registerButton(event) {
  const done = state.registrations.includes(event.id);
  return `<button type="button" class="btn ${done ? 'btn-done' : 'btn-primary'}" data-action="register" data-id="${event.id}">${done ? '✓ Registered' : 'Register'}</button>${done ? `<button type="button" class="btn" data-action="cancel" data-id="${event.id}">Cancel registration</button>` : ''}`;
}

function eventCard(event) {
  return `
    <article class="card">
      <img src="${art(event.id)}" alt="Illustration for ${event.title}">
      <div class="card-body">
        <span class="badge">${event.category}</span>
        <h3>${event.title}</h3>
        <p class="meta">${formatDate(event.date)}<br>${event.time}<br>${event.venue}</p>
        <div class="actions">
          ${registerButton(event)}
          <a class="btn" href="#/events/${event.id}">View details</a>
        </div>
      </div>
    </article>`;
}

function registerForEvent(id) {
  const event = EVENTS.find((e) => e.id === id);
  if (!event || !requireLogin()) return;
  if (state.registrations.includes(id)) {
    toast(`You are already registered for ${event.title}.`, 'bad');
    return;
  }
  state.registrations.push(id);
  saveList('registrations');
  refresh();
  showDialog('Registration confirmed', `${currentUser().name}, you are registered for ${event.title} on ${formatDate(event.date)} at ${event.venue}.`);
}

function cancelRegistration(id) {
  state.registrations = state.registrations.filter((x) => x !== id);
  saveList('registrations');
  refresh();
  toast('Registration cancelled.');
}

function renderEventResults() {
  const { query, category, sort } = state.eventFilters;
  const text = query.trim().toLowerCase();
  const results = upcomingEvents()
    .filter((e) => e.title.toLowerCase().includes(text))
    .filter((e) => category === 'All' || e.category === category)
    .sort(byDate(sort));
  $('#event-count').textContent = `${results.length} event${results.length === 1 ? '' : 's'} shown`;
  $('#event-results').innerHTML = results.length
    ? `<div class="grid">${results.map(eventCard).join('')}</div>`
    : emptyState('No events match your search. Try another name or category.');
}

const listItems = (items) => items.map((item) => `<li>${item}</li>`).join('');

function eventDetail(id) {
  const event = EVENTS.find((e) => e.id === id);
  if (!event) return notFound('Event', '#/events');
  const guide = EVENT_GUIDES[id];
  const registered = state.registrations.includes(id);
  return `
    <a href="#/events">&larr; Back to all events</a>
    <article class="card detail">
      <img src="${art(event.id)}" alt="Illustration for ${event.title}">
      <div class="card-body">
        <span class="badge">${event.category}</span>
        <h1>${event.title}</h1>
        <p>${event.description}</p>
        <dl class="info">
          <dt>Date</dt><dd>${formatDate(event.date)}</dd>
          <dt>Time</dt><dd>${event.time}</dd>
          <dt>Venue</dt><dd>${event.venue}</dd>
          <dt>Organiser</dt><dd>${guide.organiser}</dd>
          <dt>Who can join</dt><dd>${guide.eligibility}</dd>
          <dt>Fee</dt><dd>${guide.fee}</dd>
        </dl>
        <h2>What you will do</h2>
        <ul>${listItems(guide.activities)}</ul>
        <h2>How to take part</h2>
        <ol>${listItems([
          registered ? 'You are registered. Check this event on your Dashboard.' : 'Press the <strong>Register</strong> button on this page and check the confirmation.',
          ...guide.prepare
        ])}</ol>
        <h2>What to bring</h2>
        <ul>${listItems(guide.bring)}</ul>
        <h2>Schedule</h2>
        <dl class="info">${guide.schedule.map(([time, item]) => `<dt>${time}</dt><dd>${item}</dd>`).join('')}</dl>
        <div class="actions">${registerButton(event)}<a class="btn" href="#/contact">Ask a question</a></div>
      </div>
    </article>`;
}

Pages.events = {
  title: 'Events',
  render(id) {
    if (id) return eventDetail(id);
    const f = state.eventFilters;
    return `
      <h1>Upcoming events</h1>
      <p class="page-intro">Find something to do and reserve your place.</p>
      <div class="toolbar">
        <div class="field"><label for="event-search">Search by name</label>
          <input type="search" id="event-search" placeholder="e.g. hackathon" value="${escapeHTML(f.query)}"></div>
        <div class="field"><label for="event-category">Category</label>
          <select id="event-category">${options(EVENT_CATEGORIES, f.category)}</select></div>
        <div class="field"><label for="event-sort">Sort by date</label>
          <select id="event-sort">
            <option value="asc"${f.sort === 'asc' ? ' selected' : ''}>Soonest first</option>
            <option value="desc"${f.sort === 'desc' ? ' selected' : ''}>Latest first</option>
          </select></div>
      </div>
      <p class="result-count" id="event-count" aria-live="polite"></p>
      <div id="event-results"></div>`;
  },
  mount(id) {
    if (id) return;
    const bind = (selector, type, key) => $(selector).addEventListener(type, (e) => {
      state.eventFilters[key] = e.target.value;
      savePreferences();
      renderEventResults();
    });
    bind('#event-search', 'input', 'query');
    bind('#event-category', 'change', 'category');
    bind('#event-sort', 'change', 'sort');
    renderEventResults();
  },
  clearFilters() { Object.assign(state.eventFilters, { query: '', category: 'All', sort: 'asc' }); }
};
