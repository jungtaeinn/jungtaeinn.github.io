import type { Locale } from '@/lib/i18n';
import Image from 'next/image';
import Link from 'next/link';
import { PressLinks, pressProjects } from './press-links';

const companies = [
  {
    name: 'AMOREPACIFIC',
    logo: '/images/amorepacific_logo.jpeg',
    roles: [
      { title: 'Project Manager', period: '2026.07 - Present', en: "Led the rollout with Microsoft and Sulwhasoo US", focus: '전사 브랜드 도입 총괄 · Microsoft 및 설화수 US 협업' },
      { title: 'Applied AI Engineer', period: '2026.07 - Present', en: "Built four GEO agents and their data pipelines", focus: 'GEO 핵심 에이전트 4종 및 데이터 파이프라인 설계·개발' },
      { title: 'Frontend Engineer', period: '2020.07 - Present', en: "Designed and optimized the Amore Mall frontend", focus: '아모레몰 프론트엔드 아키텍처 설계 및 성능 최적화' },
    ],
  },
  {
    name: 'GS ITM',
    logo: '/images/gsitm_logo.jpeg',
    roles: [
      { title: 'Full Stack Developer', period: '2016.01 - 2020.06', en: "Developed product pages and tools for GS Home Shopping", focus: 'GS홈쇼핑 상품 페이지와 운영 도구 개발' },
    ],
  },
];

export default function Career({ locale }: { locale: Locale }) {
  return (
    <section className="space-y-4" aria-labelledby="career">
      <h3 id="career" className="font-semibold">Career</h3>
      {companies.map(company => (
        <div key={company.name}>
          <div className="flex items-center gap-2">
            <Image src={company.logo} alt="" width={32} height={32} className="rounded-md" />
            <h4 className="text-sm font-semibold">{company.name}</h4>
          </div>
          <ul className="ml-4 mt-3 space-y-4 border-l pl-4">
            {company.roles.map(role => (
              <li key={role.title} className="relative space-y-1">
                <div className="absolute -left-[21px] top-1.5 size-2 rounded-full bg-primary" />
                <p className="text-sm font-medium">{role.title}</p>
                <p className="text-xs tabular-nums text-muted-foreground">{role.period}</p>
                <p className="break-keep text-xs leading-relaxed">{locale === 'en' ? role.en : role.focus}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {pressProjects.map(({ id, label, coverage }) => (
        <div key={id} className="space-y-2">
          <Link className="block text-sm text-primary hover:underline" href={`#${id}`}>
            {label[locale]} →
          </Link>
          <PressLinks locale={locale} coverage={coverage} compact />
        </div>
      ))}
    </section>
  );
}
