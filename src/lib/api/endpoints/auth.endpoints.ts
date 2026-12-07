export const AUTH_ENDPOINTS = {
  csrf: '/auth/csrf',
  sendOtp: '/auth/send-otp',
  verifyOtp: '/auth/verify-otp',
  register: '/auth/register',
  login: '/auth/login',
  refresh: '/auth/refresh',
  me: '/auth/me',
  logout: '/auth/logout',
  removeFcmToken: '/auth/remove-fcm-token',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
} as const;
