import * as z from 'zod';

const displayName = z
  .string()
  .trim()
  .min(4, 'Name must contain at least 4 characters')
  .max(50, 'Name is too long');

const email = z
  .email({
    error: 'Invalid email format',
  })
  .trim()
  .toLowerCase();

const password = z
  .string()
  .min(8, 'At least 8 characters')
  .max(64, 'Maximum of 64 characters')
  .regex(/^\S+$/, 'Password must not contain spaces')
  // .regex(/[A-Z]/, 'An uppercase letter is required')
  // .regex(/[a-z]/, 'A lowercase letter is required')
  // .regex(/[0-9]/, 'A number is required');

const confirmPassword = z.string().min(1, 'Please confirm your password');

export const registerSchema = z
  .object({
    displayName,
    email,
    password,
    confirmPassword,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

// ========================================
export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password'),
  remember: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
