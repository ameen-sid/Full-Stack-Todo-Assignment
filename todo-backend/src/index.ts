import dotenv from "dotenv";
import app from "./app";
import connectDB from "./config/db";

dotenv.config();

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