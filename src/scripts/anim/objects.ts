import { animate, inView, scroll } from 'motion';

/** Things with weight: the foreman's hat and the spirit level. */
export default function objects(el: HTMLElement) {
  if (el.dataset.level !== undefined) {
    el.style.transform = 'rotate(-2.4deg)';
    inView(
      el,
      () => {
        animate(
          el,
          { rotate: [-2.4, 0] },
          { type: 'spring', stiffness: 60, damping: 5, delay: 0.25 },
        );
      },
      { amount: 0.6 },
    );
    return;
  }
  // the same hat goes from the first job to the second
  const hat = el.querySelector<HTMLElement>('[data-hat]')!;
  scroll(
    animate(hat, { x: ['-34%', '0%'], y: ['18%', '0%'], rotate: [-14, 0] }, { ease: 'easeInOut' }),
    {
      target: el,
      offset: ['start 0.75', 'center 0.5'],
    },
  );
}
