import { cn } from '@/lib/utils';
import { CircleAlert, CircleCheck } from 'lucide-react';
import type { ReactNode } from 'react';

type FormAlertProps = {
  tone: 'error' | 'success';
  children: ReactNode;
};

export function FormAlert({ tone, children }: FormAlertProps) {
  const isError = tone === 'error';
  const Icon = isError ? CircleAlert : CircleCheck;

  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-6',
        isError
          ? 'border-destructive/30 bg-destructive/10 text-destructive'
          : 'border-primary/20 bg-accent text-accent-foreground',
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p>{children}</p>
    </div>
  );
}
