
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import projectRoutes from "./routes/projectRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5001;
const HOST = "0.0.0.0";

// Middleware
app.use(cors());
app.use(express.json());

// Public folder path
const publicDir = path.join(__dirname, "public");

// Serve static files
app.use(express.static(publicDir, { index: false }));

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "DE-Risk AI backend is running!"
  });
});

// Frontend page routes
app.get("/", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(publicDir, "login.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(publicDir, "signup.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(publicDir, "dashboard.html"));
});

app.get("/analyze", (req, res) => {
  res.sendFile(path.join(publicDir, "dashboard.html"));
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/project", projectRoutes);

// Start server
app.listen(PORT, HOST, () => {
  console.log(`DE-Risk AI server running on port ${PORT}`);
});
