import dotenv from "dotenv";
dotenv.config({ path: "./config/.env" });
import mongoose from "mongoose";
import User from "./models/User.js"

try {
  await mongoose.connect(process.env.DATABASE_URL);

  await User.create({
    name: "Manager",
    email: "manager3@test.com",
    password: "password123",
    role: "manager",
  });

  console.log("Manager user created successfully.");

  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}