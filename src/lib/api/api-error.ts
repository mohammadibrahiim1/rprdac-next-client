export interface AppApiError {
  message: string;
  status: number;
  code?: string;
}

export function createAppApiError(
  message: string,
  status = 500,
  code?: string,
): AppApiError {
  return {
    message,
    status,
    ...(code ? { code } : {}),
  };
}

export function isAppApiError(err: unknown): err is AppApiError {
  return (
    typeof err === 'object' &&
    err !== null &&
    'message' in err &&
    'status' in err
  );
}

export function extractErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const err = error as {
      message?: unknown;
      data?: { message?: unknown; error?: unknown };
    };

    if (typeof err.data?.message === 'string' && err.data.message.trim()) {
      return err.data.message;
    }

    if (typeof err.data?.error === 'string' && err.data.error.trim()) {
      return err.data.error;
    }

    if (typeof err.message === 'string' && err.message.trim()) {
      return err.message;
    }
  }

  return fallback;
}
