import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { CORS_METHODS, API_PATH } from "./constants.ts";

import authRoutes from "./routes/auth.routes.ts";
import todoRoutes from "./routes/todo.routes.ts";

import { globalErrorHandler } from "./middlewares/errorHandler.middleware.ts";

const app = express();

app.use(
	cors({
		origin: `${process.env.CORS_ORIGIN}`,
		credentials: true,
		methods: CORS_METHODS,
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