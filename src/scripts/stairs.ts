/** Stair geometry shared by the server markup and the scroll animation. */

/** x is where a step starts, top is how high it reaches. Both in % of the stage. */
export type Step = readonly [x: number, top: number];

/** Below every crop of a stage, so a step can start out of sight. */
export const FLOOR = 125;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
/** Where p sits between a and b, as 0 to 1. */
export const between = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const pc = (n: number) => `${+n.toFixed(2)}%`;

/** Clip polygon for a photograph that climbs in steps. */
export function stairs(steps: readonly Step[]): string {
  const points = steps.flatMap(([x, top], i) => {
    const next = steps[i + 1]?.[0] ?? 100;
    return [`${pc(x)} ${pc(top)}`, `${pc(next)} ${pc(top)}`];
  });
  return `polygon(${pc(steps[0]?.[0] ?? 0)} ${FLOOR}%,${points.join(',')},100% ${FLOOR}%)`;
}

/** The same stair part way up: steps rise one after another, lowest first. */
export function climb(steps: readonly Step[], progress: number, floor = FLOOR): Step[] {
  const spread = 0.5;
  const last = Math.max(1, steps.length - 1);
  return steps.map(([x, top], i) => {
    const t = easeOut(clamp01((progress - (i / last) * spread) / (1 - spread)));
    return [x, floor - (floor - top) * t] as const;
  });
}

/** Covers the first `days` cells of a grid, read like a calendar. Fractions fill part of a day. */
export function calendarClip(days: number, cols = 7, rows = 4): string {
  const full = Math.floor(days / cols);
  const y = pc((full / rows) * 100);
  const y2 = pc(Math.min(100, ((full + 1) / rows) * 100));
  const x = pc(((days % cols) / cols) * 100);
  return `polygon(0 0,100% 0,100% ${y},${x} ${y},${x} ${y2},0 ${y2})`;
}
