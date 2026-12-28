import type { ImageMetadata } from 'astro';
import type { Step } from '@/scripts/stairs';
import boothBuilt from '@/assets/scenes/booth-built.jpg';
import boothLines from '@/assets/scenes/booth-lines.png';
import coastBuilt from '@/assets/scenes/coast-built.jpg';
import coastLines from '@/assets/scenes/coast-lines.png';
import doorBuilt from '@/assets/scenes/door-built.jpg';
import doorLines from '@/assets/scenes/door-lines.png';
import ductsBuilt from '@/assets/scenes/ducts-built.jpg';
import ductsLines from '@/assets/scenes/ducts-lines.png';
import homeBuilt from '@/assets/scenes/home-built.jpg';
import homeLines from '@/assets/scenes/home-lines.png';
import hookBuilt from '@/assets/scenes/hook-built.jpg';
import hookLines from '@/assets/scenes/hook-lines.png';
import roomBuilt from '@/assets/scenes/room-built.jpg';
import roomLines from '@/assets/scenes/room-lines.png';
import storeysBuilt from '@/assets/scenes/storeys-built.jpg';
import storeysLines from '@/assets/scenes/storeys-lines.png';
import tankBuilt from '@/assets/scenes/tank-built.jpg';
import tankLines from '@/assets/scenes/tank-lines.png';

/** x, y, width, height in the pixels the scene was drawn in */
export type Box = readonly [x: number, y: number, w: number, h: number];
/** The part of the stage each screen class sees */
export type Regions = { phone: Box; tablet: Box; desktop: Box };

export interface Scene {
  lines: ImageMetadata;
  built: ImageMetadata;
  alt: string;
  size: readonly [w: number, h: number];
  /** where both pictures sit on the stage, when not all of it */
  box?: Box;
  steps: readonly Step[];
  regions: Regions;
}

/** Measured off the drawing: [x, top] pairs in px. A top of 0 runs off the picture. */
function scene(
  size: readonly [number, number],
  px: readonly (readonly [number, number])[],
  crops: Partial<Regions>,
  rest: Pick<Scene, 'lines' | 'built' | 'alt' | 'box'>,
): Scene {
  const full: Box = [0, 0, ...size];
  return {
    ...rest,
    size,
    steps: px.map(([x, top]) => [(x / size[0]) * 100, top === 0 ? -30 : (top / size[1]) * 100]),
    regions: { phone: full, tablet: full, desktop: full, ...crops },
  };
}

export const scenes = {
  home: scene(
    [1440, 900],
    [
      [610, 612],
      [790, 408],
      [985, 204],
      [1180, 0],
    ],
    { phone: [420, -60, 980, 1100], tablet: [300, 0, 1140, 900] },
    {
      lines: homeLines,
      built: homeBuilt,
      box: [280, -300, 1160, 1740],
      alt: 'A house with a pool at dusk. Its left side is still a pencil drawing.',
    },
  ),
  coast: scene(
    [1440, 800],
    [
      [720, 540],
      [864, 380],
      [1008, 200],
      [1152, 0],
    ],
    { phone: [380, 0, 1000, 800] },
    {
      lines: coastLines,
      built: coastBuilt,
      alt: 'A house behind palms, half drawn and half built.',
    },
  ),
  booth: scene(
    [1440, 618],
    [
      [620, 338],
      [860, 178],
      [1140, 0],
    ],
    { phone: [440, 0, 820, 618], tablet: [120, 0, 1320, 618] },
    {
      lines: boothLines,
      built: boothBuilt,
      alt: 'A cleaner in yellow protective clothing washing down a paint booth.',
    },
  ),
  door: scene(
    [1440, 1080],
    [
      [560, 540],
      [720, 340],
      [864, 0],
    ],
    { phone: [420, 0, 1020, 1080], tablet: [60, 120, 1380, 960] },
    { lines: doorLines, built: doorBuilt, alt: 'A stone house with a timber porch, half drawn.' },
  ),
  room: scene(
    [1440, 900],
    [
      [720, 560],
      [900, 330],
      [1080, 0],
    ],
    { phone: [560, 0, 820, 900], tablet: [380, 0, 1060, 900] },
    {
      lines: roomLines,
      built: roomBuilt,
      alt: 'A sunlit dining room. Half of it is a pencil drawing.',
    },
  ),
  ducts: scene(
    [1440, 960],
    [
      [720, 560],
      [960, 430],
      [1100, 0],
    ],
    { phone: [600, 0, 840, 960], tablet: [400, 0, 1040, 960] },
    {
      lines: ductsLines,
      built: ductsBuilt,
      alt: 'Steel ventilation ducts on a factory roof, partly drawn.',
    },
  ),
  hook: scene(
    [1440, 1060],
    [
      [0, 880],
      [324, 690],
      [589, 420],
      [855, 190],
      [1120, 0],
    ],
    { phone: [324, 0, 797, 1060] },
    {
      lines: hookLines,
      built: hookBuilt,
      alt: 'A yellow crane hook in a factory hall. The top is drawn.',
    },
  ),
  tank: scene(
    [1440, 900],
    [
      [786, 600],
      [930, 0],
    ],
    { phone: [500, 0, 860, 900], tablet: [400, 0, 1040, 900] },
    {
      lines: tankLines,
      built: tankBuilt,
      alt: 'A round wastewater tank from above, half plan and half photo.',
    },
  ),
  storeys: scene(
    [1440, 620],
    [
      [576, 380],
      [720, 0],
    ],
    { phone: [340, 10, 660, 610], tablet: [240, 10, 1040, 610] },
    {
      lines: storeysLines,
      built: storeysBuilt,
      alt: 'A concrete building going up, storey by storey.',
    },
  ),
} satisfies Record<string, Scene>;
