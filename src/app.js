import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json())
app.use(cors());
app.use(cookieParser());

app.use("/api/v1/auth", authRoutes);

export default app;

