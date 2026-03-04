// src/routes/bookingRoutes.ts
import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import {
  getMyBookings,
  getBooking,
  createNewBooking,
  cancelUserBooking,
} from "../controllers/bookingController";

const router = Router();

// All booking routes require authentication
router.get("/", authMiddleware, getMyBookings);
router.get("/:id", authMiddleware, getBooking);
router.post("/", authMiddleware, createNewBooking);
router.patch("/:id/cancel", authMiddleware, cancelUserBooking);

export default router;
