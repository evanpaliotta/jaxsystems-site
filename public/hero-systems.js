'use strict';

/* Auto-playing seven-systems slider. Cycles through the systems on a gentle
   timer and keeps the active tab centered in a scrollable rail. Clicking a tab
   or the prev/next arrows pauses the cycle so a visitor can read at their own
   pace. Respects prefers-reduced-motion. */

(function () {
  const demo = document.querySelector('.systems-demo');
  if (!demo) return;

  const tabs = Array.from(demo.querySelectorAll('[data-system]'));
  const panels = Array.from(demo.querySelectorAll('[data-system-panel]'));
  const rail = demo.querySelector('.systems-tabs');
  const prev = demo.querySelector('#systems-prev');
  const next = demo.querySelector('#systems-next');
  if (!tabs.length || !panels.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer = null;
  let index = 0;

  const reveal = (tab) => {
    // Scroll only the rail (never the page) so auto-play doesn't yank the
    // visitor back up to the hero while they're reading further down.
    if (!rail || !tab) return;
    const target = tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2;
    rail.scrollTo({ left: target, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  const activate = (id, focusButton = false) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.system === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        reveal(tab);
        if (focusButton) tab.focus({ preventScroll: true });
      }
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.systemPanel !== id;
    });
    index = tabs.findIndex((tab) => tab.dataset.system === id);
  };

  const stop = () => {
    if (timer) { clearInterval(timer); timer = null; }
  };

  const start = () => {
    if (timer) return;
    timer = setInterval(() => activate(tabs[(index + 1) % tabs.length].dataset.system), 3600);
  };

  const go = (delta) => {
    stop();
    activate(tabs[(index + delta + tabs.length) % tabs.length].dataset.system, true);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stop(); activate(tab.dataset.system); });
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      stop();
      let n = i;
      if (event.key === 'Home') n = 0;
      else if (event.key === 'End') n = tabs.length - 1;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') n = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      activate(tabs[n].dataset.system, true);
    });
  });

  if (prev) prev.addEventListener('click', () => go(-1));
  if (next) next.addEventListener('click', () => go(1));

  const first = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
  activate(first.dataset.system);

  if (!reducedMotion.matches) start();
})();
