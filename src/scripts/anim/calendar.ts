import { scroll } from 'motion';
import { calendarClip } from '../stairs';

/** Twenty-eight days pass while the calendar crosses the screen. */
export default function calendar(el: HTMLElement) {
  const done = el.querySelector<HTMLElement>('.done')!;
  const days = [...el.querySelectorAll<HTMLElement>('.day')];
  scroll(
    (p: number) => {
      const day = p * days.length;
      done.style.clipPath = calendarClip(day);
      days.forEach((d, i) => d.classList.toggle('past', day > i + 0.1));
    },
    { target: el, offset: ['start 0.8', 'end 0.85'] },
  );
}
