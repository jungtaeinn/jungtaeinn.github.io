import Archive, { archiveMetadata } from '@/app/posts/archive';

export const metadata = archiveMetadata('ko');

export default function Page() {
  return <Archive locale="ko" />;
}
