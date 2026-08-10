const form = document.getElementById('contact-form');

// Show an error message underneath a field
function showError(field, text) {
  const error = document.createElement('span');
  error.className = 'field-error';
  error.textContent = text;
  field.parentElement.appendChild(error);
  field.setAttribute('aria-invalid', 'true');
}

// Remove any error messages from a previous attempt
function clearErrors() {
  document.querySelectorAll('.field-error').forEach(error => error.remove());
  document.querySelectorAll('[aria-invalid]').forEach(field => {
    field.removeAttribute('aria-invalid');
  });
}

form.addEventListener('submit', event => {
  clearErrors();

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

  if (!valid) {
    event.preventDefault();
  }
});