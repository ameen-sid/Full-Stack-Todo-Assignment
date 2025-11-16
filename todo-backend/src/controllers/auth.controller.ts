import { Response } from "express";
import crypto from "crypto";
import User from "../models/user.model.ts";
import { COOKIE_OPTIONS } from "../constants.ts";
import asyncHandler from "../utils/asyncHandler.ts";
import ApiError from "../utils/APIError.ts";
import ApiResponse from "../utils/APIResponse.ts";
import { AuthRequest } from "../middlewares/auth.middleware.ts";
import sendResetPasswordEmail from "../utils/mails/sendResetPasswordEmail.ts";

/*
 * @desc 	Register a new user
 * @route 	POST /api/v1/signup
 * @access	Public
*/
export const signUp = asyncHandler(async (req: AuthRequest, res: Response) => {

	const { email, password } = req.body;
	if(!email || !password) {
		throw new ApiError(400, 'Email and password are required.');
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
        throw new ApiError(400, 'Invalid email format.');
	}

	const existedUser = await User.findOne({ email });
	if(existedUser) {
		throw new ApiError(409, 'User with this email already exists.');
	}

	const user = await User.create({ email, password });

	const accessToken = user.generateAccessToken();

	const userData = {
		_id: user._id,
		email: user.email,
	};

	return res
			.status(201)
			.cookie('accessToken', accessToken, COOKIE_OPTIONS)
			.json(new ApiResponse(200, userData, 'User created successfully'));
});

/*
 * @desc	Auth user & get token
 * @route	POST /api/v1/login
 * @access	Public
*/
export const login = asyncHandler(async (req: AuthRequest, res: Response) => {

	const { email, password } = req.body;
	if(!email || !password) {
		throw new ApiError(400, 'Email and password are required.');
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
        throw new ApiError(400, 'Invalid email format.');
	}

	const user = await User.findOne({ email }).select('+password');
	if(!user || !user.password) {
		throw new ApiError(404, 'User is not registered.');
	}

	const isValidPassword = await user.matchPassword(password);
	if(!isValidPassword) {
		throw new ApiError(401, 'Invalid credentials.');
	}

	const accessToken = user.generateAccessToken();

	const userData = {
		user: {
			_id: user._id,
			email: email,
		},
		token: accessToken,
	};

	return res
			.status(200)
			.cookie('accessToken', accessToken, COOKIE_OPTIONS)
			.json(new ApiResponse(200, userData, 'User logged in successfully'));
});

/*
 * @desc	Logout user / clear cookie
 * @route	POST /api/v1/logout
 * @access	Private
*/
export const logOut = asyncHandler(async (req: AuthRequest, res: Response) => {

	if(!req.user) {
		throw new ApiError(401, 'Unauthorized.');
	}

	return res
			.status(200)
			.clearCookie('accessToken', COOKIE_OPTIONS)
			.json(new ApiResponse(200, null, 'User logged out successfully.'));
});

/*
 * @desc	Generate password reset token
 * @route	POST /api/v1/reset-password/token
 * @access	Public
*/
export const resetPasswordToken = asyncHandler(async (req: AuthRequest, res: Response) => {

	const { email } = req.body;
	if(!email) {
		throw new ApiError(400, 'Email is required.');
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
        throw new ApiError(400, 'Invalid email format.');
	}

	const user = await User.findOne({ email });
	if(user) {

		const resetToken = user.generatePasswordResetToken();
		await user.save({ validateBeforeSave: false });

		const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

		await sendResetPasswordEmail(
			user.email,
			resetUrl
		);
	}

	return res
			.status(200)
			.json(new ApiResponse(200, null, 'If an account with this email exists, a password reset link has been sent.'));
});

/*
 * @desc	Reset password
 * @route	POST /api/v1/reset-password
 * @access	Public
*/
export const resetPassword = asyncHandler(async (req: AuthRequest, res: Response) => {

	const { password, token } = req.body;
	if(!password || !token) {
		throw new ApiError(400, 'Password and token are required.');
	}

	const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

	const user = await User.findOne({
		resetPasswordToken: hashedToken,
		resetPasswordExpires: { $gt: new Date() },
	});
	if (!user) {
		throw new ApiError(500, 'Invalid or Expired password reset token.');
	}

	user.password = password;
	user.resetPasswordToken = undefined;
	user.resetPasswordExpires = undefined;

	await user.save();

	return res
			.status(200)
			.json(new ApiResponse(200, null, 'Password reset successfully.'));
});