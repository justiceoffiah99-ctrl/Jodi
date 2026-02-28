'use strict';

const form      = document.getElementById('contactForm');
const status    = document.getElementById('formStatus');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput  = document.getElementById('message');

function showError(input, errorId, msg) {
  input.classList.add('invalid');
  document.getElementById(errorId).textContent = msg;
}

function clearError(input, errorId) {
  input.classList.remove('invalid');
  document.getElementById(errorId).textContent = '';
}

function validate() {
  let valid = true;

  if (!nameInput.value.trim()) {
    showError(nameInput, 'nameError', 'Please enter your name.');
    valid = false;
  } else {
    clearError(nameInput, 'nameError');
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    showError(emailInput, 'emailError', 'Please enter your email address.');
    valid = false;
  } else if (!emailRe.test(emailInput.value.trim())) {
    showError(emailInput, 'emailError', 'Please enter a valid email address.');
    valid = false;
  } else {
    clearError(emailInput, 'emailError');
  }

  if (!msgInput.value.trim()) {
    showError(msgInput, 'messageError', 'Please enter a message.');
    valid = false;
  } else {
    clearError(msgInput, 'messageError');
  }

  return valid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = '';
  status.className = 'form-status';

  if (!validate()) return;

  const btn = form.querySelector('.btn');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    // Replace the URL below with your real form endpoint (e.g. Formspree, Netlify Forms, etc.)
    // For now this simulates a successful submission.
    await new Promise((resolve) => setTimeout(resolve, 800));

    status.textContent = 'Message sent — I\'ll be in touch soon!';
    status.classList.add('success');
    form.reset();
    [nameInput, emailInput, msgInput].forEach((el) => el.classList.remove('invalid'));
  } catch {
    status.textContent = 'Something went wrong. Please try again or email me directly.';
    status.classList.add('error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send message';
  }
});

// Clear errors on input
[nameInput, emailInput, msgInput].forEach((input) => {
  input.addEventListener('input', () => {
    input.classList.remove('invalid');
    const errorId = input.id + 'Error';
    const el = document.getElementById(errorId);
    if (el) el.textContent = '';
  });
});
