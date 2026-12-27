import { beforeEach, describe, expect, it, vi } from 'vitest';
import { enableLightbox } from './lightbox';

const dialog = () => document.querySelector('dialog')!;
const links = () => [...document.querySelectorAll('a')];
const caption = () => document.querySelector('figcaption')!.textContent;

describe('enableLightbox', () => {
  const showModal = vi.fn();
  const close = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = `
      ${['Lila', 'Crni', 'Roze'].map(name => `<a href="/${name}.avif"><img alt="${name}"></a>`).join('')}
      <dialog><button data-close><i></i></button><button data-step="-1"></button><figure><img alt=""><figcaption></figcaption></figure><button data-step="1"></button></dialog>`;
    Object.assign(dialog(), { showModal, close });
    enableLightbox(dialog(), links());
  });

  it('shows the chosen work with its description', () => {
    links()[1]!.click();
    expect(showModal).toHaveBeenCalledOnce();
    expect(dialog().querySelector('img')).toHaveAttribute('src', expect.stringMatching(/\/Crni\.avif$/));
    expect(caption()).toBe('Crni (2 od 3)');
  });

  it('goes on after the last and before the first work, with buttons and keys', () => {
    links()[2]!.click();
    dialog().querySelector<HTMLButtonElement>('[data-step="1"]')!.click();
    expect(caption()).toBe('Lila (1 od 3)');
    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(caption()).toBe('Roze (3 od 3)');
    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(caption()).toBe('Lila (1 od 3)');
  });

  it('closes with the button or a click next to the photo, but not on the photo', () => {
    dialog().querySelector('img')!.click();
    expect(close).not.toHaveBeenCalled();
    dialog().querySelector('i')!.click();
    dialog().click();
    expect(close).toHaveBeenCalledTimes(2);
  });

  it('leaves opening in a new tab to the browser', () => {
    document.body.addEventListener('click', event => event.preventDefault(), { once: true });
    links()[0]!.dispatchEvent(new MouseEvent('click', { ctrlKey: true, bubbles: true, cancelable: true }));
    expect(showModal).not.toHaveBeenCalled();
  });
});
