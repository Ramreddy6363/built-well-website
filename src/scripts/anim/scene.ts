import { animate, scroll } from 'motion';
import { climb, stairs, type Step } from '../stairs';

/** Raises the photograph over the drawing, on arrival or with the scroll. */
export default function scene(el: HTMLElement) {
  const built = el.querySelector<HTMLElement>('.built')!;
  const steps = JSON.parse(el.dataset.steps!) as Step[];
  const set = (p: number) => {
    built.style.clipPath = stairs(climb(steps, p));
    el.classList.add('ready');
  };
  if (el.dataset.scene === 'load') {
    animate(0, 1, { duration: 2, delay: 0.55, ease: 'linear', onUpdate: set });
  } else if (el.dataset.scene === 'scroll') {
    scroll((p: number) => set(p), { target: el, offset: ['start 0.9', 'center 0.55'] });
  }
  if (el.dataset.tiles !== undefined && matchMedia('(hover: hover) and (pointer: fine)').matches)
    tiles(el, built);
}

/** The pointer builds the drawing tile by tile; each tile fades back to pencil. */
function tiles(el: HTMLElement, built: HTMLElement) {
  const LIFE = 1100;
  const live = new Map<string, { x: number; y: number; born: number }>();
  const area = el.closest<HTMLElement>('section')!;
  const stage = built.parentElement!;
  let layer: HTMLElement | undefined;
  let size = 0;
  let running = false;

  const frame = (now: number) => {
    let d = '';
    for (const [key, t] of live) {
      const age = (now - t.born) / LIFE;
      if (age >= 1) {
        live.delete(key);
        continue;
      }
      // quick in, slow out
      const s = size * Math.min(1, Math.max(0, age) * 6, (1 - age) * 2.2);
      const o = (size - s) / 2;
      d += `M${t.x * size + o} ${t.y * size + o}h${s}v${s}h${-s}z`;
    }
    layer!.style.clipPath = d ? `path("${d}")` : 'inset(100%)';
    running = live.size > 0;
    if (running) requestAnimationFrame(frame);
  };

  area.addEventListener('pointermove', (e) => {
    // leave the words alone
    if (!el.classList.contains('ready') || (e.target as Element).closest('h1, h2, p, a, figure'))
      return;
    if (!layer) {
      layer = built.cloneNode(true) as HTMLElement;
      layer.setAttribute('aria-hidden', 'true');
      layer.style.pointerEvents = 'none';
      stage.append(layer);
    }
    const box = stage.getBoundingClientRect();
    size = box.width / 18;
    const cx = Math.floor((e.clientX - box.left) / size);
    const cy = Math.floor((e.clientY - box.top) / size);
    const now = performance.now();
    for (const [dx, dy, wait] of [
      [0, 0, 0],
      [1, 0, 60],
      [0, 1, 90],
      [-1, 0, 120],
      [0, -1, 150],
    ] as const) {
      const key = `${cx + dx},${cy + dy}`;
      const old = live.get(key);
      if (!old) live.set(key, { x: cx + dx, y: cy + dy, born: now + wait });
      else if (dx === 0 && dy === 0 && now - old.born > LIFE / 6) old.born = now - LIFE / 6;
    }
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  });
}
