import { inView, scroll } from 'motion';

/** A live vibration trace. The further down the section, the closer it is to breaking. */
export default function signal(el: HTMLElement) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.setAttribute('aria-hidden', 'true');
  el.append(canvas);

  let w = 0;
  let h = 0;
  let level = 0;
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    w = el.clientWidth;
    h = el.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.scale(ratio, ratio);
  }).observe(el);
  scroll(
    (p: number) => {
      level = p;
    },
    { target: el, offset: ['start 0.95', 'center 0.4'] },
  );

  const shake = (t: number) =>
    Math.sin(t) * 0.45 +
    Math.sin(t * 2.31 + 1) * 0.3 +
    Math.sin(t * 0.37) * Math.sin(t * 3.7) * 0.5;
  const draw = (now: number) => {
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    for (let x = 0; x <= w; x += 1.5) {
      const along = x / w;
      const size = 0.025 + 0.33 * along ** 3.2 * level + 0.05 * level * along;
      const y = h / 2 + shake(x * 0.19 + now * 0.004) * size * h;
      if (x) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.strokeStyle = '#1b1517';
    ctx.lineWidth = 1.4;
    ctx.lineJoin = 'round';
    ctx.stroke();
  };
  // only runs while it can be seen
  inView(el, () => {
    let id = requestAnimationFrame(function loop(now) {
      draw(now);
      id = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(id);
  });
}
