import { HTTP_STATUS } from "../../constants.ts";
import mailSender from "../mailSender.ts";
import ApiError from "../APIError.ts";

const resetPasswordEmailTemplate = (RESET_URL: string): string => {
	return `<!DOCTYPE html>
			<html lang="en">
				<head>
					<meta charset="UTF-8">
					<meta name="viewport" content="width=device-width, initial-scale=1.0">
					<title>Password Reset</title>
					<style type="text/css">
						body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
						table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
						img { -ms-interpolation-mode: bicubic; }

						body { margin: 0; padding: 0; }
						table { border-collapse: collapse !important; }
						body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }
					</style>
				</head>
				<body style="margin: 0; padding: 0; background-color: #000000;">
					<div style="display: none; font-size: 1px; color: #fefefe; line-height: 1px; font-family: Arial, sans-serif; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
						A request to reset your password for Todo App.
					</div>

					<table border="0" cellpadding="0" cellspacing="0" width="100%">
						<tr>
							<td align="center" style="background-color: #000000; padding: 20px;">
								<table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
									<tr>
										<td align="center" style="background-color: #14213D; padding: 30px 30px 20px 30px; border-radius: 8px 8px 0 0;">
											<h1 style="margin: 0; font-family: Arial, sans-serif; font-size: 28px; color: #FFFFFF;">Todo App</h1>
										</td>
									</tr>
									<tr>
										<td align="left" style="background-color: #14213D; padding: 0px 30px 20px 30px;">
											<p style="margin: 0; font-family: Arial, sans-serif; font-size: 18px; color: #E5E5E5; line-height: 1.5;">Hello,</p>
											<p style="margin: 20px 0 20px 0; font-family: Arial, sans-serif; font-size: 16px; color: #E5E5E5; line-height: 1.5;">We received a request to reset the password for your account. If you made this request, please click the button below.</p>
										</td>
									</tr>
									<tr>
										<td align="center" style="background-color: #14213D; padding: 0px 30px 30px 30px;">
											<table border="0" cellspacing="0" cellpadding="0" align="center">
												<tr>
													<td align="center" style="border-radius: 5px; background-color: #FCA311;">
														<a href="${RESET_URL}" target="_blank" style="font-size: 16px; font-family: Arial, sans-serif; font-weight: bold; color: #000000; text-decoration: none; text-decoration: none; border-radius: 5px; padding: 12px 24px; border: 1px solid #FCA311; display: inline-block;">Reset Your Password</a>
													</td>
												</tr>
											</table>
										</td>
									</tr>
									<tr>
										<td align="left" style="background-color: #14213D; padding: 0px 30px 20px 30px;">
											<p style="margin: 0; font-family: Arial, sans-serif; font-size: 14px; color: #E5E5E5; line-height: 1.5; opacity: 0.7;">This password reset link will expire in <strong>10 minutes</strong>.</p>
											<p style="margin: 15px 0 0 0; font-family: Arial, sans-serif; font-size: 14px; color: #E5E5E5; line-height: 1.5; opacity: 0.7;">If you did not request a password reset, you can safely ignore this email.</p>
										</td>
									</tr>
									<tr>
										<td align="left" style="background-color: #14213D; padding: 0px 30px 30px 30px; border-radius: 0 0 8px 8px;">
											<p style="margin: 0; font-family: Arial, sans-serif; font-size: 12px; color: #E5E5E5; line-height: 1.5; opacity: 0.5;">If you're having trouble clicking the button, copy and paste this URL into your browser:</p>
											<p style="margin: 10px 0 0 0; font-family: Arial, sans-serif; font-size: 12px; color: #FCA311; line-height: 1.5; word-break: break-all;">${RESET_URL}</p>
										</td>
									</tr>
									<tr>
										<td align="center" style="padding: 20px 30px 20px 30px;">
											<p style="margin: 0; font-family: Arial, sans-serif; font-size: 12px; color: #E5E5E5; opacity: 0.6;">&copy; 2025 Todo App. All rights reserved.</p>
										</td>
									</tr>
								</table>
							</td>
						</tr>
					</table>
				</body>
			</html>`;
};

const sendResetPasswordEmail = async (email: string, reset_url: string): Promise<void> => {
	try {

		const title = 'Your Password Reset Request';
		const body = resetPasswordEmailTemplate(reset_url);

		await mailSender({
			email,
			title,
			body
		});

		console.log('Reset Password Email sent successfully to: ', email);
	} catch(error) {

		console.error('Error while sending reset password email: ', error);
		throw new ApiError(HTTP_STATUS.INTERNAL_SERVER_ERROR, 'Failed to send reset password email. Please try again.');
	}
};

export default sendResetPasswordEmail;