import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import ErrorLog from "../models/error-log.model.ts";
import ApiError from "../utils/APIError.ts";
import ApiResponse from "../utils/APIResponse.ts";

export const globalErrorHandler = async (err: Error, req: Request, res: Response, next: NextFunction) => {

	let statusCode = 500;
	let message = 'An internal server error occurred.';

	if(err instanceof ApiError) {

		statusCode = err.statusCode;
		message = err.message;
	}
	else if(err instanceof mongoose.Error.ValidationError) {

		statusCode = 400;
		message = Object.values(err.errors)
			.map((e) => e.message)
			.join(', ');
	}
	else if(err instanceof mongoose.Error.CastError) {

		statusCode = 400;
		message = `Invalid input for ${err.path}: ${err.value}`;
	}
	else if(err.name === 'JsonWebTokenError') {

		statusCode = 401;
		message = 'Invalid access token. Please login again.';
	}
	else if(err.name === 'TokenExpiredError') {

		statusCode = 401;
		message = 'Your session has expired. Please login again.'
	}

	console.error('---------------------------------');
	console.error(`[ERROR] ${new Date().toISOString()}`);
	console.error(`Route: ${req.method} ${req.originalUrl}`);
	console.error(`Message: ${message}`);
	console.error(err.stack);
	console.error('---------------------------------');

	try {
		await ErrorLog.create({
			timestamp: new Date(),
			route: `${req.method} ${req.originalUrl}`,
			message: message,
			stack: err.stack,
		});
		console.log('Error successfully logged to MongoDB.');
	} catch(logError) {
		console.error('CRITICAL: Failed to log error to MongoDB: ', logError);
	}

	return res
			.status(statusCode)
			.json(new ApiResponse(statusCode, null, message));
};