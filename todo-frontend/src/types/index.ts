export interface Todo {
	_id: string;
	user: string;
	title: string;
	description?: string;
	isCompleted: boolean;
	createdAt: string;
	updatedAt: string;
}