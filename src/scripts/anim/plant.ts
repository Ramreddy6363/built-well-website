import { clamp01 } from '../stairs';

/** Points at the part of the factory each service looks after. */
export default function plant(el: HTMLElement) {
  const items = [...el.querySelectorAll<HTMLElement>('.service')];
  const phone = matchMedia('(max-width: 47.99rem)');
  const VISIBLE = 840 / 1440;

  const focus = (item: HTMLElement | null) => {
    el.classList.toggle('focused', !!item);
    items.forEach((i) => i.classList.toggle('on', i === item));
    if (!item) return;
    const from = +item.dataset.from!;
    const to = +item.dataset.to!;
    el.style.setProperty('--fl', `${from * 100}%`);
    el.style.setProperty('--fr', `${(1 - to) * 100}%`);
    el.style.setProperty('--pan', String(clamp01(((from + to) / 2 - VISIBLE / 2) / (1 - VISIBLE))));
  };

  // Mouse: the service under the pointer
  items.forEach((item) =>
    item.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && focus(item)),
  );
  el.querySelector('.list')!.addEventListener(
    'pointerleave',
    (e) => (e as PointerEvent).pointerType === 'mouse' && focus(null),
  );

  // Phone: the service crossing the reading line below the drawing
  const reading = new IntersectionObserver(
    (entries) =>
      phone.matches &&
      entries.forEach((e) => {
        if (e.isIntersecting) focus(e.target as HTMLElement);
        else if (e.target === items[0] && e.boundingClientRect.top > innerHeight / 2) focus(null);
      }),
    { rootMargin: '-62% 0px -37% 0px' },
  );
  items.forEach((item) => reading.observe(item));
}
