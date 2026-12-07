import { ArrowRight, CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ResetSuccessProps = {
  onBackToLogin: () => void;
};

export function ResetSuccess({ onBackToLogin }: ResetSuccessProps) {
  return (
    <div className="space-y-8 text-center">
      <span className="bg-accent text-primary mx-auto flex size-16 items-center justify-center rounded-full">
        <CircleCheck aria-hidden="true" className="size-8" />
      </span>

      <header className="space-y-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          সফলভাবে পরিবর্তন হয়েছে
        </h1>
        <p className="text-muted-foreground text-sm leading-6">
          এখন আপনার নতুন পাসওয়ার্ড দিয়ে লগইন করুন।
        </p>
      </header>

      <Button
        type="button"
        onClick={onBackToLogin}
        className="h-12 w-full rounded-xl text-base font-semibold"
      >
        লগইন করুন
        <ArrowRight aria-hidden="true" />
      </Button>
    </div>
  );
}
