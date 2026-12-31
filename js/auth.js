/* Accounts kept in Local Storage. Demo only: there is no server, so this is not real security. */
'use strict';

const USERS_KEY = 'campusconnect.users';
const SESSION_KEY = 'campusconnect.session';

function readUsers() {
  const saved = readStore(USERS_KEY, []);
  return Array.isArray(saved) ? saved.filter((u) => u && u.email) : [];
}

const currentUser = () => readUsers().find((u) => u.email === readStore(SESSION_KEY, null)) || null;

/* Each account has its own registrations and memberships. */
const userKey = (name) => `${STORE_KEYS[name]}.${currentUser()?.email ?? 'guest'}`;

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function requireLogin() {
  if (currentUser()) return true;
  toast('Please log in first.', 'bad');
  location.hash = '#/login';
  return false;
}

function updateAccountNav() {
  const user = currentUser();
  const link = $('#account-link');
  link.href = user ? '#/account' : '#/login';
  link.dataset.nav = user ? 'account' : 'login';
  $('#account-label').textContent = user ? user.name : 'Log in';
}

function signIn(email, greeting) {
  if (!writeStore(SESSION_KEY, email)) return authError('Your browser blocked saving.');
  loadState();
  updateAccountNav();
  toast(greeting);
  location.hash = '#/dashboard';
}

function authError(message) {
  const box = $('#auth-status');
  box.textContent = message;
  box.hidden = false;
}

async function submitAuth(event, isNew) {
  event.preventDefault();
  const data = new FormData(event.target);
  const email = String(data.get('email')).trim().toLowerCase();
  const password = String(data.get('password'));
  if (!EMAIL_PATTERN.test(email)) return authError('Enter a valid email address.');
  if (!crypto.subtle) return authError('Open this site on localhost or HTTPS to use accounts.');
  const users = readUsers();
  const user = users.find((u) => u.email === email);

  if (!isNew) {
    if (!user || user.hash !== await hashPassword(password, user.salt)) return authError('Wrong email or password.');
    return signIn(email, `Welcome back, ${user.name}.`);
  }

  const name = String(data.get('name')).trim();
  if (name.length < 2) return authError('Enter your full name (at least 2 characters).');
  if (password.length < 6) return authError('Password must be at least 6 characters.');
  if (password !== data.get('confirm')) return authError('Passwords do not match.');
  if (user) return authError('An account with this email already exists.');
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16)).join('');
  const hash = await hashPassword(password, salt);
  if (!writeStore(USERS_KEY, [...users, { name, email, salt, hash }])) return authError('Your browser blocked saving.');

  /* The first account keeps anything saved before accounts existed. */
  if (!users.length) {
    ['registrations', 'memberships'].forEach((list) => {
      const old = readStore(STORE_KEYS[list], null);
      if (old && writeStore(`${STORE_KEYS[list]}.${email}`, old)) localStorage.removeItem(STORE_KEYS[list]);
    });
  }
  signIn(email, `Account created. Welcome, ${name}.`);
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  loadState();
  updateAccountNav();
  toast('Logged out.');
  location.hash = '#/home';
}

const authField = (name, label, type, auto) => `
  <div class="field"><label for="auth-${name}">${label}</label>
    <input type="${type}" id="auth-${name}" name="${name}" autocomplete="${auto}" maxlength="120" required></div>`;

function authPage(isNew) {
  return {
    title: isNew ? 'Create account' : 'Log in',
    render: () => `
      <h1>${isNew ? 'Create your account' : 'Log in'}</h1>
      <p class="page-intro">Accounts are saved in this browser only.</p>
      <p class="notice bad" id="auth-status" role="alert" hidden></p>
      <form class="form" id="auth-form" novalidate>
        ${isNew ? authField('name', 'Full name', 'text', 'name') : ''}
        ${authField('email', 'Email address', 'email', 'email')}
        ${authField('password', 'Password', 'password', isNew ? 'new-password' : 'current-password')}
        ${isNew ? authField('confirm', 'Confirm password', 'password', 'new-password') : ''}
        <div class="actions"><button type="submit" class="btn btn-primary">${isNew ? 'Register' : 'Log in'}</button></div>
      </form>
      <p>${isNew ? 'Already have an account? <a href="#/login">Log in</a>' : 'New here? <a href="#/register">Create an account</a>'}</p>`,
    mount: () => $('#auth-form').addEventListener('submit', (e) => submitAuth(e, isNew))
  };
}

Pages.login = authPage(false);
Pages.register = authPage(true);
Pages.account = {
  title: 'Account',
  render() {
    const user = currentUser();
    if (!user) return Pages.login.render();
    return `
      <h1>Your account</h1>
      <div class="panel"><h2>${escapeHTML(user.name)}</h2><p>${escapeHTML(user.email)}</p>
        <button type="button" class="btn" data-action="logout">Log out</button></div>`;
  },
  mount() { if (!currentUser()) Pages.login.mount(); }
};
