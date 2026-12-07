'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, LoaderCircle, Phone } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { extractErrorMessage } from '@/lib/api/api-error';
import { useAuthMutations } from '@/features/auth/hooks/useAuth';

import { FormAlert } from './form-alert';
import { AuthField } from './auth-field';
import { TurnstileWidget } from './turnstile-widget';
import {
  forgotPhoneSchema,
  ForgotPhoneValues,
} from '../../schemas/forgot-password.schem';
import { getTurnstileSiteKey } from '@/lib/api/api-config';

const TURNSTILE_SITE_KEY = getTurnstileSiteKey().trim();

type ForgotPhoneFormProps = {
  onOtpSent: (phone: string) => void;
  onBackToLogin: () => void;
};

export function ForgotPhoneForm({
  onOtpSent,
  onBackToLogin,
}: ForgotPhoneFormProps) {
  const { forgotPasswordMutation } = useAuthMutations();

  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileWidgetKey, setTurnstileWidgetKey] = useState(0);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPhoneValues>({
    resolver: zodResolver(forgotPhoneSchema),
    defaultValues: { phone: '' },
  });

  const isSubmitting = forgotPasswordMutation.isPending;

  const handleTurnstileVerify = (token: string) => {
    setTurnstileToken(token);
    if (token) {
      setFormError(null);
    }
  };

  const resetTurnstile = () => {
    setTurnstileToken('');
    setTurnstileWidgetKey((prev) => prev + 1);
  };

  const onSubmit = async ({ phone }: ForgotPhoneValues) => {
    setFormError(null);
    setStatusMessage(null);

    if (!turnstileToken) {
      setFormError('নিরাপত্তা যাচাই সম্পন্ন করুন।');
      return;
    }

    try {
      const response = await forgotPasswordMutation.mutateAsync({
        phone,
        turnstileToken,
      });

      setStatusMessage(response?.message || 'OTP পাঠানো হয়েছে।');
      onOtpSent(phone);
    } catch (error: unknown) {
      setFormError(
        extractErrorMessage(
          error,
          'OTP পাঠানো যায়নি। ফোন নম্বর যাচাই করে আবার চেষ্টা করুন।',
        ),
      );
    } finally {
      resetTurnstile();
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          পাসওয়ার্ড পরিবর্তন
        </h1>
        <p className="text-muted-foreground text-sm leading-6">
          আপনার রেজিস্টারকৃত ফোন নম্বর দিন
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <AuthField
              {...field}
              id="reset-phone"
              label="ফোন নম্বর"
              icon={Phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              autoFocus
              placeholder="01XXXXXXXXX"
              disabled={isSubmitting}
              error={errors.phone?.message}
            />
          )}
        />

        <TurnstileWidget
          key={turnstileWidgetKey}
          siteKey={TURNSTILE_SITE_KEY}
          action="forgot_password"
          onVerify={handleTurnstileVerify}
          onExpire={resetTurnstile}
          onError={() => setTurnstileToken('')}
        />

        {formError && <FormAlert tone="error">{formError}</FormAlert>}
        {statusMessage && <FormAlert tone="success">{statusMessage}</FormAlert>}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl text-base font-semibold"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              OTP পাঠানো হচ্ছে...
            </>
          ) : (
            <>
              OTP পাঠান
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <Button
        type="button"
        variant="ghost"
        onClick={onBackToLogin}
        disabled={isSubmitting}
        className="h-11 w-full rounded-xl text-sm font-semibold"
      >
        <ArrowLeft aria-hidden="true" />
        লগইন পেজে ফিরুন
      </Button>
    </div>
  );
}
