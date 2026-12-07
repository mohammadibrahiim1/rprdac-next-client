import * as z from 'zod';

export const loginSchema = z.object({
  phone: z
    .string()
    .nonempty('Phone number is required')
    .transform((val) => val.replace(/[- ]/g, ''))
    .pipe(
      z.string().regex(/^01[3-9]\d{8}$/, 'Enter a valid 11-digit phone number'),
    ),
  password: z.string().nonempty('Password is required'),
});

export type LoginValues = z.infer<typeof loginSchema>;
