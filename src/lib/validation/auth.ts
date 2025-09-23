
import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export const signUpStep1Schema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export const signUpStep2Schema = z.object({
  password: z.string().min(8, { message: 'Password must be at least 8 characters long.' }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ['confirmPassword'],
});

export const signUpStep3Schema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters long.' }),
  name: z.string().min(2, { message: 'Name must be at least 2 characters long.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
});

export const signUpStep4Schema = z.object({
    interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
});

export const signUpSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  // Password is optional for Google Sign-In, but required for email/password sign-up.
  // We'll handle validation conditionally in the component.
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
  username: z.string().min(3, { message: 'Username must be at least 3 characters long.' }),
  name: z.string().min(2, { message: 'Name must be at least 2 characters long.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  interests: z.array(z.string()).min(1, { message: 'Please select at least one interest.' }),
}).refine((data) => {
    // If a password is provided, confirmPassword must match.
    if (data.password) {
        return data.password === data.confirmPassword;
    }
    // If no password is provided (Google Sign-In), this validation passes.
    return true;
}, {
  message: "Passwords don't match.",
  path: ['confirmPassword'],
}).refine((data) => {
    // If it's not a Google Sign-In (i.e., password field exists and is not empty), then password should have a minimum length.
    if (data.password && data.password.length < 8) {
        return false;
    }
    return true;
}, {
    message: "Password must be at least 8 characters long.",
    path: ['password']
});


export type SignUpSchema = z.infer<typeof signUpSchema>;
