import About, { aboutMetadata } from '@/app/about/about';

export const metadata = aboutMetadata('ko');

export default function Page() {
  return <About locale="ko" />;
}
