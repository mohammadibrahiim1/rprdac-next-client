'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, LoaderCircle, Smartphone } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

import { useAuthMutations } from '@/features/auth/hooks/useAuth';

import useCountdown from '@/features/auth/hooks/useCountDown';
import { FormAlert } from './form-alert';
import { linkButtonClassName } from './auth-field';
import { TurnstileWidget } from './turnstile-widget';
import { OTP_LENGTH, otpSchema, OtpValues } from '../../schemas/otp.schema';
import { extractErrorMessage } from '@/lib/api/api-error';
import { getTurnstileSiteKey } from '@/lib/api/api-config';

const RESEND_COOLDOWN_SECONDS = 60;

const TURNSTILE_SITE_KEY = getTurnstileSiteKey().trim();

const OTP_SLOT_INDEXES = Array.from(
  { length: OTP_LENGTH },
  (_, index) => index,
);

type ForgotOtpFormProps = {
  phone: string;
  onVerified: (resetToken: string) => void;
  onChangePhone: () => void;
};

export function ForgotOtpForm({
  phone,
  onVerified,
  onChangePhone,
}: ForgotOtpFormProps) {
  const { verifyOtpMutation, forgotPasswordMutation } = useAuthMutations();

  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileWidgetKey, setTurnstileWidgetKey] = useState(0);

  const { countdown, startCountdown, isResendEnabled } = useCountdown(
    RESEND_COOLDOWN_SECONDS,
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  const isVerifying = verifyOtpMutation.isPending;
  const isResending = forgotPasswordMutation.isPending;
  const isBusy = isVerifying || isResending;

  const resetTurnstile = () => {
    setTurnstileToken('');
    setTurnstileWidgetKey((prev) => prev + 1);
  };

  // 1. Verify OTP
  const onSubmit = async ({ otp }: OtpValues) => {
    setFormError(null);
    setStatusMessage(null);

    try {
      const response = await verifyOtpMutation.mutateAsync({
        phone,
        otp,
        purpose: 'password_reset',
      });

      setStatusMessage(response?.message || 'OTP সফলভাবে যাচাই হয়েছে।');
      onVerified(otp);
    } catch (error: unknown) {
      setFormError(
        extractErrorMessage(error, 'OTP যাচাই করা যায়নি। আবার চেষ্টা করুন।'),
      );
    }
  };

  // 2. Resend OTP (Turnstile টোকেনসহ)
  const resendOtp = async () => {
    setFormError(null);
    setStatusMessage(null);

    if (!turnstileToken) {
      setFormError('নতুন OTP পাঠাতে নিরাপত্তা যাচাই সম্পন্ন করুন।');
      return;
    }

    try {
      const response = await forgotPasswordMutation.mutateAsync({
        phone,
        turnstileToken,
      });

      startCountdown(RESEND_COOLDOWN_SECONDS);
      setStatusMessage(response?.message || 'নতুন OTP পাঠানো হয়েছে।');
    } catch (error: unknown) {
      setFormError(
        extractErrorMessage(error, 'নতুন OTP পাঠানো যায়নি। আবার চেষ্টা করুন।'),
      );
    } finally {
      resetTurnstile();
    }
  };

  const canResend = isResendEnabled && !isBusy && Boolean(turnstileToken);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          ভেরিফিকেশন
        </h1>
        <p className="text-muted-foreground text-sm leading-6">
          OTP কোড দিয়ে আপনার নম্বর যাচাই করুন
        </p>
      </header>

      <div className="border-border bg-muted/60 flex items-center justify-between gap-3 rounded-xl border p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="bg-accent text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
            <Smartphone aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-muted-foreground text-sm">কোড পাঠানো হয়েছে</p>
            <p className="text-foreground font-semibold tabular-nums">
              {phone}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onChangePhone}
          disabled={isBusy}
          className={`${linkButtonClassName} shrink-0 disabled:opacity-50`}
        >
          পরিবর্তন
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <Controller
          name="otp"
          control={control}
          render={({ field }) => (
            <div className="space-y-3">
              <Label htmlFor="otp-code" className="text-foreground">
                OTP কোড
              </Label>
              <InputOTP
                id="otp-code"
                maxLength={OTP_LENGTH}
                value={field.value}
                onChange={(val) => {
                  if (formError) setFormError(null);
                  field.onChange(val);
                }}
                onBlur={field.onBlur}
                disabled={isBusy}
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                aria-invalid={errors.otp ? true : undefined}
                aria-describedby={errors.otp ? 'otp-code-error' : undefined}
                containerClassName="justify-center"
              >
                <InputOTPGroup>
                  {OTP_SLOT_INDEXES.map((index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="size-12 text-lg font-semibold"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
              {errors.otp && (
                <p
                  id="otp-code-error"
                  role="alert"
                  className="text-destructive text-center text-sm"
                >
                  {errors.otp.message}
                </p>
              )}
            </div>
          )}
        />

        {/* Resend করার জন্য Turnstile (টাইমার শেষ হলে দেখাবে) */}
        {isResendEnabled && (
          <TurnstileWidget
            key={turnstileWidgetKey}
            siteKey={TURNSTILE_SITE_KEY}
            action="forgot_password"
            onVerify={(token) => {
              setTurnstileToken(token);
              if (formError) setFormError(null);
            }}
            onExpire={resetTurnstile}
            onError={() => setTurnstileToken('')}
          />
        )}

        {formError && <FormAlert tone="error">{formError}</FormAlert>}
        {statusMessage && <FormAlert tone="success">{statusMessage}</FormAlert>}

        <Button
          type="submit"
          disabled={isBusy}
          className="h-12 w-full rounded-xl text-base font-semibold"
        >
          {isVerifying ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              যাচাই করা হচ্ছে...
            </>
          ) : (
            <>
              যাচাই করুন
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        কোড পাননি?{' '}
        <button
          type="button"
          onClick={resendOtp}
          disabled={!canResend}
          className={`${linkButtonClassName} tabular-nums disabled:pointer-events-none disabled:no-underline disabled:opacity-50`}
        >
          {isResending
            ? 'পাঠানো হচ্ছে...'
            : countdown > 0
              ? `আবার পাঠান (${countdown}s)`
              : 'আবার পাঠান'}
        </button>
      </p>
    </div>
  );
}
