const stepBadges = Array.from(document.querySelectorAll('.steps-nav li'));
const panels = Array.from(document.querySelectorAll('.step-panel'));
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const wsInput = document.getElementById('ws-name');
const envSelect = document.getElementById('env-select');
const summaryEl = document.getElementById('summary-text');

let currentStep = 0;

function renderStep() {
  for (let i = 0; i < panels.length; i += 1) {
    panels[i].hidden = i !== currentStep;
    if (i === currentStep) {
      stepBadges[i].setAttribute('aria-current', 'step');
    } else {
      stepBadges[i].removeAttribute('aria-current');
    }
  }

  if (prevBtn) prevBtn.disabled = currentStep === 0;
  if (nextBtn) nextBtn.textContent = currentStep === panels.length - 1 ? 'Finish' : 'Next';

  if (currentStep === 2 && summaryEl) {
    const name = wsInput?.value.trim() || 'Untitled Workspace';
    const env = envSelect?.value || 'preview';
    summaryEl.textContent = `Workspace "${name}" targeted for ${env}.`;
  }
}

prevBtn?.addEventListener('click', () => {
  currentStep = Math.max(0, currentStep - 1);
  renderStep();
});

nextBtn?.addEventListener('click', () => {
  if (currentStep < panels.length - 1) {
    currentStep += 1;
    renderStep();
  } else if (summaryEl) {
    summaryEl.textContent = 'Configuration confirmed!';
  }
});

renderStep();
