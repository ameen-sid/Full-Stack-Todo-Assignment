import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store";
import { signupSchema } from "../lib/schema";
import type { SignupInput } from "../lib/schema";
import { signupUser } from "../lib/api";
import { AxiosError } from "axios";

const SignupPage = () => {

	const navigate = useNavigate();
	const setUser = useAuthStore((state) => state.setUser);

	const {
		register,
		handleSubmit,
		formState: { errors },
		setError,
	} = useForm<SignupInput>({
		resolver: zodResolver(signupSchema),
	});

	const mutation = useMutation({
		mutationFn: signupUser,
		onSuccess: (data) => {
			setUser(data.user, data.token);
			navigate('/');
		},
		onError: (error) => {
			if (error instanceof AxiosError) {

				const message = error.response?.data?.message || 'An unknown error occurred.';
				setError('root', { type: 'manual', message });
			}
		},
	});

	const onSubmit: SubmitHandler<SignupInput> = (data) => {
		mutation.mutate(data);
	};

	return (
		<div className="min-h-screen w-full flex items-center justify-center font-sans bg-linear-to-br from-[#000000] via-[#14213D] to-[#000000]">
			<div
				className="bg-[#14213D]/60 backdrop-blur-xl p-8 rounded-xl border border-white/12 shadow-2xl w-full max-w-sm"
				style={{
					boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
				}}
			>
				<h2 className="text-3xl font-bold text-center text-[#FFFFFF] mb-8">Create Account</h2>

				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					{errors.root && (
						<div className="p-3 text-center text-sm text-red-300 bg-red-500/20 rounded-lg mb-4">
							{errors.root.message}
						</div>
					)}

					{/* Email Input Field */}
					<div className="mb-4">
						<label htmlFor="email" className="block text-sm font-medium text-[#E5E5E5] mb-2">
							Email Address
						</label>
						<input
							type="email"
							id="email"
							{...register('email')}
							className={`w-full px-4 py-2 bg-[#000000]/40 border ${
								errors.email ? 'border-red-500' : 'border-white/12'
							} text-[#FFFFFF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FCA311] placeholder:text-[#E5E5E5]/60`}
							placeholder="you@example.com"
						/>
						{errors.email && (
							<p className="mt-1 text-xs text-red-400">
								{errors.email.message}
							</p>
						)}
					</div>

					{/* Password Input Field */}
					<div className="mb-4">
						<label htmlFor="password" className="block text-sm font-medium text-[#E5E5E5] mb-2">
							Password
						</label>
						<input
							type="password"
							id="password"
							{...register('password')}
							className={`w-full px-4 py-2 bg-[#000000]/40 border ${
								errors.password ? 'border-red-500' : 'border-white/12'
							} text-[#FFFFFF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FCA311] placeholder:text-[#E5E5E5]/60`}
							placeholder="••••••••"
						/>
						{errors.password && (
							<p className="mt-1 text-xs text-red-400">
								{errors.password.message}
							</p>
						)}
					</div>

					{/* Confirm Password Input Field */}
					<div className="mb-6">
						<label htmlFor="confirm-password" className="block text-sm font-medium text-[#E5E5E5] mb-2">
							Confirm Password
						</label>
						<input
							type="password"
							id="confirm-password"
							{...register('confirmPassword')}
							className={`w-full px-4 py-2 bg-[#000000]/40 border ${
								errors.confirmPassword ? 'border-red-500' : 'border-white/12'
							} text-[#FFFFFF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FCA311] placeholder:text-[#E5E5E5]/60`}
							placeholder="••••••••"
						/>
						{errors.confirmPassword && (
							<p className="mt-1 text-xs text-red-400">
								{errors.confirmPassword.message}
							</p>
						)}
					</div>

					{/* Signup Button */}
					<button
						type="submit"
						disabled={mutation.isPending}
						className="w-full py-2 px-4 bg-[#FCA311] text-[#000000] font-semibold rounded-md hover:bg-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#E5E5E5] focus:ring-offset-2 focus:ring-offset-[#14213D]/60 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
					>
						{mutation.isPending ? 'Creating Account...' : 'Sign Up'}
					</button>
				</form>

				{/* Footer Link (now uses React Router) */}
				<div className="text-center mt-4">
					<Link to="/login" className="text-sm text-[#E5E5E5] hover:underline">
						Already have an account? Log In
					</Link>
				</div>
			</div>
		</div>
	);
};

export default SignupPage;