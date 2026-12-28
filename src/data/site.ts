export const site = {
  name: 'Built Well Construction',
  legalName: 'Built Well Construction Company Limited',
  founded: '2021-02',
  registration: 'B6/1463/10/2021',
  phone: { label: '+255 718 302 001', href: 'tel:+255718302001' },
  phoneAlt: { label: '+255 765 391 550', href: 'tel:+255765391550' },
  email: 'engineer@bwccl.co.tz',
  jobsEmail: 'director@bwccl.co.tz',
  address: {
    line1: '1819, 8th Floor, Posta House',
    line2: 'Ghana / Ohio Avenue',
    line3: 'P.O. Box 7391, Dar es Salaam',
  },
} as const;

/** A path on this site, wherever the site is hosted: '/visit/' or '/built-well-website/visit/'. */
export const local = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const nav = [
  { label: 'Homes', href: local('/homes/') },
  { label: 'Factories', href: local('/factories/') },
  { label: 'About', href: local('/about/') },
] as const;
