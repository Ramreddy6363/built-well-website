export const site = {
  name: 'Built Well Construction',
  legalName: 'Built Well Construction Co. Ltd.',
  registration: 'B6/1463/10/2021',
  phones: ['+255 684 927 448', '+255 765 391 550'],
  emails: ['engineer@bwccl.co.tz', 'director@bwccl.co.tz'],
  office: ['Office 1806 and 1807', '8th Floor, Posta House', 'P.O. Box 7391', 'Dar es Salaam, Tanzania'],
} as const;

export const tel = (phone: string) => `tel:${phone.replaceAll(' ', '')}`;

/** A path on this site, wherever the site is hosted: '/about/' or '/built-well-website/about/'. */
export const local = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const nav = [
  { label: 'Home', href: local('/') },
  { label: 'Services', href: local('/services/') },
  { label: 'Portfolio', href: local('/portfolio/') },
  { label: 'About', href: local('/about/') },
  { label: 'Contact', href: local('/contact/') },
];
