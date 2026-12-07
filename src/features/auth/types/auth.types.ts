export interface AuthUser {
  _id?: string;
  userId?: string;
  userName?: string;
  userType?: string;
  role?: string;
  phone?: string;
  profilePicture?: string;
  location?: unknown;
  [key: string]: unknown;
}

export interface SendOtpPayload {
  phone: string;
  purpose: string;
  turnstileToken?: string;
}

export interface SendOtpResponse {
  phone?: string;
  sessionToken?: string;
  otpExpiresAt?: string;
  message?: string;
}

export interface VerifyOtpPayload {
  phone: string;
  otp: string;
  purpose: string;
}

export interface BasicMessageResponse {
  success?: boolean;
  message?: string;
}

export interface RegisterPayload {
  formData: FormData;
  turnstileToken?: string;
}

export interface LoginPayload {
  phone: string;
  password: string;
  cfTurnstileToken?: string;
  turnstileToken?: string;
}

export interface LoginResponse {
  success?: boolean;
  user: AuthUser;
  accessToken?: string;
  message?: string;
}

export interface RefreshTokenResponse {
  success?: boolean;
  user?: AuthUser;
  accessToken?: string;
}

export interface CurrentUserResponse {
  success?: boolean;
  user?: AuthUser;
}

export interface ForgotPasswordPayload {
  phone: string;
  turnstileToken?: string;
}

export interface ForgotPasswordResponse {
  sessionToken?: string;
  expiresAt?: string;
  phone: string;
  message: string;
}

export interface ResetPasswordPayload {
  otp: string;
  newPassword: string;
  turnstileToken?: string;
}
