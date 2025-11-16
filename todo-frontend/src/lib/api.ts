import axios from "axios";
import { useAuthStore } from "../store";
import type { ForgotPasswordInput, LoginInput, SignupInput } from "./schema";
import type { CreateTodoInput } from "./schema";
import type { Todo } from "../types";

const api = axios.create({
	baseURL: 'http://localhost:8001/api/v1',
	withCredentials: true,
});

api.interceptors.request.use(
	(config) => {
		const token = useAuthStore.getState().token;
		if(token) {
			config.headers['Authorization'] = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

interface AuthResponse {
	user: {
		_id: string;
		email: string;
	};
	token: string;
}

export const signupUser = async (credentials: SignupInput): Promise<AuthResponse> => {
	const { data } = await api.post('/auth/signup', credentials);
	return data.data;
};

export const loginUser = async (credentials: LoginInput): Promise<AuthResponse> => {
	const { data } = await api.post('/auth/login', credentials);
	return data.data;
};

export const forgotPassword = async (email: ForgotPasswordInput): Promise<{ message: string }> => {
	const { data } = await api.post('/auth/reset-password/token', email);
	return data.data;
};

export const resetPassword = async (passwords: { password: string, token: string }): Promise<{ message: string }> => {
	const { data } = await api.post('/auth/reset-password', passwords);
	return data.data;
};

// --- NEW: Todo Management Functions ---

export const getTodos = async (): Promise<Todo[]> => {
	const { data } = await api.get('/todos');
	return data.data;
};

export const createTodo = async (todo: CreateTodoInput): Promise<Todo> => {
	const { data } = await api.post('/todos', todo);
	return data.data;
};

export const toggleTodoStatus = async (id: string): Promise<Todo> => {
	const { data } = await api.patch(`/todos/${id}/toggle-status`);
	return data.data;
};

export const updateTodo = async ({ id, ...payload }: { id: string; title?: string; description?: string; }): Promise<Todo> => {
	const { data } = await api.put(`/todos/${id}`, payload);
	return data.data;
};

export const deleteTodo = async (id: string): Promise<any> => {
	const { data } = await api.delete(`/todos/${id}`);
	return data;
};

export default api;