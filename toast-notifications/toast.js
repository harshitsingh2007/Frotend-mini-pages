const region = document.getElementById('toast-region');
const buttons = document.querySelectorAll('.actions button[data-msg]');

function pushToast(message, variant = 'info') {
  if (!region) return;
  const card = document.createElement('div');
  card.className = 'toast';
  card.dataset.variant = variant;

  const text = document.createElement('span');
  text.textContent = message;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'toast-close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.textContent = '×';
  close.addEventListener('click', () => card.remove());

  card.append(text, close);
  region.append(card);

  window.setTimeout(() => {
    card.remove();
  }, 4000);
}

for (const btn of buttons) {
  btn.addEventListener('click', () => {
    pushToast(btn.dataset.msg || 'Notification', btn.dataset.variant || 'info');
  });
}
