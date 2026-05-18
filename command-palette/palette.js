const input = document.getElementById('cmd-input');
const items = Array.from(document.querySelectorAll('#cmd-list li'));
const emptyMsg = document.getElementById('cmd-empty');

if (input && emptyMsg) {
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const item of items) {
      const label = (item.dataset.label || item.textContent || '').toLowerCase();
      const matches = !query || label.includes(query);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    }

    emptyMsg.hidden = visibleCount > 0;
  });
}
