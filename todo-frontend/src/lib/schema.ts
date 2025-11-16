import { z } from "zod";

export const signupSchema = z.object({
	email: z.string().min(1, 'Email is required.').email('Invalid email address.'),
	password: z.string().min(6, 'Password must be at least 6 characters.').max(100, 'Password is too long'),
	confirmPassword: z.string().min(6, 'Please confirm your password.'),
})
.refine((data) => data.password === data.confirmPassword, {
	message: 'Password do not match.',
	path: ['confirmPassword'],
});

export type SignupInput = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
	email: z.string().min(1, 'Email is required.').email('Invalid email address.'),
	password: z.string().min(6, 'Password must be at least 6 characters.').max(100, 'Password is too long.'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
	email: z.string().min(1, 'Email is required.').email('Invalid email address.'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
	password: z.string().min(6, 'New password must be at least 6 characters.').max(100, 'Password is too long.'),
	confirmPassword: z.string().min(6, 'Please confirm your password.'),
})
.refine((data) => data.password === data.confirmPassword, {
	message: "Passwords do not match.",
	path: ["confirmPassword"],
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;


export const createTodoSchema = z.object({
	title: z.string().min(1, 'Title is required.').max(100, 'Title must be 100 characters or less.'),
	description: z.string().max(500, 'Description must be 500 characters or less.').optional(),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;

export const updateTodoSchema = z.object({
	title: z.string().min(1, 'Title is required.').max(100, 'Title must be 100 characters or less.'),
	description: z.string().max(500, 'Description must be 500 characters or less.').optional(),
});

export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;