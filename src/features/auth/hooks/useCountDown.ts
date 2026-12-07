import { useState, useEffect } from 'react';

export default function useCountdown(initialValue = 0) {
  const [countdown, setCountdown] = useState<number>(initialValue);
  const [isResendEnabled, setIsResendEnabled] = useState<boolean>(
    initialValue <= 0,
  );

  useEffect(() => {
    if (countdown <= 0) {
      setIsResendEnabled(true);
      return;
    }

    setIsResendEnabled(false);
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const startCountdown = (seconds = 60) => {
    setCountdown(seconds);
    setIsResendEnabled(false);
  };

  return {
    countdown,
    setCountdown,
    startCountdown,
    isResendEnabled,
    setIsResendEnabled,
  };
}
