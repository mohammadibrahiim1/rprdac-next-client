import { useState } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

type TurnstileStatus = 'idle' | 'verified' | 'expired' | 'error';

type TurnstileWidgetProps = {
  siteKey: string;
  action?: string | undefined;
  onVerify: (token: string) => void;
  onExpire?: (() => void) | undefined;
  onError?: (() => void) | undefined;
};

export function TurnstileWidget({
  siteKey,
  action,
  onVerify,
  onExpire,
  onError,
}: TurnstileWidgetProps) {
  const [status, setStatus] = useState<TurnstileStatus>('idle');
  const normalizedSiteKey = siteKey.trim();

  if (!normalizedSiteKey) {
    return (
      <div
        role="alert"
        className="border-destructive/40 bg-destructive/5 text-destructive flex items-center justify-center gap-2 rounded-md border px-3 py-3 text-sm font-medium"
      >
        <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
        <span>Security verification is not configured.</span>
      </div>
    );
  }

  const statusMessage =
    status === 'expired'
      ? 'Verification expired. Please verify again.'
      : status === 'error'
        ? 'Security check failed to load. Please retry.'
        : undefined;

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-foreground text-sm leading-none font-medium">
          Security verification
        </span>

        {status === 'verified' ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Verified
          </span>
        ) : (
          <span className="text-muted-foreground text-xs">
            Protected by Cloudflare
          </span>
        )}
      </div>

      <div className="min-h-15.25 w-full overflow-hidden rounded-md">
        <Turnstile
          siteKey={normalizedSiteKey}
          className="w-full"
          style={{ width: '100%' }}
          options={{
            ...(action ? { action } : {}),
            theme: 'light',
            size: 'flexible',
            appearance: 'always',
          }}
          onSuccess={(token) => {
            setStatus('verified');
            onVerify(token);
          }}
          onExpire={() => {
            setStatus('expired');
            onExpire?.();
          }}
          onError={() => {
            setStatus('error');
            onError?.();
          }}
        />
      </div>

      <AnimatePresence initial={false}>
        {statusMessage && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-destructive text-sm font-medium"
          >
            {statusMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default TurnstileWidget;
