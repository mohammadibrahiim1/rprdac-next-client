'use client';

import {
  CheckCircle2,
  KeyRound,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import type { AuthStage } from './auth-stages';
import { cn } from '@/lib/utils';

type StageMeta = {
  badge: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  steps: string[];
  accentClass: string;
  orbClass: string;
};

const STAGE_META: Record<AuthStage, StageMeta> = {
  login: {
    badge: 'Account Access',
    title: 'Sign in securely',
    subtitle: 'Enter your registered phone number and password to continue.',
    icon: ShieldCheck,
    steps: ['Phone verification', 'Encrypted session', 'Instant access'],
    accentClass: 'text-primary bg-primary/10 border-primary/20',
    orbClass: 'bg-primary/15',
  },
  'forgot-phone': {
    badge: 'Recovery Step 1/3',
    title: 'ফোন নম্বর যাচাই',
    subtitle: 'আপনার রেজিস্টারকৃত নম্বরে ৬ সংখ্যার OTP কোড পাঠানো হবে।',
    icon: Phone,
    steps: ['নম্বর ইনপুট', 'নিরাপত্তা যাচাই', 'OTP প্রেরণ'],
    accentClass: 'text-sky-600 bg-sky-500/10 border-sky-500/20',
    orbClass: 'bg-sky-500/15',
  },
  'forgot-otp': {
    badge: 'Recovery Step 2/3',
    title: 'OTP ভেরিফিকেশন',
    subtitle: 'ফোনে আসা কোডটি দিয়ে পরিচয় নিশ্চিত করুন।',
    icon: KeyRound,
    steps: ['৬-ডিজিট কোড', 'সময়সীমা যাচাই', 'রিসেট অনুমতি'],
    accentClass: 'text-amber-600 bg-amber-500/10 border-amber-500/20',
    orbClass: 'bg-amber-500/15',
  },
  'forgot-reset': {
    badge: 'Recovery Step 3/3',
    title: 'নতুন পাসওয়ার্ড সেট করুন',
    subtitle: 'শক্তিশালী পাসওয়ার্ড দিয়ে আপনার অ্যাকাউন্ট সুরক্ষিত রাখুন।',
    icon: Lock,
    steps: ['নতুন পাসওয়ার্ড', 'কনফার্মেশন', 'সেশন আপডেট'],
    accentClass: 'text-indigo-600 bg-indigo-500/10 border-indigo-500/20',
    orbClass: 'bg-indigo-500/15',
  },
  'forgot-success': {
    badge: 'Completed',
    title: 'পাসওয়ার্ড সফলভাবে বদলেছে',
    subtitle: 'এখন নতুন পাসওয়ার্ড ব্যবহার করে সহজেই লগইন করতে পারবেন।',
    icon: CheckCircle2,
    steps: ['পাসওয়ার্ড আপডেটেড', 'নিরাপদ অ্যাকাউন্ট', 'লগইনের জন্য প্রস্তুত'],
    accentClass: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20',
    orbClass: 'bg-emerald-500/15',
  },
};

type AuthStageAnimationProps = {
  stage: AuthStage;
  className?: string;
};

export function AuthStageAnimation({
  stage,
  className,
}: AuthStageAnimationProps) {
  const current = STAGE_META[stage];
  const Icon = current.icon;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'border-border/70 bg-card/80 relative flex w-full max-w-md flex-col justify-between overflow-hidden rounded-3xl border p-6 shadow-sm backdrop-blur-sm sm:p-8',
        className,
      )}
    >
      {/* Ambient Animated Background Orbs */}
      <div
        key={`orb-${stage}`}
        className={cn(
          'pointer-events-none absolute -top-16 -right-16 size-48 animate-pulse rounded-full blur-3xl transition-colors duration-500 motion-reduce:animate-none',
          current.orbClass,
        )}
      />
      <div className="bg-muted/80 pointer-events-none absolute -bottom-20 -left-16 size-44 rounded-full blur-3xl" />

      {/* Stage Animated Content */}
      <div
        key={stage}
        className="animate-in fade-in-0 slide-in-from-bottom-3 relative z-10 space-y-6 duration-300 motion-reduce:animate-none"
      >
        {/* Top Badge */}
        <div className="border-border bg-background/90 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
          <Sparkles className="text-primary size-3.5" />
          <span>{current.badge}</span>
        </div>

        {/* Center Animated Emblem */}
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'flex size-16 shrink-0 items-center justify-center rounded-2xl border shadow-xs transition-transform duration-300 sm:size-20',
              current.accentClass,
              stage === 'forgot-success'
                ? 'scale-100'
                : 'animation-duration-[2.6s] animate-bounce motion-reduce:animate-none',
            )}
          >
            <Icon className="size-8 sm:size-10" strokeWidth={1.75} />
          </div>

          <div className="min-w-0 space-y-1">
            <h2 className="text-foreground text-xl font-semibold tracking-tight sm:text-2xl">
              {current.title}
            </h2>
            <p className="text-muted-foreground text-xs leading-5 sm:text-sm">
              {current.subtitle}
            </p>
          </div>
        </div>

        {/* Stage Progress Pills */}
        <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-3">
          {current.steps.map((step, idx) => (
            <div
              key={step}
              style={{ animationDelay: `${idx * 75}ms` }}
              className="border-border/80 bg-background/80 text-foreground/90 animate-in fade-in-0 zoom-in-95 flex items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-medium duration-300 motion-reduce:animate-none"
            >
              <span className="truncate">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
