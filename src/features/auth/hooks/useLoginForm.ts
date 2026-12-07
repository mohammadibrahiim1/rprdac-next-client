'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { extractErrorMessage } from '@/lib/api/api-error';
import { useAuthMutations } from '@/features/auth/hooks/useAuth';
import { loginSchema, LoginValues } from '../schemas/login.schema';

function getSafeRedirectPath(rawNext: string | null): string {
  if (!rawNext) return '/';
  // Open redirect এড়াতে কেবল relative internal path (/ দিয়ে শুরু, কিন্তু // দিয়ে নয়) অনুমতি দেওয়া হয়েছে
  if (rawNext.startsWith('/') && !rawNext.startsWith('//')) {
    return rawNext;
  }
  return '/';
}

export const useLoginForm = () => {
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileWidgetKey, setTurnstileWidgetKey] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginMutation } = useAuthMutations();

  const redirectTo = getSafeRedirectPath(searchParams.get('next'));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: '',
      password: '',
    },
  });

  const isSubmitting = loginMutation.isPending;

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

  const onSubmit = async (data: LoginValues) => {
    setFormError(null);
    setIsSignedIn(false);

    if (!turnstileToken) {
      setFormError('Please complete the security verification.');
      return;
    }

    const normalizedPhone = data.phone.startsWith('88')
      ? data.phone
      : `88${data.phone}`;

    const payload = {
      phone: normalizedPhone,
      password: data.password,
      cfTurnstileToken: turnstileToken,
      turnstileToken,
    };

    try {
      await loginMutation.mutateAsync(payload);
      setIsSignedIn(true);
      router.replace(redirectTo);
      router.refresh();
    } catch (error: unknown) {
      setFormError(
        extractErrorMessage(error, 'Invalid phone number or password'),
      );
    } finally {
      // Turnstile tokens are single-use, so remount the widget for a fresh token.
      resetTurnstile();
    }
  };

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    formError,
    isSignedIn,
    setTurnstileToken: handleTurnstileVerify,
    resetTurnstile,
    turnstileWidgetKey,
  };
};
