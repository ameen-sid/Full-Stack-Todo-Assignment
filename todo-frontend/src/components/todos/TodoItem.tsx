import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Todo } from "../../types";
import * as api from "../../lib/api";
import TrashIcon from "../icon/TrashIcon";
import { updateTodoSchema } from "../../lib/schema";
import type { UpdateTodoInput } from "../../lib/schema";
import EditIcon from "../icon/EditIcon";
import SaveIcon from "../icon/SaveIcon";
import CancelIcon from "../icon/CancelIcon";

interface TodoItemProps {
	todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {

	const [isEditing, setIsEditing] = useState(false);
	const queryClient = useQueryClient();

	const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<UpdateTodoInput>({
        resolver: zodResolver(updateTodoSchema),
        defaultValues: {
            title: todo.title,
            description: todo.description || '',
        },
    });

	const toggleMutation = useMutation({
		mutationFn: () => api.toggleTodoStatus(todo._id),
        onMutate: async () => {

			await queryClient.cancelQueries({ queryKey: ["todos"] });
            const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);
            queryClient.setQueryData<Todo[]>(["todos"], (old) =>
                old ? old.map(t => 
                    t._id === todo._id ? { ...t, isCompleted: !t.isCompleted } : t
                ) : []
            );
            return { previousTodos };
        },
        onError: (err) => {
			console.error("Failed to toggle todo:", err);
        },
	});

	const deleteMutation = useMutation({
		mutationFn: () => api.deleteTodo(todo._id),
        onMutate: async () => {

			await queryClient.cancelQueries({ queryKey: ["todos"] });
            const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);
            queryClient.setQueryData<Todo[]>(["todos"], (old) =>
                old ? old.filter(t => t._id !== todo._id) : []
            );
            return { previousTodos };
        },
        onError: (err, _variables, context) => {

			if (context?.previousTodos) {
                queryClient.setQueryData(['todos'], context.previousTodos);
            }
            console.error("Failed to delete todo:", err);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        },
	});

	const updateMutation = useMutation({
        mutationFn: (data: UpdateTodoInput) => api.updateTodo({ id: todo._id, title: data.title, description: data.description }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] });
            setIsEditing(false);
        },
        onError: (err) => {
            console.error("Failed to update todo:", err);
        },
    });

	const onEditSubmit: SubmitHandler<UpdateTodoInput> = (data) => {
        updateMutation.mutate(data);
    };

	if (isEditing) {
        return (
            <div
                className="flex flex-col bg-[#000000]/40 p-4 rounded-lg border border-white/12 shadow-md"
                style={{ boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)" }}
            >
                <form onSubmit={handleSubmit(onEditSubmit)} className="flex items-center gap-3">
                    <div className="grow">
                        <input
                            type="text"
                            {...register("title")}
                            className="w-full px-4 py-2 bg-[#14213D]/60 border border-white/12 text-[#FFFFFF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FCA311] placeholder:text-[#E5E5E5]/60"
                        />
                        {errors.title && (
                            <p className="mt-1 text-xs text-red-400">
                                {errors.title.message}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={updateMutation.isPending}
                        className="p-2 disabled:opacity-50"
                    >
                        <SaveIcon />
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        disabled={updateMutation.isPending}
                        className="p-2 disabled:opacity-50"
                    >
                        <CancelIcon />
                    </button>
                </form>
            </div>
        );
    }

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
                onClick={() => setIsEditing(true)}
                disabled={toggleMutation.isPending || deleteMutation.isPending}
                className="ml-4 p-1 disabled:opacity-50"
            >
                <EditIcon />
            </button>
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