import { z } from 'zod'

const email = z.string().trim().email('Enter a valid email address.')

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password.'),
  remember: z.boolean(),
})

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters.'),
  email,
  password: z.string().min(8, 'Use at least 8 characters.'),
  rePassword: z.string().min(1, 'Confirm your password.'),
  phone: z.string().trim().min(1, 'Enter your phone number.'),
}).refine(({ password, rePassword }) => password === rePassword, {
  path: ['rePassword'],
  message: 'Passwords must match.',
})

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
