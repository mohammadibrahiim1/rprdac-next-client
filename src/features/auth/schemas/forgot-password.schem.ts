import * as z from 'zod';

const BD_MOBILE_PATTERN = /^01[3-9]\d{8}$/;

const phoneSchema = (message: string) =>
  z.string().trim().regex(BD_MOBILE_PATTERN, message);

export const forgotPhoneSchema = z.object({
  phone: phoneSchema('সঠিক ১১ ডিজিটের ফোন নম্বর দিন'),
});
export type ForgotPhoneValues = z.infer<typeof forgotPhoneSchema>;
