import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User, { IUser } from "../models/user.model.ts";
import { HTTP_STATUS } from "../constants.ts";
import asyncHandler from "../utils/asyncHandler.ts";
import ApiError from "../utils/APIError.ts";

export interface AuthRequest extends Request {
	user?: IUser;
}

interface JwtPayload {
	_id: string;
	email: string;
}

export const auth = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {

	const token = req.cookies?.accessToken || req.header('authorization')?.replace('Bearer ', '');
	if(!token) {
		throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Unauthorized request. No token provided.');
	}

	const decodedToken = jwt.verify(
		token,
		process.env.ACCESS_TOKEN_SECRET!
	) as JwtPayload;

	if(!decodedToken || !decodedToken._id) {
		throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid access token payload.');
	}

	const user = await User.findById(decodedToken._id);
	if(!user) {
		throw new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid access token. User not found.');
	}

	req.user = user;
	next();
});