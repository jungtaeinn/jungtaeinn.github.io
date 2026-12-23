import Article, { articleMetadata, type PostPageProps } from '@/app/posts/article';
import { getAllPostSlugs } from '@/lib/posts';

export function generateStaticParams() {
  return getAllPostSlugs('ko').map(slug => ({ slug }));
}

export function generateMetadata({ params }: PostPageProps) {
  return articleMetadata(params, 'ko');
}

export default function Page({ params }: PostPageProps) {
  return <Article params={params} locale="ko" />;
}
