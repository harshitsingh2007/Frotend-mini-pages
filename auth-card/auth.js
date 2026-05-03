const form = document.getElementById('signin-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('toggle-password');
const statusEl = document.getElementById('form-status');

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener('click', () => {
    const nextVisible = passwordInput.type === 'password';
    passwordInput.type = nextVisible ? 'text' : 'password';
    togglePasswordBtn.textContent = nextVisible ? 'Hide' : 'Show';
    togglePasswordBtn.setAttribute('aria-pressed', String(nextVisible));
  });
}

if (form && emailInput && passwordInput && statusEl) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';

    if (!emailInput.value.trim() || !emailInput.checkValidity()) {
      statusEl.textContent = 'Enter a valid email address.';
      statusEl.classList.add('is-error');
      emailInput.focus();
      return;
    }

    if (passwordInput.value.length < 8) {
      statusEl.textContent = 'Password must be at least 8 characters.';
      statusEl.classList.add('is-error');
      passwordInput.focus();
      return;
    }

    statusEl.textContent = 'Credentials validated locally.';
    statusEl.classList.add('is-ok');
  });
}
