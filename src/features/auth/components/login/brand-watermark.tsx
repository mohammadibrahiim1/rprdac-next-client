import { cn } from '@/lib/utils';
import { GraduationCap } from 'lucide-react';

export function BrandWatermark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none flex flex-col items-center justify-center gap-6 select-none',
        className,
      )}
    >
      <GraduationCap className="size-40" strokeWidth={1.25} />
      <span className="text-5xl font-semibold tracking-[0.3em]">RPDAC</span>
    </div>
  );
}
