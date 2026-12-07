import { cn } from '@/lib/utils';
import { GraduationCap } from 'lucide-react';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'bg-highlight text-primary flex size-11 shrink-0 items-center justify-center rounded-xl',
        className,
      )}
    >
      <GraduationCap className="size-6" />
    </span>
  );
}
