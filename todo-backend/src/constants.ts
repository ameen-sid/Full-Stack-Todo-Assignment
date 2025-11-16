// The name of the database in MongoDB
export const DB_NAME = 'todo-app';

// Default error message for ApiErro
export const DEFAULT_ERROR_MESSAGE = 'Something went wrong';

// Default success message for ApiResponse
export const DEFAULT_SUCCESS_MESSAGE = 'Success';

// Cors allowed methods
export const CORS_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

// Cookie options
export const COOKIE_OPTIONS = {
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'strict' as const,
};

// Api path
export const API_PATH = '/api/v1';

// Email username
export const EMAIL_USERNAME = 'codehell7@gmail.com';

// Api response
export const HTTP_STATUS = {
	// Success
	OK: 200,
	CREATED: 201,

	// Client Errors
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	CONFLICT: 409,

	// Server Errors
	INTERNAL_SERVER_ERROR: 500,
} as const;