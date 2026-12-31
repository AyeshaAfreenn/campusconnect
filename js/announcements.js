'use strict';

const newsBadges = (a) => `<div><span class="badge">${a.category}</span>${a.important ? '<span class="badge badge-important">Important</span>' : ''}</div>`;

function announcementCard(a) {
  return `
    <article class="card${a.important ? ' important' : ''}">
      <div class="card-body">
        ${newsBadges(a)}
        <h3>${a.title}</h3>
        <p class="meta">Published ${formatDate(a.date)}</p>
        <p>${a.summary}</p>
        <div class="actions"><a class="btn" href="#/announcements/${a.id}">Read more</a></div>
      </div>
    </article>`;
}

const latestAnnouncements = (count) => [...ANNOUNCEMENTS].sort(byDate('desc')).slice(0, count);

function renderNewsResults() {
  const { query, category, importantOnly } = state.newsFilters;
  const text = query.trim().toLowerCase();
  const results = latestAnnouncements(ANNOUNCEMENTS.length)
    .filter((a) => `${a.title} ${a.summary} ${a.body}`.toLowerCase().includes(text))
    .filter((a) => category === 'All' || a.category === category)
    .filter((a) => !importantOnly || a.important);
  $('#news-count').textContent = `${results.length} announcement${results.length === 1 ? '' : 's'} shown`;
  $('#news-results').innerHTML = results.length
    ? `<div class="rows">${results.map(announcementCard).join('')}</div>`
    : emptyState('No announcements match your search or filters.');
}

function announcementDetail(id) {
  const a = ANNOUNCEMENTS.find((item) => item.id === id);
  if (!a) return notFound('Announcement', '#/announcements');
  return `
    <a href="#/announcements">&larr; Back to all announcements</a>
    <article class="card detail${a.important ? ' important' : ''}">
      <div class="card-body">
        ${newsBadges(a)}
        <h1>${a.title}</h1>
        <p class="meta">Published ${formatDate(a.date)}</p>
        <p>${a.body}</p>
      </div>
    </article>`;
}

Pages.announcements = {
  title: 'Announcements',
  render(id) {
    if (id) return announcementDetail(id);
    const f = state.newsFilters;
    const categories = [...new Set(ANNOUNCEMENTS.map((a) => a.category))];
    return `
      <h1>Announcements</h1>
      <p class="page-intro">Official university news and notices.</p>
      <div class="toolbar">
        <div class="field"><label for="news-search">Search announcements</label>
          <input type="search" id="news-search" placeholder="e.g. library" value="${escapeHTML(f.query)}"></div>
        <div class="field"><label for="news-category">Category</label>
          <select id="news-category">${options(categories, f.category)}</select></div>
        <label class="check"><input type="checkbox" id="news-important"${f.importantOnly ? ' checked' : ''}> Important only</label>
      </div>
      <p class="result-count" id="news-count" aria-live="polite"></p>
      <div id="news-results"></div>`;
  },
  mount(id) {
    if (id) return;
    const bind = (selector, type, key, prop = 'value') => $(selector).addEventListener(type, (e) => {
      state.newsFilters[key] = e.target[prop];
      savePreferences();
      renderNewsResults();
    });
    bind('#news-search', 'input', 'query');
    bind('#news-category', 'change', 'category');
    bind('#news-important', 'change', 'importantOnly', 'checked');
    renderNewsResults();
  },
  clearFilters() { Object.assign(state.newsFilters, { query: '', category: 'All', importantOnly: false }); }
};
