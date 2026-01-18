const buttons = Array.from(document.querySelectorAll('.interval-btn'));
const prices = Array.from(document.querySelectorAll('.price'));

for (const button of buttons) {
  button.addEventListener('click', () => {
    const interval = button.dataset.interval;
    if (!interval) return;

    for (const btn of buttons) {
      const active = btn === button;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }

    for (const priceEl of prices) {
      const value = priceEl.dataset[interval];
      const amountEl = priceEl.querySelector('.amount');
      if (amountEl && value !== undefined) {
        amountEl.textContent = `$${value}`;
      }
    }
  });
}
