export interface NavLink {
  href: string;
  label: string;
  description?: string;
}

export type NavEntry =
  | ({ kind: 'link' } & NavLink)
  | { kind: 'group'; label: string; items: NavLink[]; columns?: 1 | 2 };

export const NAV: NavEntry[] = [
  { kind: 'link', href: '/#modules', label: 'Modules' },
  { kind: 'link', href: '/#core', label: 'The Core' },
  { kind: 'link', href: '/#faq', label: 'FAQ' },
  { kind: 'link', href: '/#why', label: 'Why Us' },
];

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [
      { href: '/#modules', label: 'Modules' },
      { href: '/#portals', label: 'Portals' },
      { href: '/#pricing', label: 'Pricing' },
      { href: '/#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#', label: 'About' },
      { href: '#', label: 'Contact' },
      { href: '#', label: 'Privacy' },
      { href: '#', label: 'Terms' },
    ],
  },
];
