type SiteLink = { path: string; label: string } & (
  { page: string; direct?: false } | { page?: never; direct: true }
);

export const siteNavigation: SiteLink[] = [
  { path: '/', label: 'Home', page: 'Portfolio' },
  { path: '/contact', label: 'Contact', page: 'Contact' },
  // { path: '/blog/', label: 'Blog', direct: true },
  { path: '/london', label: 'Boroughs Picker', page: 'LondonBoroughs' },
  { path: '/solver', label: 'Wordiply Solver', page: 'WordiplySolver' },
];
