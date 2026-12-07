'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  studentAuthService,
  type StudentLoginPayload,
} from '../services/student-auth.service';

export const STUDENT_AUTH_QUERY_KEYS = {
  currentStudent: ['studentAuth', 'currentStudent'] as const,
};

export function useCurrentStudent(enabled = true) {
  return useQuery({
    queryKey: STUDENT_AUTH_QUERY_KEYS.currentStudent,
    queryFn: studentAuthService.getCurrentStudent,
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error: unknown) => {
      const status = (error as { status?: number })?.status;
      if (status === 401 || status === 403) return false;
      return failureCount < 1;
    },
  });
}

export function useStudentAuthMutations() {
  const queryClient = useQueryClient();

  return {
    studentLoginMutation: useMutation({
      mutationFn: (payload: StudentLoginPayload) =>
        studentAuthService.login(payload),
      onSuccess: async (data) => {
        queryClient.clear();
        if (data?.student) {
          queryClient.setQueryData(
            STUDENT_AUTH_QUERY_KEYS.currentStudent,
            data.student,
          );
        } else {
          await queryClient.invalidateQueries({
            queryKey: STUDENT_AUTH_QUERY_KEYS.currentStudent,
          });
        }
      },
    }),

    studentLogoutMutation: useMutation({
      mutationFn: () => studentAuthService.logout(),
      onSettled: () => {
        queryClient.setQueryData(STUDENT_AUTH_QUERY_KEYS.currentStudent, null);
        queryClient.clear();
      },
    }),
  };
}
