(() => {
  const menu = document.querySelector('.side-nav');
  const menuToggle = menu?.querySelector('.menu-toggle');
  const menuLinks = menu?.querySelector('.menu-links');
  function closeMenu() {
    menu?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }
  menuToggle?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  menuLinks?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', event => {
    if (menu && !menu.contains(event.target)) closeMenu();
  });

  const badge = document.createElement('div');
  badge.className = 'record-feedback';
  badge.textContent = '● REC';
  badge.setAttribute('aria-hidden', 'true');
  document.body.append(badge);

  let timer;
  function reset() {
    clearTimeout(timer);
    badge.classList.remove('visible');
  }
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', reset);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || link.target || link.hasAttribute('download') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const destination = new URL(link.href);
    if (destination.protocol !== location.protocol || destination.origin !== location.origin) return;

    const nextPage = destination.pathname !== location.pathname || destination.search !== location.search;
    if (nextPage && !event.defaultPrevented) {
      event.preventDefault();
      clearTimeout(timer);
      badge.classList.add('visible');
      timer = setTimeout(() => location.assign(destination.href), 420);
    } else {
      clearTimeout(timer);
      badge.classList.add('visible');
      timer = setTimeout(reset, 650);
    }
  });
})();
