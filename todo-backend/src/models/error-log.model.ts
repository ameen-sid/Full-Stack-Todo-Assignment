import { Schema, Document, model } from "mongoose";

export interface IErrorLog extends Document {
	timestamp: Date;
	route: string;
	message: string;
	stack?: string;
}

const errorLogSchema: Schema<IErrorLog> = new Schema({
	timestamp: {
		type: Date,
		required: true,
		default: Date.now,
	},
	route: {
		type: String,
		required: true,
	},
	message: {
		type: String,
		required: true,
	},
	stack: {
		type: String,
		required: false,
	},
});

errorLogSchema.index({ 'timestamp': 1 }, { expireAfterSeconds: 2592000 });

const ErrorLog = model<IErrorLog>('ErrorLog', errorLogSchema);

export default ErrorLog;