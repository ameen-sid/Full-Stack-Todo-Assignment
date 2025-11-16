import express from "express";
import { auth } from "../middlewares/auth.middleware.ts";
import { getTodos, createTodo, updateTodo, toggleTodoStatus, deleteTodo } from "../controllers/todo.controller.ts";

const router = express.Router();

router.use(auth);

router.route('/')
	.get(getTodos)
	.post(createTodo);

router.patch('/:id/toggle-status', toggleTodoStatus);

router.route('/:id')
	.put(updateTodo)
	.delete(deleteTodo);

export default router;