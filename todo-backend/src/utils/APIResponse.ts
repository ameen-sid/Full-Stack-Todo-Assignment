import { DEFAULT_SUCCESS_MESSAGE } from "../constants.ts";

class ApiResponse<T> {
	statusCode: number;
	data: T | null;
	message: string;
	success: boolean;

	constructor(
		statusCode: number,
		data: T | null,
		message: string = DEFAULT_SUCCESS_MESSAGE
	) {

		this.statusCode = statusCode;
		this.data = data;
		this.message = message;
		this.success = statusCode < 400;
	}
};

export default ApiResponse;