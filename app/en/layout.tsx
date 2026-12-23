import SiteLayout, { siteMetadata } from '@/app/site-layout';
export { viewport } from '@/app/site-layout';

export const metadata = siteMetadata('en');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
