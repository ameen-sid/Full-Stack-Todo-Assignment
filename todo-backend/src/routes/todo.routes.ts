import express from "express";
import { auth } from "../middlewares/auth.middleware";
import { getTodos, createTodo, updateTodo, toggleTodoStatus, deleteTodo } from "../controllers/todo.controller";

const router = express.Router();

router.use(auth);

router.route('/')
	.get(getTodos)
	.post(createTodo);

router.post('/:id/mark', toggleTodoStatus);

router.route('/:id')
	.put(updateTodo)
	.delete(deleteTodo);

export default router;