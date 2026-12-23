/**
 * 구조화된 데이터(JSON-LD) 컴포넌트
 * @description Google과 다른 검색 엔진이 페이지 내용을 더 잘 이해할 수 있도록 하는 스키마 마크업
 */

import { origin, localized, type Locale } from '@/lib/i18n';
import type { PostSummary } from '@/lib/posts';

// Embed each page’s own graph in the exported HTML, including without JavaScript.
function JsonLd({ schema }: { schema: object }) {
  const json = JSON.stringify(schema).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

const personId = origin + '/about/#person';

interface PersonSchema {
  locale: Locale;
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  email: string;
  image: string;
  sameAs: string[];
  knowsAbout: string[];
}

interface OrganizationSchema {
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs: string[];
}

interface BlogPostingSchema {
  locale: Locale;
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
  keywords?: string[];
}

interface WebSiteSchema {
  locale: Locale;
  name: string;
  url: string;
  description: string;
  author: string;
}

/**
 * Person 스키마 (프로필/About 페이지용)
 */
export function PersonStructuredData({ data }: { data: PersonSchema }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: data.url,
    inLanguage: data.locale,
    mainEntity: {
      '@type': 'Person',
      '@id': personId,
      name: data.name,
      jobTitle: data.jobTitle,
      description: data.description,
      url: data.url,
      email: data.email,
      image: data.image,
      sameAs: data.sameAs,
      knowsAbout: data.knowsAbout,
    },
  };

  return <JsonLd schema={schema} />;
}

/**
 * Organization 스키마 (사이트 전체용)
 */
export function OrganizationStructuredData({ data }: { data: OrganizationSchema }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.name,
    url: data.url,
    logo: data.logo,
    description: data.description,
    sameAs: data.sameAs,
  };

  return <JsonLd schema={schema} />;
}

/**
 * BlogPosting 스키마 (블로그 포스트용)
 */
export function BlogPostingStructuredData({ data }: { data: BlogPostingSchema }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': data.url + '#article',
    isPartOf: { '@id': origin + localized(data.locale, '/') + '#website' },
    headline: data.headline,
    inLanguage: data.locale,
    description: data.description,
    author: {
      '@type': 'Person',
      '@id': personId,
      name: data.author,
      url: origin + localized(data.locale, '/about/'),
    },
    publisher: {
      '@type': 'Organization',
      name: 'jungtaeinn.github.io',
      logo: {
        '@type': 'ImageObject',
        url: 'https://jungtaeinn.github.io/images/profile.png',
      },
    },
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    image: data.image || 'https://jungtaeinn.github.io/images/profile.png',
    url: data.url,
    keywords: data.keywords?.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': data.url,
    },
  };

  return <JsonLd schema={schema} />;
}

/**
 * WebSite 스키마 (메인 페이지용)
 */
export function WebSiteStructuredData({ data }: { data: WebSiteSchema }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': data.url + '#website',
    inLanguage: data.locale,
    name: data.name,
    url: data.url,
    description: data.description,
    author: {
      '@type': 'Person',
      '@id': personId,
      name: data.author,
      url: origin + localized(data.locale, '/about/'),
    },
  };

  return <JsonLd schema={schema} />;
}

/**
 * BreadcrumbList 스키마 (브레드크럼용)
 */
export function BreadcrumbStructuredData({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLd schema={schema} />;
}

export function ArchiveStructuredData({ locale, posts }: { locale: Locale; posts: PostSummary[] }) {
  return <JsonLd schema={{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: origin + localized(locale, '/posts/'),
    inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: posts.length,
      itemListElement: posts.map(({ slug, title }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: title,
        url: origin + localized(locale, `/posts/${slug}/`),
      })),
    },
  }} />;
}
