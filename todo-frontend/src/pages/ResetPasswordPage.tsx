import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { resetPasswordSchema } from "../lib/schema";
import type { ResetPasswordInput } from "../lib/schema";
import { resetPassword } from "../lib/api";
import { AxiosError } from "axios";

const ResetPasswordPage = () => {

	const { token } = useParams();
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors },
		setError,
	} = useForm<ResetPasswordInput>({
		resolver: zodResolver(resetPasswordSchema),
	});

	const mutation = useMutation({
		mutationFn: resetPassword,
		onSuccess: () => {
			setTimeout(() => {
				navigate('/login');
			}, 3000);
		},
		onError: (error) => {
			if (error instanceof AxiosError) {

				const message = error.response?.data?.message || 'An unknown error occurred.';
				setError('root', { type: 'manual', message });
			}
		},
	});

	const onSubmit: SubmitHandler<ResetPasswordInput> = (data) => {
		if (!token) {
			setError('root', {
				type: 'manual',
				message: 'No reset token found. Please request a new link.',
			});
			return;
		}
		mutation.mutate({ password: data.password, token });
	};

	return (
		<div className="min-h-screen w-full flex items-center justify-center font-sans bg-linear-to-br from-[#000000] via-[#14213D] to-[#000000]">
			<div
				className="bg-[#14213D]/60 backdrop-blur-xl p-8 rounded-xl border border-white/12 shadow-2xl w-full max-w-sm"
				style={{
					boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
				}}
			>
				<h2 className="text-3xl font-bold text-center text-[#FFFFFF] mb-8">Set New Password</h2>

				<form onSubmit={handleSubmit(onSubmit)} noValidate>
					{errors.root && (
						<div className="p-3 text-center text-sm text-red-300 bg-red-500/20 rounded-lg mb-4">
						{errors.root.message}
						</div>
					)}

					{/* New Password Input Field */}
					<div className="mb-4">
						<label htmlFor="password" className="block text-sm font-medium text-[#E5E5E5] mb-2">
							New Password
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

					{/* Confirm New Password Input Field */}
					<div className="mb-6">
						<label htmlFor="confirm-password" className="block text-sm font-medium text-[#E5E5E5] mb-2">
							Confirm New Password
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

					{/* Reset Button */}
					<button
						type="submit"
						disabled={mutation.isPending}
						className="w-full py-2 px-4 bg-[#FCA311] text-[#000000] font-semibold rounded-md hover:bg-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#E5E5E5] focus:ring-offset-2 focus:ring-offset-[#14213D]/60 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
					>
						{mutation.isPending ? 'Updating Password...' : 'Set New Password'}
					</button>
				</form>

				<div className="h-8 mt-4">
					{mutation.isSuccess && (
						<p className="text-center text-sm text-green-400">
						Password has been reset! Redirecting to login...
						</p>
					)}
				</div>

				<div className="text-center mt-4">
					<Link to="/login" className="text-sm text-[#E5E5E5] hover:underline">
						Return to Login
					</Link>
				</div>
			</div>
		</div>
	);
};

export default ResetPasswordPage;