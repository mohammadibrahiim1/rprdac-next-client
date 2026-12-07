'use client';

import { useQuery } from '@tanstack/react-query';
import {
  notificationService,
  type FetchNotificationsParams,
} from '../services/notification.service';

export const NOTIFICATION_QUERY_KEYS = {
  all: ['notifications'] as const,
  list: (params: FetchNotificationsParams) =>
    ['notifications', 'list', params] as const,
};

export function useNotifications(
  params: FetchNotificationsParams = {},
  enabled = true,
) {
  return useQuery({
    queryKey: NOTIFICATION_QUERY_KEYS.list(params),
    queryFn: () => notificationService.getAll(params),
    enabled,
    staleTime: 30 * 1000,
    retry: (failureCount, error: unknown) => {
      const status = (error as { status?: number })?.status;
      if (status === 401 || status === 403) return false;
      return failureCount < 1;
    },
  });
}
