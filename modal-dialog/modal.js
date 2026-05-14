const openBtn = document.getElementById('open-modal');
const dialog = document.getElementById('confirm-dialog');
const resultEl = document.getElementById('modal-result');

if (openBtn && dialog) {
  openBtn.addEventListener('click', () => dialog.showModal());

  dialog.addEventListener('close', () => {
    const choice = dialog.returnValue || 'dismissed';
    if (resultEl) {
      resultEl.textContent = `Dialog closed with action: ${choice}`;
    }
    dialog.returnValue = '';
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (event) => {
      const r = dialog.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) dialog.close();
      pressedOutside = false;
    });
  }
}
