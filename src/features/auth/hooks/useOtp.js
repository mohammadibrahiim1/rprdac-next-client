import { useState } from 'react';
import { toast } from 'react-hot-toast';

import { sendOtp, verifyOtp, clearMessage } from '../state/authSlice';
import { getFormattedPhone } from '../utils/getFormattedPhone';
import { useSelector } from 'react-redux';

export default function useOtp({
  dispatch,
  watchPhone,
  getValues,
  trigger,
  startCountdown,
  setStep,
}) {
  const [otpLoading, setOtpLoading] = useState(false);
  const { sessionToken } = useSelector((state) => state?.auth);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileWidgetKey, setTurnstileWidgetKey] = useState(0);

  //sent otp
  const handleSendOtp = async () => {
    const isValid = await trigger('phone');

    if (!isValid) return;

    setOtpLoading(true);

    try {
      const formattedPhone = getFormattedPhone(watchPhone);

      await dispatch(
        sendOtp({
          phone: formattedPhone,
          turnstileToken: turnstileToken,
          purpose: 'register',
        }),
      ).unwrap();

      toast.success('OTP sent successfully.');
      setStep(2);
      startCountdown(60);
      dispatch(clearMessage());
    } catch (error) {
      toast.error(error || 'Failed to send OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  // resend otp
  const handleResendOtp = async () => {
    setOtpLoading(true);

    try {
      const formattedPhone = getFormattedPhone(watchPhone);

      await dispatch(
        sendOtp({
          phone: formattedPhone,
          turnstileToken: turnstileToken,
          purpose: 'register',
        }),
      ).unwrap();

      toast.success('OTP resent successfully.');
      startCountdown(60);
    } catch (error) {
      toast.error(error?.message || 'Failed to resend OTP.');
    } finally {
      setOtpLoading(false);
    }
  };

  // verify otp with session token
  const handleVerifyOtp = async () => {
    const otp = getValues('otp');

    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setOtpLoading(true);
    try {
      const formattedPhone = getFormattedPhone(watchPhone);

      await dispatch(
        verifyOtp({
          phone: formattedPhone,
          otp,
          sessionToken: sessionToken,
          purpose: 'register',
        }),
      ).unwrap();

      toast.success('Phone number verified successfully!');

      setStep(3);
    } catch (error) {
      toast.error(error?.message || 'Verification failed');
    } finally {
      setOtpLoading(false);
    }
  };

  return {
    otpLoading,
    handleSendOtp,
    handleResendOtp,
    handleVerifyOtp,
    turnstileToken,
    setTurnstileToken,
    setTurnstileWidgetKey,
    turnstileWidgetKey,
  };
}
