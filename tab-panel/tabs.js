const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function activateTab(nextTab) {
  for (const tab of tabs) {
    const selected = tab === nextTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    const panelId = tab.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.hidden = !selected;
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    const idx = tabs.indexOf(tab);
    if (idx === -1) return;
    if (event.key === 'ArrowRight') {
      const next = tabs[(idx + 1) % tabs.length];
      activateTab(next);
      next.focus();
    } else if (event.key === 'ArrowLeft') {
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      activateTab(prev);
      prev.focus();
    }
  });
}
