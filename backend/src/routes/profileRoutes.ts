// src/routes/profileRoutes.ts
import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import {
  getProfile,
  updateUserProfile,
  deleteUserProfile,
} from "../controllers/profileController";

const router = Router();

router.get("/", authMiddleware, getProfile);
router.patch("/", authMiddleware, updateUserProfile);
router.delete("/", authMiddleware, deleteUserProfile);

export default router;
