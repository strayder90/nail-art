/** Opens the works in a dialog. Without JavaScript the links simply open the photo. */
export function enableLightbox(dialog: HTMLDialogElement, links: readonly HTMLAnchorElement[]) {
  const image = dialog.querySelector('img')!;
  const caption = dialog.querySelector('figcaption')!;
  let current = 0;

  function show(index: number) {
    current = (index + links.length) % links.length;
    const link = links[current]!;
    image.src = link.href;
    image.alt = link.querySelector('img')!.alt;
    caption.textContent = `${image.alt} (${current + 1} od ${links.length})`;
  }

  links.forEach((link, index) => link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  }));
  for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-step]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset['step'])));
  }
  dialog.addEventListener('keydown', ({ key }) => {
    if (key === 'ArrowLeft') show(current - 1);
    if (key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('click', ({ target }) => {
    if (target === dialog || (target as Element).closest('[data-close]')) dialog.close();
  });
}
