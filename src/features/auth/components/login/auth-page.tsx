import { useState } from 'react';
import type { AuthStage } from './auth-stages';
import { LoginForm } from './login-form';
import { ForgotPhoneForm } from './forgot-phone-form';
import { BrandWatermark } from './brand-watermark';
import { AuthShowcase } from './auth-showcase';
import { ResetSuccess } from './reset-success';
import { ResetPasswordForm } from './reset-password-form';
import { ForgotOtpForm } from './forgot-otp-form';

export function AuthPage() {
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
    <main className="bg-background grid min-h-dvh lg:grid-cols-2">
      <AuthShowcase stage={stage} />
      <section
        aria-label="Authentication form"
        className="relative isolate flex items-center justify-center overflow-hidden px-5 py-10 sm:px-10 lg:px-16 lg:py-16"
      >
        <BrandWatermark className="text-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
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
