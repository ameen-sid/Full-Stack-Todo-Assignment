import { Schema, Document, model, Types } from "mongoose";
import { IUser } from "./user.model.ts";

export interface ITodo extends Document {
	user: Types.ObjectId | IUser;
	title: string;
	description?: string;
	isCompleted: boolean;
}

const todoSchema: Schema<ITodo> = new Schema({
    user: {
		type: Schema.Types.ObjectId,
		required: true,
		ref: 'User',
		index: true,
    },
    title: {
		type: String,
		required: true,
    },
	description: {
		type: String,
	},
    isCompleted: {
		type: Boolean,
		required: true,
		default: false,
    },
}, { timestamps: true }
);

const Todo = model<ITodo>('Todo', todoSchema);

export default Todo;