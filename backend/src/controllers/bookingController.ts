// src/controllers/bookingController.ts
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  getBookingsByUserId,
  getBookingById,
  checkSlotAvailability,
  createBooking,
  cancelBooking,
} from "../models/bookingModel";
import { getBarberById } from "../models/barberModel";

// ── GET /api/bookings ──
export const getMyBookings = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const { data: bookings, error } = await getBookingsByUserId(userId);

    if (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
      return;
    }

    res.status(200).json({ bookings });
  } catch (err) {
    console.error("Get bookings error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── GET /api/bookings/:id ──
export const getBooking = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = String(req.params["id"]);
    const userId = req.user!.id;

    const { data: booking, error } = await getBookingById(id);

    if (error || !booking) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }

    // Make sure the booking belongs to the requesting user
    if (booking.user_id !== userId) {
      res.status(403).json({ error: "Unauthorized" });
      return;
    }

    res.status(200).json({ booking });
  } catch (err) {
    console.error("Get booking error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── POST /api/bookings ──
export const createNewBooking = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { service, barber_id, date, time, price, notes } = req.body;

    // Validate required fields
    if (!service || !barber_id || !date || !time || !price) {
      res.status(400).json({ error: "Missing required booking fields" });
      return;
    }

    // Check barber exists
    const { data: barber, error: barberError } = await getBarberById(barber_id);
    if (barberError || !barber) {
      res.status(404).json({ error: "Barber not found" });
      return;
    }

    // Check if slot is available
    const { data: existing } = await checkSlotAvailability(
      barber_id,
      date,
      time,
    );

    if (existing && existing.length > 0) {
      res.status(409).json({
        error: "This time slot is already booked. Please choose another.",
      });
      return;
    }

    // Create the booking
    const { data: booking, error } = await createBooking({
      user_id: userId,
      service,
      barber_id,
      barber_name: barber.name,
      date,
      time,
      price,
      notes: notes || "",
    });

    if (error || !booking) {
      res.status(500).json({ error: "Failed to create booking" });
      return;
    }

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (err) {
    console.error("Create booking error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── PATCH /api/bookings/:id/cancel ──
export const cancelUserBooking = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = String(req.params["id"]);
    const userId = req.user!.id;

    // Check booking exists and belongs to user
    const { data: existing } = await getBookingById(id);

    if (!existing) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }

    if (existing.user_id !== userId) {
      res.status(403).json({ error: "Unauthorized" });
      return;
    }

    if (existing.status === "cancelled") {
      res.status(400).json({ error: "Booking is already cancelled" });
      return;
    }

    if (existing.status === "completed") {
      res.status(400).json({ error: "Cannot cancel a completed booking" });
      return;
    }

    const { data: booking, error } = await cancelBooking(id, userId);

    if (error || !booking) {
      res.status(500).json({ error: "Failed to cancel booking" });
      return;
    }

    res.status(200).json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (err) {
    console.error("Cancel booking error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
