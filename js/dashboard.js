'use strict';

const linkList = (items, emptyText, href, label) => items.length
  ? `<ul class="list">${items.join('')}</ul>`
  : `<p>${emptyText}</p><a class="btn" href="${href}">${label}</a>`;

Pages.dashboard = {
  title: 'Dashboard',
  mount() { if (!currentUser()) Pages.login.mount(); },
  render() {
    if (!currentUser()) return Pages.login.render();
    const events = EVENTS.filter((e) => state.registrations.includes(e.id)).sort(byDate('asc'))
      .map((e) => `<li><a href="#/events/${e.id}">${e.title}</a><div class="meta">${formatDate(e.date)} · ${e.venue}</div><button type="button" class="btn" data-action="cancel" data-id="${e.id}">Cancel registration</button></li>`);
    const societies = SOCIETIES.filter((s) => state.memberships.includes(s.id))
      .map((s) => `<li><strong>${s.name}</strong><div class="meta">${s.activities.join(' · ')}</div><button type="button" class="btn" data-action="leave" data-id="${s.id}">Leave society</button></li>`);
    const news = latestAnnouncements(3)
      .map((a) => `<li><a href="#/announcements/${a.id}">${a.title}</a><div class="meta">${formatDate(a.date)}</div></li>`);
    const important = ANNOUNCEMENTS.filter((a) => a.important).length;
    return `
      <section class="hero">
        <h1>Welcome back, ${escapeHTML(currentUser().name)}</h1>
        <p>${escapeHTML(currentUser().email)}</p>
      </section>
      <section class="section">
        <h2>Activity summary</h2>
        <div class="stats">
          <div class="stat"><strong id="stat-events" data-count="${events.length}">${events.length}</strong>Registered events</div>
          <div class="stat"><strong id="stat-societies" data-count="${societies.length}">${societies.length}</strong>Joined societies</div>
          <div class="stat"><strong>${important}</strong>Important notices</div>
          <div class="stat"><strong id="stat-messages">${readMessages().length}</strong>Saved messages</div>
        </div>
      </section>
      <section class="section">
        <h2>Quick navigation</h2>
        <div class="actions">
          <a class="btn btn-primary" href="#/events">Browse events</a>
          <a class="btn" href="#/societies">Find societies</a>
          <a class="btn" href="#/announcements">Announcements</a>
          <a class="btn" href="#/facilities">Facilities</a>
          <a class="btn" href="#/contact">Contact support</a>
        </div>
      </section>
      <section class="section grid">
        <div class="panel"><h2>Registered events</h2>${linkList(events, 'You have not registered for any events yet.', '#/events', 'Find an event')}</div>
        <div class="panel"><h2>Joined societies</h2>${linkList(societies, 'You have not joined any societies yet.', '#/societies', 'Explore societies')}</div>
        <div class="panel"><h2>Recent announcements</h2>${linkList(news, 'There are no announcements.', '#/announcements', 'View announcements')}</div>
      </section>`;
  }
};
