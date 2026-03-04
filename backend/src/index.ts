// src/index.ts
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profileRoutes";
import barberRoutes from "./routes/barberRoutes";
import bookingRoutes from "./routes/bookingRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

// ── Health check ──
app.get("/", (_req, res) => {
  res.json({ status: "Noble Cut API is running 🚀" });
});

// ── Routes ──
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/barbers", barberRoutes);
app.use("/api/bookings", bookingRoutes);

// ── 404 handler ──
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app;
