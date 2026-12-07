'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  Circle,
  CircleCheck,
  LoaderCircle,
  Lock,
} from 'lucide-react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { extractErrorMessage } from '@/lib/api/api-error';
import { useAuthMutations } from '@/features/auth/hooks/useAuth';

import { cn } from '@/lib/utils';
import { AuthField, PasswordToggle } from './auth-field';
import { FormAlert } from './form-alert';
import {
  resetPasswordSchema,
  ResetPasswordValues,
} from '../../schemas/reset-password.schema';

type ResetPasswordFormProps = {
  resetToken: string;
  onReset: () => void;
};

export function ResetPasswordForm({
  resetToken,
  onReset,
}: ResetPasswordFormProps) {
  const { resetPasswordMutation } = useAuthMutations();

  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const isSubmitting = resetPasswordMutation.isPending;
  const newPassword =
    useWatch({
      control,
      name: 'newPassword',
      defaultValue: '',
    }) ?? '';

  const passwordRules = [
    { label: 'কমপক্ষে ৬ অক্ষর', isMet: newPassword.length >= 6 },
    { label: 'একটি বড় হাতের অক্ষর (A-Z)', isMet: /[A-Z]/.test(newPassword) },
    { label: 'একটি সংখ্যা (0-9)', isMet: /\d/.test(newPassword) },
  ];

  const onSubmit = async (values: ResetPasswordValues) => {
    setFormError(null);
    setStatusMessage(null);

    if (!resetToken) {
      setFormError('OTP যাচাই সেশন পাওয়া যায়নি। আবার OTP ভেরিফাই করুন।');
      return;
    }

    try {
      const response = await resetPasswordMutation.mutateAsync({
        otp: resetToken,
        newPassword: values.newPassword,
      });

      setStatusMessage(response?.message || 'পাসওয়ার্ড সফলভাবে আপডেট হয়েছে।');
      onReset();
    } catch (error: unknown) {
      setFormError(
        extractErrorMessage(
          error,
          'পাসওয়ার্ড পরিবর্তন করা যায়নি। আবার চেষ্টা করুন।',
        ),
      );
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          নতুন পাসওয়ার্ড
        </h1>
        <p className="text-muted-foreground text-sm leading-6">
          নতুন পাসওয়ার্ড দিন এবং নিশ্চিত করুন
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Controller
          name="newPassword"
          control={control}
          render={({ field }) => (
            <AuthField
              {...field}
              id="new-password"
              label="নতুন পাসওয়ার্ড"
              icon={Lock}
              type={showNewPassword ? 'text' : 'password'}
              autoComplete="new-password"
              autoFocus
              placeholder="••••••••"
              disabled={isSubmitting}
              error={errors.newPassword?.message}
              onChange={(e) => {
                if (formError) setFormError(null);
                field.onChange(e);
              }}
              trailing={
                <PasswordToggle
                  label="new password"
                  visible={showNewPassword}
                  disabled={isSubmitting}
                  onToggle={() => setShowNewPassword((visible) => !visible)}
                />
              }
            />
          )}
        />

        <ul aria-label="পাসওয়ার্ডের শর্ত" className="grid gap-2 sm:grid-cols-3">
          {passwordRules.map((rule) => {
            const Icon = rule.isMet ? CircleCheck : Circle;

            return (
              <li
                key={rule.label}
                className={cn(
                  'flex items-center gap-2 text-sm',
                  rule.isMet ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{rule.label}</span>
              </li>
            );
          })}
        </ul>

        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <AuthField
              {...field}
              id="confirm-password"
              label="পাসওয়ার্ড নিশ্চিত করুন"
              icon={Lock}
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="••••••••"
              disabled={isSubmitting}
              error={errors.confirmPassword?.message}
              onChange={(e) => {
                if (formError) setFormError(null);
                field.onChange(e);
              }}
              trailing={
                <PasswordToggle
                  label="confirm password"
                  visible={showConfirmPassword}
                  disabled={isSubmitting}
                  onToggle={() => setShowConfirmPassword((visible) => !visible)}
                />
              }
            />
          )}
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
              পাসওয়ার্ড আপডেট হচ্ছে...
            </>
          ) : (
            <>
              পাসওয়ার্ড আপডেট করুন
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
