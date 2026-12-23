import Article, { articleMetadata, type PostPageProps } from '@/app/posts/article';
import { getAllPostSlugs } from '@/lib/posts';

export function generateStaticParams() {
  return getAllPostSlugs('en').map(slug => ({ slug }));
}

export function generateMetadata({ params }: PostPageProps) {
  return articleMetadata(params, 'en');
}

export default function Page({ params }: PostPageProps) {
  return <Article params={params} locale="en" />;
}
