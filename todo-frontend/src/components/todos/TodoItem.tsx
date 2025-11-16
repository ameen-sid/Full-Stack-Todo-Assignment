import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Todo } from "../../types";
import * as api from "../../lib/api";
import TrashIcon from "../icon/TrashIcon";

interface TodoItemProps {
	todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {

	const queryClient = useQueryClient();

	const toggleMutation = useMutation({
		mutationFn: () => api.toggleTodoStatus(todo._id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
		},
	});

	const deleteMutation = useMutation({
		mutationFn: () => api.deleteTodo(todo._id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
		},
	});

	return (
		<div
			className="flex items-center bg-[#000000]/40 p-4 rounded-lg border border-white/12 shadow-md"
			style={{
				boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
			}}
		>
			<input
				type="checkbox"
				checked={todo.isCompleted}
				onChange={() => toggleMutation.mutate()}
				disabled={toggleMutation.isPending || deleteMutation.isPending}
				className="h-5 w-5 rounded accent-[#FCA311] bg-[#14213D]/60 border-white/20 text-[#FCA311] focus:ring-[#FCA311]"
			/>
			<span
				className={`ml-4 grow text-lg ${
					todo.isCompleted
						? "line-through text-[#E5E5E5]/70"
						: "text-[#FFFFFF]"
				}`}
			>
				{todo.title}
			</span>
			<button
				onClick={() => deleteMutation.mutate()}
				disabled={toggleMutation.isPending || deleteMutation.isPending}
				className="ml-4 disabled:opacity-50"
			>
				<TrashIcon />
			</button>
		</div>
	);
};

export default TodoItem;