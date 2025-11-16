import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store";
import { loginSchema } from "../lib/schema";
import type { LoginInput } from "../lib/schema";
import { loginUser } from "../lib/api";
import { AxiosError } from "axios";

const LoginPage = () => {

	const navigate = useNavigate();
	const setUser = useAuthStore((state) => state.setUser);

	const {
		register,
		handleSubmit,
		formState: { errors },
		setError,
	} = useForm<LoginInput>({
		resolver: zodResolver(loginSchema),
	});

	const mutation = useMutation({
		mutationFn: loginUser,
		onSuccess: (data) => {
			setUser(data.user, data.token);
			navigate("/");
		},
		onError: (error) => {
			if (error instanceof AxiosError) {

				const message = error.response?.data?.message || "An unknown error occurred.";
				setError("root", { type: "manual", message });
			}
		},
	});

	const onSubmit: SubmitHandler<LoginInput> = (data) => {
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
				<h2 className="text-3xl font-bold text-center text-[#FFFFFF] mb-8">Todo Login</h2>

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
					<div className="mb-6">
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

					{/* Login Button */}
					<button
						type="submit"
						disabled={mutation.isPending}
						className="w-full py-2 px-4 bg-[#FCA311] text-[#000000] font-semibold rounded-md hover:bg-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#E5E5E5] focus:ring-offset-2 focus:ring-offset-[#14213D]/6Read-mep-2 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
					>
						{mutation.isPending ? 'Logging In...' : 'Log In'}
					</button>
				</form>

				<div className="text-center mt-4">
					<Link to="/forgot-password" className="text-sm text-[#E5E5E5] hover:underline">
						Forgot Password?
					</Link>
					<span className="text-[#FCA311] mx-2">|</span>
					<Link to="/signup" className="text-sm text-[#E5E5E5] hover:underline">
						Create an Account
					</Link>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;