import * as z from 'zod';

export const OTP_LENGTH = 6;

export const otpSchema = z.object({
  otp: z
    .string()
    .length(OTP_LENGTH, `OTP ${OTP_LENGTH} ডিজিট হতে হবে`)
    .regex(/^\d+$/, 'শুধু সংখ্যা দিন'),
});
export type OtpValues = z.infer<typeof otpSchema>;
