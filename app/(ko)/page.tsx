import Home, { homeMetadata } from '@/app/home';

export const metadata = homeMetadata('ko');

export default function Page() {
  return <Home locale="ko" />;
}
