export type ForgotStage = 'forgot-phone' | 'forgot-otp' | 'forgot-reset';

export type AuthStage = 'login' | ForgotStage | 'forgot-success';

type StageContent = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const FORGOT_STEPS: ReadonlyArray<{
  stage: ForgotStage;
  label: string;
}> = [
  { stage: 'forgot-phone', label: 'ফোন যাচাই' },
  { stage: 'forgot-otp', label: 'OTP কোড' },
  { stage: 'forgot-reset', label: 'নতুন পাসওয়ার্ড' },
];

export const STAGE_CONTENT: Record<AuthStage, StageContent> = {
  login: {
    eyebrow: 'RPDAC admission preparation',
    title: 'Welcome back',
    description:
      'Sign in with your phone number to continue your admission preparation.',
    image: '/auth/login.png',
    imageAlt: 'Smartphone with a padlock and a checkmark',
  },
  'forgot-phone': {
    eyebrow: 'পাসওয়ার্ড পরিবর্তন · ধাপ ১ / ৩',
    title: 'পাসওয়ার্ড ভুলে গেছেন?',
    description:
      'চিন্তার কিছু নেই! আপনার রেজিস্টারকৃত ফোন নম্বর দিন, আমরা SMS এর মাধ্যমে একটি OTP পাঠাব।',
    image: '/auth/phone.png',
    imageAlt: 'Smartphone with a call icon and a speech bubble',
  },
  'forgot-otp': {
    eyebrow: 'পাসওয়ার্ড রিসেট · ধাপ ২ / ৩',
    title: 'ফোন নম্বর যাচাই করুন',
    description: 'আপনার ফোনে পাঠানো ৬ ডিজিটের OTP কোডটি নিচের ঘরগুলোতে দিন।',
    image: '/auth/otp.png',
    imageAlt: 'Smartphone receiving a one-time code message',
  },
  'forgot-reset': {
    eyebrow: 'পাসওয়ার্ড রিসেট · ধাপ ৩ / ৩',
    title: 'নতুন পাসওয়ার্ড সেট করুন',
    description:
      'নিরাপদ একটি পাসওয়ার্ড দিন। কমপক্ষে ৬ অক্ষর, একটি বড় হাতের অক্ষর এবং একটি সংখ্যা রাখুন।',
    image: '/auth/password.png',
    imageAlt: 'Shield with a key and a padlock',
  },
  'forgot-success': {
    eyebrow: 'সম্পন্ন',
    title: 'পাসওয়ার্ড পরিবর্তন হয়েছে',
    description: 'এখন আপনার নতুন পাসওয়ার্ড দিয়ে লগইন করতে পারবেন।',
    image: '/auth/login.png',
    imageAlt: 'Smartphone with a padlock and a checkmark',
  },
};

export function getActiveStepIndex(stage: AuthStage): number {
  if (stage === 'login') return -1;
  if (stage === 'forgot-success') return FORGOT_STEPS.length;
  return FORGOT_STEPS.findIndex((step) => step.stage === stage);
}
