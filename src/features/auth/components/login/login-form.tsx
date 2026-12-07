import { useState } from 'react';
import { ArrowRight, LoaderCircle, Lock, Phone } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { Button } from '../../../../components/ui/button';
import { TurnstileWidget } from './turnstile-widget';
import { useLoginForm } from '../../hooks/useLoginForm';
import { AuthField, linkButtonClassName, PasswordToggle } from './auth-field';
import { FormAlert } from './form-alert';
import Link from 'next/link';

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_API_TURNSTILE_SITE_KEY?.trim() ?? '';

interface LoginFormProps {
  onForgotPassword: () => void;
}

export function LoginForm({ onForgotPassword }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    formError,
    isSignedIn,
    setTurnstileToken,
    resetTurnstile,
    turnstileWidgetKey,
  } = useLoginForm();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Sign in
        </h1>
        <p className="text-muted-foreground text-sm leading-6">
          Use your registered phone number and password.
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <AuthField
              {...field}
              id="login-phone"
              label="Phone number"
              icon={Phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              disabled={isSubmitting}
              error={errors.phone?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <AuthField
              {...field}
              id="login-password"
              label="Password"
              icon={Lock}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              disabled={isSubmitting}
              error={errors.password?.message}
              labelAction={
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className={linkButtonClassName}
                >
                  Forgot password?
                </button>
              }
              trailing={
                <PasswordToggle
                  label="password"
                  visible={showPassword}
                  disabled={isSubmitting}
                  onToggle={() => setShowPassword((visible) => !visible)}
                />
              }
            />
          )}
        />

        <TurnstileWidget
          key={turnstileWidgetKey}
          siteKey={TURNSTILE_SITE_KEY}
          action="user_login"
          onVerify={setTurnstileToken}
          onExpire={resetTurnstile}
          onError={() => setTurnstileToken('')}
        />

        {formError && <FormAlert tone="error">{formError}</FormAlert>}
        {isSignedIn && (
          <FormAlert tone="success">Welcome back! You are signed in.</FormAlert>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl text-base font-semibold"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="text-muted-foreground text-center text-sm">
        New to RPDAC?{' '}
        <Link href="/register" className={linkButtonClassName}>
          Create an account
        </Link>
      </p>
    </div>
  );
}
