import { BookOpen, Users, type LucideIcon } from 'lucide-react';
import { BrandWatermark } from './brand-watermark';
import { BrandMark } from './brand-mark';

const audiences: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BookOpen,
    title: 'Students & parents',
    description:
      'Class schedules, mock exam results and fee status in one view.',
  },
  {
    icon: Users,
    title: 'Staff & teachers',
    description: 'Batch management, attendance and admission records.',
  },
];

export function BrandPanel() {
  return (
    <aside
      aria-label="RPDAC overview"
      className="relative hidden flex-col justify-between gap-12 overflow-hidden bg-primary px-12 py-14 text-primary-foreground lg:flex xl:px-16"
    >
      <BrandWatermark className="absolute inset-0 text-highlight opacity-[0.07]" />

      <div className="relative flex items-center gap-4">
        <BrandMark />
        <div className="space-y-1">
          <p className="text-base leading-none font-semibold tracking-tight">
            RPDAC
          </p>
          <p className="text-sm text-primary-foreground/75">
            Admission Coaching Centre
          </p>
        </div>
      </div>

      <div className="relative max-w-xl space-y-10">
        <div className="space-y-4">
          <p className="text-sm font-medium text-highlight">
            Student and staff portal
          </p>
          <h2 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance xl:text-5xl">
            Your admission journey, organised in one place.
          </h2>
          <p
            lang="bn"
            className="text-base leading-7 text-primary-foreground/80"
          >
            ভর্তি প্রস্তুতির সব কাজ, এক জায়গায়।
          </p>
        </div>

        <ul className="divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
          {audiences.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-4 py-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                <Icon aria-hidden="true" className="size-5 text-highlight" />
              </span>
              <div className="space-y-1">
                <p className="font-medium">{title}</p>
                <p className="text-sm leading-6 text-primary-foreground/75">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-sm text-primary-foreground/70">
        © {new Date().getFullYear()} RPDAC Admission Coaching Centre
      </p>
    </aside>
  );
}
