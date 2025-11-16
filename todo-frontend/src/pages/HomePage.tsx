import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../store";
import { createTodoSchema } from "../lib/schema";
import type { CreateTodoInput } from "../lib/schema";
import * as api from "../lib/api";
import TodoItem from "../components/todos/TodoItem";

const HomePage = () => {

	const queryClient = useQueryClient();

	const { user, clearUser } = useAuthStore((state) => ({
		user: state.user,
		clearUser: state.clearUser,
	}));

	const {
		data: todos,
		isLoading,
		isError,
	} = useQuery({
		queryKey: ["todos"],
		queryFn: api.getTodos,
	});

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<CreateTodoInput>({
		resolver: zodResolver(createTodoSchema),
	});

	const createTodoMutation = useMutation({
		mutationFn: api.createTodo,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
			reset();
		},
	});

	const onAddTodo: SubmitHandler<CreateTodoInput> = (data) => {
		createTodoMutation.mutate(data);
	};

	const handleLogout = () => {
		clearUser();
	};

	return (
		<div className="min-h-screen w-full font-sans bg-linear-to-br from-[#000000] via-[#14213D] to-[#000000]">
			{/* Header */}
			<nav
				className="sticky top-0 z-50 bg-[#14213D]/60 backdrop-blur-md shadow-lg py-4 border-b border-white/12"
				style={{
					boxShadow: "0 4px 30px rgba(0, 0, 0, 0.2)",
				}}
			>
				<div className="max-w-3xl mx-auto px-6 flex justify-between items-center">
					<h1 className="text-2xl font-bold text-[#FFFFFF]">
						{user ? `${user.email}'s Todos` : "My Todo List"}
					</h1>
					<div>
						{/* This now uses the real button from your header */}
						<button
							onClick={handleLogout}
							className="ml-4 text-sm bg-[#FCA311] text-[#000000] font-semibold py-2 px-4 rounded-md hover:bg-[#E5E5E5] transition-colors duration-300"
						>
							Log Out
						</button>
					</div>
				</div>
			</nav>

			{/* Main Content Area */}
			<main className="max-w-3xl mx-auto p-6 mt-8">
				<div
					className="bg-[#14213D]/60 backdrop-blur-xl p-6 rounded-xl border border-white/12 shadow-2xl w-full"
					style={{
						boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
					}}
				>
					<form onSubmit={handleSubmit(onAddTodo)} className="flex gap-4 mb-6" noValidate>
						<div className="grow">
							<input
								type="text"
								{...register("title")}
								className="w-full px-4 py-2 bg-[#000000]/40 border border-white/12 text-[#FFFFFF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FCA311] placeholder:text-[#E5E5E5]/60"
								placeholder="Add a new task..."
							/>
							{errors.title && (
								<p className="mt-1 text-xs text-red-400">
									{errors.title.message}
								</p>
							)}
						</div>

						<button
							type="submit"
							disabled={createTodoMutation.isPending}
							className="py-2 px-6 bg-[#FCA311] text-[#000000] font-semibold rounded-md hover:bg-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#E5E5E5] focus:ring-offset-2 focus:ring-offset-[#14213D] transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
						>
							{createTodoMutation.isPending ? "Adding..." : "Add"}
						</button>
					</form>

					{/* Todo List */}
					<div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
						{isLoading && (
							<p className="text-center text-[#E5E5E5]">
								Loading todos...
							</p>
						)}

						{isError && (
							<p className="text-center text-red-400">
								Error loading todos.
							</p>
						)}

						{todos &&
							todos.length > 0 &&
							todos.map((todo) => (
								<TodoItem key={todo._id} todo={todo} />
							))}

						{todos && todos.length === 0 && (
							<p className="text-center text-[#E5E5E5]">
								Your todo list is empty.
							</p>
						)}
					</div>
				</div>
			</main>
		</div>
	);
};

export default HomePage;