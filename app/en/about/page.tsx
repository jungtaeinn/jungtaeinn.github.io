import About, { aboutMetadata } from '@/app/about/about';

export const metadata = aboutMetadata('en');

export default function Page() {
  return <About locale="en" />;
}
