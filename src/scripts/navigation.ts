/** The last section that starts above the middle of the screen. At the end of the page it is always the last one. */
export function currentSection(tops: readonly number[], height: number, atEnd: boolean) {
  if (atEnd) return tops.length - 1;
  return Math.max(0, tops.findLastIndex(top => top <= height / 2));
}

/** Closes the phone menu after a choice and, on the home page, highlights the section on screen. */
export function enableNavigation(nav: HTMLElement) {
  nav.addEventListener('click', ({ target }) => {
    if ((target as Element).closest('a') && nav.matches(':popover-open')) nav.hidePopover();
  });

  const links = [...nav.querySelectorAll<HTMLAnchorElement>('[data-section]')];
  const sections = links.map(({ dataset }) => document.getElementById(dataset['section']!));
  // Other pages only have the footer.
  if (!sections.every(section => section !== null)) return;

  let waiting = false;
  function update() {
    waiting = false;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const active = currentSection(sections.map(section => section!.getBoundingClientRect().top), window.innerHeight, atEnd);
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}
