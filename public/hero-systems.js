'use strict';

/* Interactive seven-systems demo: tab switching with keyboard support and an
   optional gentle play-through. Respects prefers-reduced-motion. */

(function () {
  const demo = document.querySelector('.systems-demo');
  if (!demo) return;

  const tabs = Array.from(demo.querySelectorAll('[data-system]'));
  const panels = Array.from(demo.querySelectorAll('[data-system-panel]'));
  const play = document.getElementById('systems-play');
  if (!tabs.length || !panels.length) return;

  let timer = null;
  let index = 0;

  const activate = (id, focusButton = false) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.system === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      if (active && focusButton) tab.focus({ preventScroll: true });
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.systemPanel !== id;
    });
    index = tabs.findIndex((tab) => tab.dataset.system === id);
  };

  const stop = () => {
    if (timer) { clearInterval(timer); timer = null; }
    if (play) play.setAttribute('aria-pressed', 'false');
  };

  const start = () => {
    if (timer) return;
    if (play) play.setAttribute('aria-pressed', 'true');
    timer = setInterval(() => {
      const next = (index + 1) % tabs.length;
      activate(tabs[next].dataset.system);
    }, 3600);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stop(); activate(tab.dataset.system); });
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      stop();
      let next = i;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      activate(tabs[next].dataset.system, true);
    });
  });

  if (play) {
    play.addEventListener('click', () => (timer ? stop() : start()));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches && play) play.hidden = true;

  const first = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
  activate(first.dataset.system);
})();
