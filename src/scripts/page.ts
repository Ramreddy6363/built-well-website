/** What every visitor needs, moving or not: the header and the phone menu. */
export function initPage() {
  const header = document.getElementById('header')!;
  const desktop = matchMedia('(min-width: 70rem)');
  let last = scrollY;
  const onScroll = () => {
    const y = Math.max(0, scrollY);
    header.classList.toggle('stuck', y > 60 && (desktop.matches || y < last + 1));
    if (Math.abs(y - last) > 4 || y < 60) {
      header.classList.toggle('away', y > 60 && y > last);
      last = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  if (scrollY > 60) header.classList.add('stuck');

  const menu = document.getElementById('menu') as HTMLDialogElement;
  document.getElementById('menu-open')!.addEventListener('click', () => menu.showModal());
  // Lenis or not, the page behind stays put
  new MutationObserver(() => {
    document.documentElement.style.overflow = menu.open ? 'hidden' : '';
  }).observe(menu, { attributeFilter: ['open'] });
  matchMedia('(min-width: 48rem)').addEventListener('change', (e) => e.matches && menu.close());
}
