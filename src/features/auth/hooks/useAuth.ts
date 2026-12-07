'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import type {
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  SendOtpPayload,
  VerifyOtpPayload,
} from '../types/auth.types';

export const AUTH_QUERY_KEYS = {
  currentUser: ['auth', 'currentUser'] as const,
};

export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: AUTH_QUERY_KEYS.currentUser,
    queryFn: authService.getCurrentUser,
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error: unknown) => {
      const status = (error as { status?: number })?.status;
      if (status === 401 || status === 403) return false;
      return failureCount < 1;
    },
  });
}

export function useAuthMutations() {
  const queryClient = useQueryClient();

  return {
    initCsrfMutation: useMutation({
      mutationFn: () => authService.initCsrfSession(),
    }),
    sendOtpMutation: useMutation({
      mutationFn: (payload: SendOtpPayload) => authService.sendOtp(payload),
    }),
    verifyOtpMutation: useMutation({
      mutationFn: (payload: VerifyOtpPayload) => authService.verifyOtp(payload),
    }),
    registerMutation: useMutation({
      mutationFn: (payload: RegisterPayload) => authService.register(payload),
    }),

    loginMutation: useMutation({
      mutationFn: (payload: LoginPayload) => authService.login(payload),
      onSuccess: async (data) => {
        queryClient.clear();
        if (data.user) {
          queryClient.setQueryData(AUTH_QUERY_KEYS.currentUser, data.user);
        } else {
          await queryClient.invalidateQueries({
            queryKey: AUTH_QUERY_KEYS.currentUser,
          });
        }
      },
    }),

    logoutMutation: useMutation({
      mutationFn: () => authService.logout(),
      onSettled: () => {
        queryClient.setQueryData(AUTH_QUERY_KEYS.currentUser, null);
        queryClient.clear();
      },
    }),
    forgotPasswordMutation: useMutation({
      mutationFn: (payload: ForgotPasswordPayload) =>
        authService.forgotPassword(payload),
    }),
    resetPasswordMutation: useMutation({
      mutationFn: (payload: ResetPasswordPayload) =>
        authService.resetPassword(payload),
    }),
  };
}
