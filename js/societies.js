'use strict';

const memberCount = (s) => s.members + (state.memberships.includes(s.id) ? 1 : 0);

function societyCard(s) {
  const joined = state.memberships.includes(s.id);
  return `
    <article class="card" id="soc-${s.id}" tabindex="-1">
      <img src="${art(s.id)}" alt="Illustration for ${s.name}">
      <div class="card-body">
        <h3>${s.name}</h3>
        <p>${s.description}</p>
        <p class="meta">${memberCount(s)} members · Activities:</p>
        <ul class="meta">${s.activities.map((a) => `<li>${a}</li>`).join('')}</ul>
        <div class="actions">
          <button type="button" class="btn ${joined ? 'btn-done' : 'btn-primary'}" data-action="join" data-id="${s.id}">${joined ? '✓ Member' : 'Join Society'}</button>
          ${joined ? `<button type="button" class="btn" data-action="leave" data-id="${s.id}">Leave society</button>` : ''}
        </div>
      </div>
    </article>`;
}

function joinSociety(id) {
  const society = SOCIETIES.find((s) => s.id === id);
  if (!society || !requireLogin()) return;
  if (state.memberships.includes(id)) {
    toast(`You are already a member of the ${society.name}.`, 'bad');
    return;
  }
  state.memberships.push(id);
  saveList('memberships');
  refresh();
  showDialog('Membership confirmed', `Welcome, ${currentUser().name}. You have joined the ${society.name}.`);
}

function leaveSociety(id) {
  state.memberships = state.memberships.filter((x) => x !== id);
  saveList('memberships');
  refresh();
  toast('You have left the society.');
}

Pages.societies = {
  title: 'Societies',
  render() {
    return `
      <div class="intro-split">
        <div><h1>Student societies</h1>
        <p class="page-intro">Join a community that shares your interests. Pick a card on the stack to jump to that society.</p></div>
        ${cardSwap()}
      </div>
      <div class="grid">${SOCIETIES.map(societyCard).join('')}</div>`;
  }
};
