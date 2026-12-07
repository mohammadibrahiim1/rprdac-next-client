import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

export const linkButtonClassName =
  'cursor-pointer rounded-sm text-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50';

type AuthFieldProps = ComponentProps<'input'> & {
  id: string;
  label: string;
  icon?: LucideIcon | undefined;
  error?: string | undefined;
  labelAction?: ReactNode | undefined;
  trailing?: ReactNode | undefined;
};

export function AuthField({
  id,
  label,
  icon: Icon,
  error,
  labelAction,
  trailing,
  className,
  ...inputProps
}: AuthFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id} className="text-foreground">
          {label}
        </Label>
        {labelAction}
      </div>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          />
        )}
        <Input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'bg-background focus-visible:border-primary h-12 rounded-xl border border-slate-300 text-base md:text-base',
            Icon && 'pl-11',
            trailing && 'pr-12',
            className,
          )}
          {...inputProps}
        />
        {trailing && (
          <div className="absolute top-1/2 right-2 -translate-y-1/2">
            {trailing}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

type PasswordToggleProps = {
  label: string;
  visible: boolean;
  disabled?: boolean | undefined;
  onToggle: () => void;
};

export function PasswordToggle({
  label,
  visible,
  disabled,
  onToggle,
}: PasswordToggleProps) {
  const Icon = visible ? EyeOff : Eye;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      disabled={disabled}
      onClick={onToggle}
      aria-label={`${visible ? 'Hide' : 'Show'} ${label}`}
      aria-pressed={visible}
      className="text-muted-foreground"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
