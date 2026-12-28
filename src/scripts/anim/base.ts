import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { animate, inView } from 'motion';

/* Smooth wheel scrolling. Touch screens keep their own, which is already smooth. */
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (mouse) new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });

inView('[data-reveal], [data-inview], [data-half]', (el) => el.classList.add('in'), {
  margin: '0px 0px -6% 0px',
});

/* Browsers treat a masked picture as out of sight and would only fetch it once its reveal has
   begun. Watch the section instead, and fetch its pictures well before it arrives. */
inView(
  'main > section',
  (section) => {
    section.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
  },
  { margin: '150% 0px 150% 0px' },
);

/* The main button leans towards the pointer */
if (mouse) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      animate(el, { x, y }, { duration: 0.3, ease: 'easeOut' });
    });
    el.addEventListener('pointerleave', () =>
      animate(el, { x: 0, y: 0 }, { type: 'spring', stiffness: 220, damping: 12 }),
    );
  });
}
