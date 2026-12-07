'use client';

import { AuthShowcase } from '@/features/auth/components/login/auth-showcase';
import { AuthStage } from '@/features/auth/components/login/auth-stages';
import { ForgotOtpForm } from '@/features/auth/components/login/forgot-otp-form';
import { ForgotPhoneForm } from '@/features/auth/components/login/forgot-phone-form';
import { LoginForm } from '@/features/auth/components/login/login-form';
import { ResetPasswordForm } from '@/features/auth/components/login/reset-password-form';
import { ResetSuccess } from '@/features/auth/components/login/reset-success';
import { useState } from 'react';

export function Login() {
  const [stage, setStage] = useState<AuthStage>('login');
  const [phone, setPhone] = useState('');
  const [resetToken, setResetToken] = useState('');

  const goToLogin = () => {
    setPhone('');
    setResetToken('');
    setStage('login');
  };

  const renderStage = () => {
    switch (stage) {
      case 'login':
        return <LoginForm onForgotPassword={() => setStage('forgot-phone')} />;
      case 'forgot-phone':
        return (
          <ForgotPhoneForm
            onOtpSent={(sentPhone) => {
              setPhone(sentPhone);
              setStage('forgot-otp');
            }}
            onBackToLogin={goToLogin}
          />
        );
      case 'forgot-otp':
        return (
          <ForgotOtpForm
            phone={phone}
            onVerified={(token) => {
              setResetToken(token);
              setStage('forgot-reset');
            }}
            onChangePhone={() => setStage('forgot-phone')}
          />
        );
      case 'forgot-reset':
        return (
          <ResetPasswordForm
            resetToken={resetToken}
            onReset={() => {
              setPhone('');
              setResetToken('');
              setStage('forgot-success');
            }}
          />
        );
      case 'forgot-success':
        return <ResetSuccess onBackToLogin={goToLogin} />;
    }
  };

  return (
    <main className="bg-background mx-auto grid min-h-dvh max-w-6xl lg:grid-cols-2">
      <AuthShowcase stage={stage} />
      <section
        aria-label="Authentication form"
        className="relative isolate flex items-center justify-center overflow-hidden px-5 py-10 sm:px-10 lg:px-16 lg:py-16"
      >
        <div
          key={stage}
          className="animate-in fade-in-0 slide-in-from-right-4 w-full max-w-md duration-300 motion-reduce:animate-none"
        >
          {renderStage()}
        </div>
      </section>
    </main>
  );
}

export default Login;
