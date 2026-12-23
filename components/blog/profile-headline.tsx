import { roles } from '@/lib/profile';

export default function ProfileHeadline() {
  return (
    <div lang="en" className="space-y-1 text-center [container-type:inline-size]">
      <p className="text-sm font-medium">
        {roles[0]}
        <span className="text-muted-foreground [@container(max-width:17rem)]:hidden"> | </span>
        <span className="[@container(max-width:17rem)]:block">{roles[1]}</span>
      </p>
      <p className="text-[13px] leading-5 text-muted-foreground">
        Speaker at <span className="inline-block">Microsoft Industry Summit</span>{' '}
        <span className="inline-block">&amp; Datadog Live Seoul</span>
      </p>
    </div>
  );
}
