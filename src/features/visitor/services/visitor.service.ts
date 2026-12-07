import { apiRequest } from '@/lib/api/api-client';

export interface VisitorCountResponse {
  success: boolean;
  count: number;
  message?: string;
}

export interface IncrementVisitorResponse {
  success: boolean;
  message: string;
  count?: number;
}

export const visitorService = {
  getVisitCount: () =>
    apiRequest<VisitorCountResponse>('/visitor/all', { method: 'GET' }),

  incrementVisitCount: (sessionId: string) =>
    apiRequest<IncrementVisitorResponse>('/visitor/post', {
      method: 'POST',
      body: { sessionId },
    }),
};
