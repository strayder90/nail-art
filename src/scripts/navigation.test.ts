import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { currentSection, enableNavigation } from './navigation';

describe('currentSection', () => {
  it('is the last section that reached the middle of the screen', () => {
    expect(currentSection([-900, -100, 380, 1200], 800, false)).toBe(2);
  });

  it('is the first section at the top of the page', () => {
    expect(currentSection([500, 1200], 800, false)).toBe(0);
  });

  it('is the last section at the end of the page, even when it is short', () => {
    expect(currentSection([-900, -100, 700], 800, true)).toBe(2);
  });
});

describe('enableNavigation', () => {
  const tops: Record<string, number> = {};
  const nav = () => document.querySelector('nav')!;
  const active = () => [...document.querySelectorAll('[aria-current]')].map(link => link.textContent);

  beforeEach(() => {
    Object.assign(tops, { usluge: 0, kontakt: 2000 });
    vi.stubGlobal('requestAnimationFrame', (run: () => void) => { run(); return 1; });
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      return { top: tops[this.id] } as DOMRect;
    });
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
    document.body.innerHTML = `<nav><a href="#usluge" data-section="usluge">Usluge</a><a href="#kontakt" data-section="kontakt" aria-current="true">Kontakt</a></nav>
      <section id="usluge"></section><footer id="kontakt"></footer>`;
  });
  afterEach(() => vi.unstubAllGlobals());

  it('highlights the section on screen and follows the scrolling', () => {
    enableNavigation(nav());
    expect(active()).toEqual(['Usluge']);
    tops['kontakt'] = 100;
    window.dispatchEvent(new Event('scroll'));
    expect(active()).toEqual(['Kontakt']);
  });

  it('keeps the highlight of a page that has only the footer', () => {
    document.getElementById('usluge')!.remove();
    enableNavigation(nav());
    window.dispatchEvent(new Event('scroll'));
    expect(active()).toEqual(['Kontakt']);
  });

  it('closes the open phone menu after a choice, not after a tap next to the links', () => {
    const hidePopover = vi.fn();
    nav().hidePopover = hidePopover;
    vi.spyOn(nav(), 'matches').mockReturnValue(true);
    enableNavigation(nav());
    nav().click();
    expect(hidePopover).not.toHaveBeenCalled();
    nav().querySelector('a')!.click();
    expect(hidePopover).toHaveBeenCalledOnce();
  });
});
