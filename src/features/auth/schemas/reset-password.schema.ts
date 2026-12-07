import * as z from 'zod';

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(6, 'কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন')
      .regex(/[A-Z]/, 'কমপক্ষে ১টি বড় হাতের অক্ষর থাকতে হবে')
      .regex(/\d/, 'কমপক্ষে ১টি সংখ্যা থাকতে হবে'),
    confirmPassword: z.string().min(1, 'পাসওয়ার্ড নিশ্চিত করুন'),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: 'পাসওয়ার্ড মিলছে না',
    path: ['confirmPassword'],
  });
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
