import { apiRequest } from '@/lib/api/api-client';
import { NOTIFICATION_ENDPOINTS } from '@/lib/api/endpoints';

export interface FetchNotificationsParams {
  status?: string;
  page?: number;
  limit?: number;
  notificationType?: string;
}

export interface NotificationsResponse<T = unknown> {
  success?: boolean;
  data?: T[];
  pagination?: Record<string, unknown>;
  counts?: Record<string, number>;
  typeCounts?: Record<string, number>;
  message?: string;
}

export const notificationService = {
  getAll: (params: FetchNotificationsParams = {}) => {
    const searchParams = new URLSearchParams();
    searchParams.set('status', params.status || 'all');
    searchParams.set('page', String(params.page ?? 1));
    searchParams.set('limit', String(params.limit ?? 10));
    if (params.notificationType) {
      searchParams.set('notificationType', params.notificationType);
    }

    const query = searchParams.toString();
    const url = query
      ? `${NOTIFICATION_ENDPOINTS.list}?${query}`
      : NOTIFICATION_ENDPOINTS.list;

    return apiRequest<NotificationsResponse>(url, { method: 'GET' });
  },
};
