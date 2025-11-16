import dotenv from "dotenv";
dotenv.config();

import app from "./app.ts";
import connectDB from "./config/db.ts";

const port = process.env.PORT || 8001;

connectDB()
	.then(() => {

		app.listen(port, () =>	 {
			console.log(`Server is running at port: ${port}`);
		});
	})
	.catch((err) => {
		console.log('MongoDB Connection Failed !! ', err);
	});