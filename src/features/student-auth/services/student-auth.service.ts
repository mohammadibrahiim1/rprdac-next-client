import { apiRequest } from '@/lib/api/api-client';
import { STUDENT_AUTH_ENDPOINTS } from '@/lib/api/endpoints';

export interface StudentAuthUser {
  id?: string;
  _id?: string;
  studentId?: string;
  name?: string;
  phone?: string;
  photo?: string;
  [key: string]: unknown;
}

export interface StudentLoginPayload {
  deviceId: string;
  studentId: string;
  phone: string;
  cfTurnstileToken: string;
}

export interface StudentLoginResponse {
  message?: string;
  student?: StudentAuthUser;
}

export interface StudentMeResponse {
  student?: StudentAuthUser;
}

export const studentAuthService = {
  login: (payload: StudentLoginPayload) =>
    apiRequest<StudentLoginResponse>(STUDENT_AUTH_ENDPOINTS.login, {
      method: 'POST',
      body: payload,
      turnstileToken: payload.cfTurnstileToken,
    }),

  getCurrentStudent: async (): Promise<StudentAuthUser | null> => {
    const res = await apiRequest<StudentMeResponse>(STUDENT_AUTH_ENDPOINTS.me, {
      method: 'GET',
    });
    return res?.student ?? null;
  },

  logout: () =>
    apiRequest<{ message?: string }>(STUDENT_AUTH_ENDPOINTS.logout, {
      method: 'POST',
    }),
};
