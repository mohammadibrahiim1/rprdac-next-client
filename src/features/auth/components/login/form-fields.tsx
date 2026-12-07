import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, type LucideIcon } from 'lucide-react';
import { Label } from '../../../../components/ui/label';
import { Input } from '../../../../components/ui/input';
import { cn } from '@/lib/utils';

type FieldShellProps = {
  id: string;
  label: string;
  error?: string | undefined;
  labelAction?: ReactNode;
  children: ReactNode;
};

function FieldShell({
  id,
  label,
  error,
  labelAction,
  children,
}: FieldShellProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        {labelAction}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-destructive text-sm font-medium"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

type TextFieldProps = Omit<ComponentProps<typeof Input>, 'id'> & {
  id?: string | undefined;
  label: string;
  icon: LucideIcon;
  error?: string | undefined;
  labelAction?: ReactNode;
};

export function TextField({
  id: providedId,
  label,
  icon: Icon,
  error,
  labelAction,
  className,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;

  return (
    <FieldShell id={id} label={label} error={error} labelAction={labelAction}>
      <div className="relative">
        <Icon
          aria-hidden="true"
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
        />
        <Input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn('h-11 pl-9', className)}
          {...inputProps}
        />
      </div>
    </FieldShell>
  );
}

type PasswordFieldProps = Omit<TextFieldProps, 'icon' | 'type'>;

export function PasswordField({
  id: providedId,
  label,
  error,
  labelAction,
  className,
  disabled,
  ...inputProps
}: PasswordFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const [isVisible, setIsVisible] = useState(false);
  const ToggleIcon = isVisible ? EyeOff : Eye;

  return (
    <FieldShell id={id} label={label} error={error} labelAction={labelAction}>
      <div className="relative">
        <Lock
          aria-hidden="true"
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
        />
        <Input
          id={id}
          type={isVisible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          disabled={disabled}
          className={cn('h-11 pr-11 pl-9', className)}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          disabled={disabled}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute top-1/2 right-1 flex size-9 -translate-y-1/2 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50"
        >
          <ToggleIcon aria-hidden="true" className="size-4" />
        </button>
      </div>
    </FieldShell>
  );
}
