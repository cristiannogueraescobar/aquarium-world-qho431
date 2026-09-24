// Contact form. The checks below give the visitor immediate feedback, and the
// message is then sent with fetch so the page does not reload. Every rule is
// applied again on the server, and if JavaScript is unavailable the form is
// simply submitted in the normal way.

const form = document.getElementById('contact-form');
const fields = ['name', 'email', 'subject', 'message'];

// Show an error message underneath a field
function showError(field, text) {
  const error = document.createElement('span');
  error.className = 'field-error';
  error.id = `${field.id}-error`;
  error.textContent = text;
  field.parentElement.appendChild(error);
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', error.id);
}

// Remove any error messages from a previous attempt
function clearErrors() {
  document.querySelectorAll('.field-error, .form-error').forEach(error => error.remove());
  document.querySelectorAll('[aria-invalid]').forEach(field => {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  });
}

// Show a problem that belongs to the whole form rather than one field
function showFormError(text) {
  const message = document.createElement('p');
  message.className = 'form-error';
  message.setAttribute('role', 'alert');
  message.textContent = text;
  form.parentElement.insertBefore(message, form);
}

function validate() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  let valid = true;

  if (name.value.trim().length < 2) {
    showError(name, 'Please tell us your name.');
    valid = false;
  }

  if (!email.value.includes('@') || !email.value.includes('.')) {
    showError(email, 'Please enter a valid email address.');
    valid = false;
  }

  if (subject.value === '') {
    showError(subject, 'Please choose a subject.');
    valid = false;
  }

  if (message.value.trim().length < 10) {
    showError(message, 'Please write at least a few words.');
    valid = false;
  }

  return valid;
}

// Replace the form with a confirmation and move focus to it, so a screen
// reader announces the result instead of leaving the user on a sent form
function showConfirmation(name) {
  const panel = document.createElement('div');
  panel.className = 'contact-confirmation';
  panel.setAttribute('tabindex', '-1');
  panel.innerHTML = `
    <h2>Thanks, ${name}</h2>
    <p>Your message has reached us. We reply to everything within two working
       days, and we will use the email address you gave us.</p>
  `;

  form.replaceWith(panel);
  panel.focus();
}

if (form) {
  form.addEventListener('submit', async event => {
    clearErrors();

    if (!validate()) {
      event.preventDefault();
      return;
    }

    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          // Asking for JSON is what tells the server to skip rendering a page
          'Accept': 'application/json'
        },
        body: new URLSearchParams(new FormData(form))
      });

      const data = await response.json();

      if (response.ok) {
        showConfirmation(data.name);
        return;
      }

      // The server rejected something the browser checks let through
      button.disabled = false;
      button.textContent = 'Send message';

      if (data.errors.form) {
        showFormError(data.errors.form);
      }

      fields.forEach(id => {
        if (data.errors[id]) showError(document.getElementById(id), data.errors[id]);
      });
    } catch (error) {
      // The request never completed, so fall back to a normal submission
      form.submit();
    }
  });
}
