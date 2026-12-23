import Archive, { archiveMetadata } from '@/app/posts/archive';

export const metadata = archiveMetadata('en');

export default function Page() {
  return <Archive locale="en" />;
}
