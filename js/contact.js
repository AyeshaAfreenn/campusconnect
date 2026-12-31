'use strict';

const CONTACT_FIELDS = [
  { name: 'fullName', label: 'Full name', type: 'text', auto: 'name', max: 80, min: 2 },
  { name: 'email', label: 'Email address', type: 'email', auto: 'email', max: 120 },
  { name: 'subject', label: 'Subject', type: 'text', auto: 'off', max: 120, min: 3 },
  { name: 'message', label: 'Message', type: 'textarea', auto: 'off', max: 1000, min: 10 }
];
const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

function validateField(field) {
  const input = $(`#${field.name}`);
  const value = input.value.trim();
  let error = '';
  if (!value) error = `${field.label} is required.`;
  else if (field.type === 'email' && !EMAIL_PATTERN.test(value)) error = 'Enter a valid email address, such as name@example.com.';
  else if (field.min && value.length < field.min) error = `${field.label} must be at least ${field.min} characters.`;
  $(`#${field.name}-error`).textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
}

function showFormStatus(message, ok) {
  const status = $('#form-status');
  status.textContent = message;
  status.className = `notice${ok ? '' : ' bad'}`;
  status.hidden = false;
}

function submitContact(event) {
  event.preventDefault();
  const invalid = CONTACT_FIELDS.filter((f) => !validateField(f));
  if (invalid.length) {
    showFormStatus('Please correct the highlighted fields and try again.', false);
    $(`#${invalid[0].name}`).focus();
    return;
  }
  const entry = Object.fromEntries(CONTACT_FIELDS.map((f) => [f.name, $(`#${f.name}`).value.trim()]));
  if (!saveMessage({ ...entry, sentAt: new Date().toISOString() })) {
    showFormStatus('Your message could not be saved in this browser. Your text is still in the form.', false);
    return;
  }
  event.target.reset();
  event.target.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  showFormStatus(`Thank you, ${entry.fullName}. Your message has been saved on this device.`, true);
  toast('Message saved.');
}

Pages.contact = {
  title: 'Contact',
  render() {
    const fields = CONTACT_FIELDS.map((f) => `
      <div class="field">
        <label for="${f.name}">${f.label} *</label>
        ${f.type === 'textarea'
          ? `<textarea id="${f.name}" name="${f.name}" rows="6" maxlength="${f.max}" aria-describedby="${f.name}-error"></textarea>`
          : `<input type="${f.type}" id="${f.name}" name="${f.name}" autocomplete="${f.auto}" maxlength="${f.max}" aria-describedby="${f.name}-error">`}
        <span class="error" id="${f.name}-error"></span>
      </div>`).join('');
    return `
      <h1>Contact us</h1>
      <p class="page-intro">Questions about events, societies or campus services? Write to us. All fields are required.</p>
      <div class="contact-layout"><div>
      <p class="notice" id="form-status" role="status" hidden></p>
      <form class="form" id="contact-form" novalidate>
        ${fields}
        <div class="actions"><button type="submit" class="btn btn-primary">Submit</button></div>
      </form></div>
      <aside class="panel">
        <h2>Student Centre</h2>
        <dl class="info">
          <dt>Office</dt><dd>Ground floor, help desk</dd>
          <dt>Hours</dt><dd>Mon–Fri, 9:00 am – 5:00 pm</dd>
          <dt>Email</dt><dd><a href="mailto:hello@northbridge.example">hello@northbridge.example</a></dd>
        </dl>
      </aside></div>`;
  },
  mount() {
    $('#contact-form').addEventListener('submit', submitContact);
    CONTACT_FIELDS.forEach((f) => $(`#${f.name}`).addEventListener('input', () => {
      if ($(`#${f.name}`).getAttribute('aria-invalid') === 'true') validateField(f);
    }));
  }
};
