import { apiRequest } from '@/lib/api/api-client';
import type {
  AuthUser,
  BasicMessageResponse,
  CurrentUserResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  LoginPayload,
  LoginResponse,
  RefreshTokenResponse,
  RegisterPayload,
  ResetPasswordPayload,
  SendOtpPayload,
  SendOtpResponse,
  VerifyOtpPayload,
} from '../types/auth.types';
import { AUTH_ROUTES } from '@/lib/api/api-config';

export const authService = {
  initCsrfSession: () => apiRequest<unknown>(AUTH_ROUTES.csrf),

  sendOtp: (payload: SendOtpPayload) =>
    apiRequest<SendOtpResponse>(AUTH_ROUTES.sendOtp, {
      method: 'POST',
      body: payload,
      turnstileToken: payload.turnstileToken,
    }),

  verifyOtp: (payload: VerifyOtpPayload) =>
    apiRequest<BasicMessageResponse>(AUTH_ROUTES.verifyOtp, {
      method: 'POST',
      body: payload,
    }),

  register: (payload: RegisterPayload) =>
    apiRequest<BasicMessageResponse>(AUTH_ROUTES.register, {
      method: 'POST',
      body: payload.formData,
      turnstileToken: payload.turnstileToken,
    }),

  login: (payload: LoginPayload) =>
    apiRequest<LoginResponse>(AUTH_ROUTES.login, {
      method: 'POST',
      body: payload,
      turnstileToken: payload.cfTurnstileToken ?? payload.turnstileToken,
    }),

  refreshAccessToken: () =>
    apiRequest<RefreshTokenResponse>(AUTH_ROUTES.refresh),

  getCurrentUser: async (): Promise<AuthUser | null> => {
    const res = await apiRequest<CurrentUserResponse>(AUTH_ROUTES.me);
    return res?.user ?? null;
  },

  logout: () =>
    apiRequest<BasicMessageResponse>(AUTH_ROUTES.logout, { method: 'POST' }),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    apiRequest<ForgotPasswordResponse>(AUTH_ROUTES.forgotPassword, {
      method: 'POST',
      body: payload,
      turnstileToken: payload.turnstileToken,
    }),

  resetPassword: (payload: ResetPasswordPayload) =>
    apiRequest<BasicMessageResponse>(AUTH_ROUTES.resetPassword, {
      method: 'PATCH',
      body: payload,
      turnstileToken: payload.turnstileToken,
    }),
};
