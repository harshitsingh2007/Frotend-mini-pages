const STORAGE_KEY = 'demo:color-scheme';
const meta = document.querySelector('meta[name="color-scheme"]');
const radios = Array.from(document.querySelectorAll('input[name="scheme"]'));

function applyScheme(value) {
  if (meta) {
    meta.setAttribute('content', value);
  }
  for (const radio of radios) {
    radio.checked = radio.value === value;
  }
}

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    applyScheme(stored);
  }
} catch {
  // Ignore storage errors.
}

for (const radio of radios) {
  radio.addEventListener('change', () => {
    applyScheme(radio.value);
    try {
      if (radio.value === 'light dark') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, radio.value);
      }
    } catch {
      // Ignore storage errors.
    }
  });
}
