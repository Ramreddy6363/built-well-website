import { scroll } from 'motion';
import { climb, stairs, type Step } from '../stairs';

/** House, office block, tower: each drawn a little later than the last. */
const steps: Step[] = [
  [0, -2],
  [40, -2],
  [72, -2],
];

export default function rise(el: HTMLElement) {
  scroll(
    (p: number) => {
      el.style.clipPath = stairs(climb(steps, p, 83));
    },
    { target: el, offset: ['start 0.75', 'end 0.95'] },
  );
}
