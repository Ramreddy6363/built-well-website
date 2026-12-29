import type { ImageOutputFormat } from 'astro';
/** AVIF is slow to encode, so the dev server only makes WebP; the build makes both. */
export const formats: ImageOutputFormat[] = import.meta.env.DEV ? ['webp'] : ['avif', 'webp'];
