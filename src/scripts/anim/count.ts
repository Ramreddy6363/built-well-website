import { animate, inView } from 'motion';

export default function count(el: HTMLElement) {
  const to = +el.dataset.count!;
  el.textContent = '0';
  inView(el, () => {
    animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = String(Math.round(n));
      },
    });
  });
}
