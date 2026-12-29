const button = document.querySelector('[data-concept-menu]');
const nav = document.querySelector('[data-concept-nav]');
if (button && nav) {
  let openedAt = 0;
  const close = () => {
    nav.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open menu');
    button.querySelector('[data-menu-symbol]').textContent = '☰';
  };
  button.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) return close();
    openedAt = scrollY;
    nav.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Close menu');
    button.querySelector('[data-menu-symbol]').textContent = '×';
  });
  nav.addEventListener('click', event => { if (event.target.closest('a,button')) close(); });
  addEventListener('scroll', () => {
    if (nav.classList.contains('is-open') && Math.abs(scrollY - openedAt) > 4) close();
  }, { passive: true });
  addEventListener('resize', close, { passive: true });
  addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target) && !button.contains(event.target)) close();
  });
}
