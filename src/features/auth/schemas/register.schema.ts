import * as z from 'zod';

export const registerSchema = z.object({
  userName: z
    .string()
    .min(2, 'নাম কমপক্ষে ২ অক্ষর হতে হবে')
    .max(50, 'নাম সর্বোচ্চ ৫০ অক্ষর হতে পারে')
    .nonempty('নাম আবশ্যক'),
  userType: z.string().nonempty('পদবী নির্বাচন করুন'),
  password: z
    .string()
    .min(6, 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে')
    .regex(/[A-Z]/, 'কমপক্ষে ১টি বড় হাতের অক্ষর থাকতে হবে')
    .regex(/[0-9]/, 'কমপক্ষে ১টি সংখ্যা থাকতে হবে')
    .nonempty('পাসওয়ার্ড আবশ্যক'),
  phone: z
    .string()
    .min(11, 'সঠিক ১১ ডিজিটের ফোন নম্বর দিন')
    .regex(/^01[3-9]\d{8}$/, 'সঠিক ১১ ডিজিটের ফোন নম্বর দিন'),
  otp: z.string().optional(),
});
