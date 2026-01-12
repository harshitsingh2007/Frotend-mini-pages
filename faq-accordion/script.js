const accordion = document.getElementById('faq-list');
const toggleAllBtn = document.getElementById('toggle-all');

if (accordion && toggleAllBtn) {
  const items = () => Array.from(accordion.querySelectorAll('details'));

  const syncButtonState = () => {
    const allOpen = items().every((item) => item.open);
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    toggleAllBtn.textContent = allOpen ? 'Collapse all' : 'Expand all';
  };

  toggleAllBtn.addEventListener('click', () => {
    const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
    for (const item of items()) {
      item.open = expand;
    }
    syncButtonState();
  });

  accordion.addEventListener('toggle', syncButtonState, { capture: true });
}
