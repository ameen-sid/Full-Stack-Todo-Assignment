import mongoose from "mongoose";
import { DB_NAME } from "../constants.ts";

const setupConnectionListeners = () => {

	mongoose.connection.on('connected', () => {
		console.log(`MongoDB Connected: ${mongoose.connection.host}`);
	});

	mongoose.connection.on('error', (err) => {
		console.error('MongoDB connection error: ', err);
	});

	mongoose.connection.on('disconnected', () => {
		console.warn('MongoDB disconnected');
	});
};

const connectDB = async () => {

	setupConnectionListeners();
	try {

		const mongoUri = process.env.MONGO_URI;
		if(!mongoUri) {

			console.error('Error: MONGO_URI is not defined in .env file');
			process.exit(1);
		}

		const conn = await mongoose.connect(mongoUri, { dbName: DB_NAME });
		console.log(`MongoDB Connected: ${conn.connection.host}`);
	} catch(error) {

		if(error instanceof Error)	console.error(`Error: ${error.message}`);
		else	console.error('An unknown error occurred during DB connection');
		process.exit(1);
	}
};

export default connectDB;