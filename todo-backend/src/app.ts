import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { CORS_METHODS, API_PATH } from "./constants";

import authRoutes from "./routes/auth.routes";
import todoRoutes from "./routes/todo.routes";

import { globalErrorHandler } from "./middlewares/errorHandler.middleware";

const app = express();

app.use(
	cors({
		origin: process.env.CORS_ORIGIN,
		methods: CORS_METHODS,
		credentials: true,
		optionsSuccessStatus: 204,
	})
);
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({
	extended: true,
	limit: "16kb",
	parameterLimit: 1000,
}));
app.use(express.static("public"));
app.use(cookieParser());

app.use(`${API_PATH}/auth`, authRoutes);
app.use(`${API_PATH}/todos`, todoRoutes);

app.use(globalErrorHandler);

export default app;