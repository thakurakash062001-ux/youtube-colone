import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config();
connectDB();

const app=express();
app.use(cors());
app.use(express.json());

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

app.use("/api/auth",authRoutes);
app.use("/api/videos",videoRoutes);
app.use("/api/comments",commentRoutes);

app.listen(5000,()=>console.log("Server running on 5000"));
