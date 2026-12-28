import { initPage } from './page';

declare global {
  interface Window {
    __started?: boolean;
  }
}
window.__started = true;
initPage();

/* Each effect is fetched only by pages that hold its section, and only when motion is welcome. */
const effects: Record<string, () => Promise<{ default: (el: HTMLElement) => void }>> = {
  '[data-scene]': () => import('./anim/scene'),
  '[data-ink]': () => import('./anim/ink'),
  '[data-porch]': () => import('./anim/porch'),
  '[data-calendar]': () => import('./anim/calendar'),
  '[data-plant]': () => import('./anim/plant'),
  '[data-signal]': () => import('./anim/signal'),
  '[data-count]': () => import('./anim/count'),
  '[data-rise]': () => import('./anim/rise'),
  '[data-foreman], [data-level]': () => import('./anim/objects'),
};

if (document.documentElement.classList.contains('motion')) {
  void import('./anim/base');
  for (const [selector, load] of Object.entries(effects)) {
    const found = document.querySelectorAll<HTMLElement>(selector);
    if (found.length) void load().then(({ default: start }) => found.forEach(start));
  }
}
