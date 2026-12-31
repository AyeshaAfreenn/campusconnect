/* Local Storage persistence. Bad or missing data falls back to defaults. */
'use strict';

const STORE_KEYS = {
  registrations: 'campusconnect.registrations',
  memberships: 'campusconnect.memberships',
  messages: 'campusconnect.messages',
  preferences: 'campusconnect.preferences',
  theme: 'campusconnect.theme'
};

function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* Keep only known ids, without duplicates. */
function readIds(key, items) {
  const saved = readStore(key, []);
  return Array.isArray(saved) ? [...new Set(saved)].filter((id) => items.some((i) => i.id === id)) : [];
}

const readMessages = () => {
  const saved = readStore(STORE_KEYS.messages, []);
  return Array.isArray(saved) ? saved.filter((m) => m && typeof m === 'object') : [];
};

function loadState() {
  state.registrations = readIds(STORE_KEYS.registrations, EVENTS);
  state.memberships = readIds(STORE_KEYS.memberships, SOCIETIES);

  const prefs = readStore(STORE_KEYS.preferences, {});
  state.eventFilters.category = EVENT_CATEGORIES.includes(prefs.eventCategory) ? prefs.eventCategory : 'All';
  state.eventFilters.sort = prefs.eventSort === 'desc' ? 'desc' : 'asc';
  state.newsFilters.category = ANNOUNCEMENTS.some((a) => a.category === prefs.newsCategory) ? prefs.newsCategory : 'All';
  state.newsFilters.importantOnly = prefs.importantOnly === true;
}

/* Saves one list and warns if the browser refuses. */
function saveList(name) {
  if (!writeStore(STORE_KEYS[name], state[name])) {
    toast('Your browser blocked saving. This change will be lost on reload.', 'bad');
  }
}

const savePreferences = () => writeStore(STORE_KEYS.preferences, {
  eventCategory: state.eventFilters.category,
  eventSort: state.eventFilters.sort,
  newsCategory: state.newsFilters.category,
  importantOnly: state.newsFilters.importantOnly
});

const saveMessage = (message) => writeStore(STORE_KEYS.messages, [...readMessages(), message]);

loadState();
