import Home, { homeMetadata } from '@/app/home';

export const metadata = homeMetadata('en');

export default function Page() {
  return <Home locale="en" />;
}
