import { animate, scroll } from 'motion';

window.__started = true;
const root = document.documentElement;
const moving = root.classList.contains('motion');
const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

/* ---- Reveal once, when seen. One shared observer; each target is dropped after it fires. ---- */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue;
      entry.target.classList.add('in');
      entry.target.dispatchEvent(new CustomEvent('seen'));
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -14% 0px' },
);
for (const group of all('[data-group]'))
  [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
for (const el of all('[data-group], [data-lines], [data-photo], [data-lock], [data-seen]')) observer.observe(el);

/* ---- Numbers count up to the figure already on the page ---- */
if (moving)
  for (const el of all('[data-count]')) {
    const to = Number(el.dataset.count);
    const host = el.closest<HTMLElement>('[data-group], [data-seen], [data-photo]') ?? el;
    host.addEventListener('seen', () => {
      animate(to * (to > 100 ? 0.985 : 0), to, {
        duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => (el.textContent = String(Math.round(v))),
      });
    }, { once: true });
  }

/* ---- Linked to scroll ---- */
if (moving) {
  for (const el of all('[data-drift]'))
    scroll(animate(el, { y: ['-3.5%', '3.5%'] }, { ease: 'linear' }), { target: el.parentElement!, offset: ['start end', 'end start'] });
  for (const el of all('[data-ink]'))
    scroll((p: number) => el.style.setProperty('--p', p.toFixed(3)), { target: el, offset: ['start 0.92', 'end 0.55'] });
  for (const el of all('[data-grow]'))
    scroll((p: number) => el.style.setProperty('--g', p.toFixed(3)), { target: el, offset: ['start end', 'start 0.15'] });
}

/* ---- The quick bar: out of the way going down, back as soon as you go up ---- */
const bar = document.querySelector<HTMLElement>('[data-bar]')!;
let last = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  if (Math.abs(y - last) < 6) return;
  const show = y < last && y > innerHeight * 0.7;
  last = y;
  if (!show && bar.contains(document.activeElement)) return;
  bar.classList.toggle('show', show);
  bar.inert = !show;
}, { passive: true });

/* ---- Menu ---- */
const menu = document.getElementById('menu') as HTMLDialogElement;
for (const button of all('[data-menu-open]')) button.addEventListener('click', () => { menu.showModal(); root.style.overflow = 'hidden'; });
menu.addEventListener('close', () => (root.style.overflow = ''));
menu.querySelector('[data-menu-close]')!.addEventListener('click', () => menu.close());
menu.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && menu.close());
matchMedia('(min-width: 70rem)').addEventListener('change', (e) => e.matches && menu.close());

/* ---- Mouse only: smooth wheel, and light that follows the pointer on the brown panels ---- */
if (moving && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  for (const el of all('[data-lock], [data-shine]'))
    el.addEventListener('pointermove', (e) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty('--mx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(2));
    });
  import('lenis').then(({ default: Lenis }) => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -96 } });
    menu.addEventListener('close', () => lenis.start());
    for (const button of all('[data-menu-open]')) button.addEventListener('click', () => lenis.stop());
  });
}
