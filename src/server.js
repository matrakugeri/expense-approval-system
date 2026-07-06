import dotenv from "dotenv";
dotenv.config({path: "./config/.env"});
import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

console.log(process.env.DATABASE_URL);
mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("DB Connection Successful");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
  })
  .catch((err) => 
    console.error("Database connection failed", err.message));

 