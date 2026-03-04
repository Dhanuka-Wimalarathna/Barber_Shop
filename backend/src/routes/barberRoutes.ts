// src/routes/barberRoutes.ts
import { Router } from "express";
import { getBarbers, getBarber } from "../controllers/barberController";

const router = Router();

// Public routes — no auth needed to view barbers
router.get("/", getBarbers);
router.get("/:id", getBarber);

export default router;
