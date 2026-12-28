import { scroll } from 'motion';
import { between } from '../stairs';

export default function ink(el: HTMLElement) {
  const words = [...el.children] as HTMLElement[];
  scroll(
    (p: number) =>
      words.forEach((w, i) => {
        w.style.opacity = String(0.55 + 0.45 * between(p * (words.length + 3), i, i + 3));
      }),
    { target: el, offset: ['start 0.85', 'end 0.5'] },
  );
}
