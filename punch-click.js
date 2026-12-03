(() => {
  const script = document.currentScript;
  if (!script || window.__yukaPunchClickReady) return;
  window.__yukaPunchClickReady = true;

  let audio;
  try {
    audio = new Audio(new URL('./punch-click.wav', script.src).href);
    audio.preload = 'auto';
    audio.volume = 0.62;
  } catch {
    return;
  }

  const controls = 'button, a[href], [role="button"], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="image"]';
  let pendingNavigation = 0;
  window.addEventListener('pagehide', () => clearTimeout(pendingNavigation));
  window.addEventListener('click', event => {
    if (!event.isTrusted || event.button !== 0) return;
    const target = event.target instanceof Element ? event.target.closest(controls) : null;
    if (!target || target.matches(':disabled') || target.closest('[aria-disabled="true"], [inert]')) return;

    try {
      audio.currentTime = 0;
      audio.play()?.catch(() => {});
    } catch { /* Sound is optional; the control must still work. */ }

    // Existing REC transitions already delay navigation. Leave those, special
    // protocols, downloads, modifier-clicks and in-page controls untouched.
    if (!(target instanceof HTMLAnchorElement) || event.defaultPrevented ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        target.hasAttribute('download') ||
        (target.target && target.target.toLowerCase() !== '_self') ||
        !/^https?:$/.test(target.protocol)) return;
    const page = new URL(target.href);
    if (page.origin === location.origin && page.pathname === location.pathname &&
        page.search === location.search) return;
    event.preventDefault();
    clearTimeout(pendingNavigation);
    pendingNavigation = setTimeout(() => location.assign(page.href), 195);
  });
})();
