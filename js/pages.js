/* Home and Facilities pages. */
'use strict';

const HIGHLIGHTS = FACILITIES.filter((f) => ['Library', 'Sports Complex', 'Computer Labs'].includes(f.name));

const sectionHead = (title, href, label) => `
  <div class="section-head"><h2>${title}</h2><a href="${href}">${label} &rarr;</a></div>`;

const previewList = (items) => `<ul class="list">${items
  .map(([title, note, href]) => `<li><a href="${href}">${title}</a><div class="meta">${note}</div></li>`)
  .join('')}</ul>`;

Pages.home = {
  title: 'Home',
  render() {
    const events = upcomingEvents();
    const popular = [...SOCIETIES].sort((a, b) => b.members - a.members).slice(0, 3);
    const stats = [
      [events.length, 'Upcoming events'],
      [SOCIETIES.length, 'Student societies'],
      [SOCIETIES.reduce((sum, s) => sum + memberCount(s), 0), 'Society memberships'],
      [FACILITIES.length, 'Campus facilities']
    ];
    return `
      <section class="hero hero-home">
        <span class="badge">Northbridge University</span>
        <h1 class="split-text">Your whole university life, connected.</h1>
        <p class="rotator-line">One place to <span class="rotator" aria-hidden="true"><b>discover events.</b><b>join societies.</b><b>stay informed.</b></span><span class="sr">discover events, join societies and stay informed.</span></p>
        <p>Discover events, join societies, read announcements and explore the Northbridge campus from one place.</p>
        <div class="actions">
          <a class="btn btn-primary shimmer" href="#/events">Explore Events</a>
          <a class="btn" href="#/societies">Join Community</a>
        </div>
        ${orbit(events)}
      </section>
      ${marquee()}
      <section class="section">
        ${sectionHead('Featured events', '#/events', 'All events')}
        <div class="grid">${events.filter((e) => e.featured).map(eventCard).join('')}</div>
      </section>
      <section class="section split">
        <div class="panel">
          ${sectionHead('Latest announcements', '#/announcements', 'All')}
          ${previewList(latestAnnouncements(3).map((a) => [a.title, formatDate(a.date), `#/announcements/${a.id}`]))}
        </div>
        <div class="panel">
          ${sectionHead('Popular societies', '#/societies', 'All')}
          ${previewList(popular.map((s) => [s.name, `${memberCount(s)} members`, '#/societies']))}
        </div>
        <div class="panel">
          ${sectionHead('Campus highlights', '#/facilities', 'All')}
          ${previewList(HIGHLIGHTS.map((h) => [h.name, h.description, '#/facilities']))}
        </div>
      </section>
      <section class="section">
        <h2>CampusConnect in numbers</h2>
        <div class="stats">${stats.map(([n, label]) => `<div class="stat"><strong data-count="${n}">${n}</strong>${label}</div>`).join('')}</div>
      </section>
      <section class="section cta beam">
        <div class="meteors" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <h2>Make this semester count</h2>
        <p>See everything you have signed up for in one dashboard.</p>
        <a class="btn btn-primary" href="#/dashboard">Open my dashboard</a>
      </section>`;
  }
};

function facilityCard(f) {
  return `
    <article class="card row">
      <img src="${art(f.name)}" alt="Illustration for ${f.name}">
      <div class="card-body">
        <h3>${f.name}</h3>
        <p>${f.description}</p>
        <dl class="info meta">${Object.entries(f.details).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      </div>
    </article>`;
}

Pages.facilities = {
  title: 'Facilities',
  render() {
    return `
      <h1>Campus facilities</h1>
      <p class="page-intro">Where to study, eat, train and relax.</p>
      <div class="rows">${FACILITIES.map(facilityCard).join('')}</div>`;
  }
};
