// src/controllers/barberController.ts
import { Request, Response } from "express";
import { getAllBarbers, getBarberById } from "../models/barberModel";

// ── GET /api/barbers ──
export const getBarbers = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { data: barbers, error } = await getAllBarbers();

    if (error) {
      res.status(500).json({ error: "Failed to fetch barbers" });
      return;
    }

    res.status(200).json({ barbers });
  } catch (err) {
    console.error("Get barbers error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── GET /api/barbers/:id ──
export const getBarber = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = String(req.params["id"]);

    const { data: barber, error } = await getBarberById(id);

    if (error || !barber) {
      res.status(404).json({ error: "Barber not found" });
      return;
    }

    res.status(200).json({ barber });
  } catch (err) {
    console.error("Get barber error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
