import { Response } from "express";
import mongoose from "mongoose";
import Todo from "../models/todo.model.ts";
import { HTTP_STATUS } from "../constants.ts";
import asyncHandler from "../utils/asyncHandler.ts";
import ApiError from "../utils/APIError.ts";
import ApiResponse from "../utils/APIResponse.ts";
import { AuthRequest } from "../middlewares/auth.middleware.ts";

/*
 * @desc	Get all todos for the logged-in user
 * @route	GET /api/v1/todos
 * @access	Private
*/
export const getTodos = asyncHandler(async (req: AuthRequest, res: Response) => {

	const userId = req.user?._id;

	const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });

	return res
			.status(HTTP_STATUS.OK)
			.json(new ApiResponse(HTTP_STATUS.OK, todos, 'Todos retrieved successfully'));
});

/*
 * @desc	Create a new todo
 * @route	POST /api/v1/todos
 * @access	Private
*/
export const createTodo = asyncHandler(async (req: AuthRequest, res: Response) => {

	const userId = req.user?._id;

	const { title, description } = req.body;
	if(!title || title.trim() === '') {
		throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Title is required.');
	}

	const todo = await Todo.create({
		user: userId,
		title,
		description: description || '',
	});

	return res
			.status(HTTP_STATUS.CREATED)
			.json(new ApiResponse(HTTP_STATUS.CREATED, todo, 'Todo created successfully'));
});

/*
 * @desc	Update a todo (title, description)
 * @route	PUT /api/v1/todos/:id
 * @access	Private
*/
export const updateTodo = asyncHandler(async (req: AuthRequest, res: Response) => {

	const userId = req.user?._id;
	const { id: todoId } = req.params;
	if(!mongoose.Types.ObjectId.isValid(todoId)) {
		throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid Todo ID.');
	}

	const { title, description } = req.body;
	if(!title && !description) {
		throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'At least one field (title, description, isCompleted) is required to update.');
	}

	const todo = await Todo.findOne({ _id: todoId, user: userId });
	if(!todo) {
		throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Todo not found.');
	}

	if(title)	todo.title = title;
	if(description)	todo.description = description;

	const updatedTodo = await todo.save();

	return res
			.status(HTTP_STATUS.OK)
			.json(new ApiResponse(HTTP_STATUS.OK, updatedTodo, 'Todo updated successfully'));
});

/*
 * @desc	Toggle a todo's completed status
 * @route	PATCH /api/v1/todos/:id/toggle-status
 * @access	Private
*/
export const toggleTodoStatus = asyncHandler(async (req: AuthRequest, res: Response) => {

	const userId = req.user?._id;
	const { id: todoId } = req.params;
	if (!mongoose.Types.ObjectId.isValid(todoId)) {
		throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid Todo ID.');
	}

	const todo = await Todo.findOne({ _id: todoId, user: userId });
	if (!todo) {
		throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Todo not found.');
	}

	todo.isCompleted = !todo.isCompleted;
	const updatedTodo = await todo.save();

	return res
			.status(HTTP_STATUS.OK)
			.json(new ApiResponse(HTTP_STATUS.OK, updatedTodo, 'Todo status toggled successfully'));
});

/*
 * @desc	Delete a todo
 * @route	DELET /api/v1/todos/:id
 * @access	Private
*/
export const deleteTodo = asyncHandler(async (req: AuthRequest, res: Response) => {

	const userId = req.user?._id;
	const { id: todoId } = req.params;
	if (!mongoose.Types.ObjectId.isValid(todoId)) {
		throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid Todo ID.');
	}

	const result = await Todo.deleteOne({ _id: todoId, user: userId });
	if (result.deletedCount === 0) {
		throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Todo not found.');
	}

	return res
			.status(HTTP_STATUS.OK)
			.json(new ApiResponse(HTTP_STATUS.OK, null, 'Todo deleted successfully'));
});