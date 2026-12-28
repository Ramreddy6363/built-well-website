import { scroll } from 'motion';
import { between, climb, stairs, type Step } from '../stairs';

/** The slim header, --bar in tokens.css */
const BAR = 72;

/** Visit, plan, permit, build, hand over: one house, tied to the scroll. */
export default function porch(track: HTMLElement) {
  const scene = track.querySelector<HTMLElement>('[data-scene]')!;
  const lines = scene.querySelector<HTMLElement>('.lines')!;
  const built = scene.querySelector<HTMLElement>('.built')!;
  const items = [...track.querySelectorAll<HTMLElement>('.stage-item')];
  const bars = items.map((item) => item.querySelector<HTMLElement>('.bar')!);
  const steps = JSON.parse(scene.dataset.steps!) as Step[];
  const picture = scene.parentElement!;
  const wide = matchMedia('(min-width: 70rem)');
  const words = track.querySelector<HTMLElement>('.words')!;
  scene.classList.add('ready');

  const draw = (p: number) => {
    // the palm is already standing; the plan draws the house beside it
    lines.style.clipPath = `inset(0 ${(1 - (0.2 + 0.8 * between(p, 0.08, 0.42))) * 100}% 0 0)`;
    const stair = climb(steps, between(p, 0.5, 0.84));
    const rest = 1 - between(p, 0.84, 0.97);
    built.style.clipPath = stairs(stair.map(([x, top]) => [x * rest, top * rest] as const));
    // the finished house fills the width
    const grow = wide.matches ? (track.clientWidth / picture.offsetWidth - 1) * (1 - rest) : 0;
    picture.style.transform = grow ? `scale(${1 + grow})` : '';
    words.style.opacity = wide.matches ? String(Math.max(0, 1 - (1 - rest) * 4)) : '';
    items.forEach((item, i) => {
      item.classList.toggle('on', p * 5 >= i);
      bars[i]!.style.transform = `scaleX(${between(p * 5, i, i + 1)})`;
    });
  };
  let stop: (() => void) | undefined;
  const start = () => {
    stop?.();
    stop = scroll((p: number) => draw(p), {
      target: track,
      offset: wide.matches ? [`start ${BAR}px`, 'end end'] : ['start 0.6', 'end 0.6'],
    });
  };
  wide.addEventListener('change', start);
  start();
}
