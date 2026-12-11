export class ModalController {
  show(html) {
    const backdrop = document.createElement('div');
    backdrop.id = 'modalBack';
    backdrop.className = 'modalback';
    backdrop.innerHTML = `<div class="modal">${html}</div>`;
    document.body.appendChild(backdrop);
  }

  close() { document.getElementById('modalBack')?.remove(); }
}
