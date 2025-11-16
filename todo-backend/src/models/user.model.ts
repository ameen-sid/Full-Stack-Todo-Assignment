import { Schema, Document, model, Types } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

export interface IUser extends Document {
	_id: Types.ObjectId;
	email: string;
	password: string;
	resetPasswordToken?: string;
	resetPasswordExpires?: Date;
	matchPassword(enteredPassword: string): Promise<boolean>;
	generateAccessToken(): string;
	generatePasswordResetToken(): string;
}

const userSchema: Schema<IUser> = new Schema({
	email: {
		type: String,
		required: true,
		unique: true,
		lowercase: true,
		index: true,
    },
	password: {
		type: String,
		required: true,
		select: false,
    },
	resetPasswordToken: {
		type: String,
	},
	resetPasswordExpires: {
		type: Date,
	},
}, { timestamps: true }
);

userSchema.pre<IUser>('save', async function (next) {
	if (!this.isModified('password') || !this.password)	return next();

	const salt = await bcrypt.genSalt(10);
	this.password = await bcrypt.hash(this.password, salt);
	next();
});

userSchema.methods.matchPassword = async function (enteredPassword: string): Promise<boolean> {
	if (!this.password)	return false;
	return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.generateAccessToken = function (this: IUser): string {
	return jwt.sign(
		{
			_id: this._id,
			email: this.email,
		},
		process.env.ACCESS_TOKEN_SECRET!,
		{ expiresIn: process.env.ACCESS_TOKEN_EXPIRY as any }
	);
};

userSchema.methods.generatePasswordResetToken = function (this: IUser): string {

	const resetToken = crypto.randomBytes(20).toString('hex');
	this.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
	this.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
	return resetToken;
};

const User = model<IUser>('User', userSchema);

export default User;