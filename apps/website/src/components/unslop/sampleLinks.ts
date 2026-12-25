export function toSampleHref(href: string): string {
  if (!href) return '/sample-3d';
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('upi://') ||
    href.startsWith('#') ||
    href.startsWith('/sample-3d')
  ) {
    return href;
  }
  if (href === '/') return '/sample-3d';
  return href.startsWith('/') ? `/sample-3d${href}` : `/sample-3d/${href}`;
}
