// src/models/bookingModel.ts
import supabase from "../lib/supabase";

export type Booking = {
  id: string;
  user_id: string;
  service: string;
  barber_id: string;
  barber_name: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  price: string;
  notes: string;
  created_at: string;
};

export type CreateBookingInput = {
  user_id: string;
  service: string;
  barber_id: string;
  barber_name: string;
  date: string;
  time: string;
  price: string;
  notes?: string;
};

// Get all bookings for a user
export const getBookingsByUserId = async (userId: string) => {
  return await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", userId)
    .order("date", { ascending: false });
};

// Get a single booking by ID
export const getBookingById = async (bookingId: string) => {
  return await supabase
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .single();
};

// Check if a time slot is already booked for a barber
export const checkSlotAvailability = async (
  barberId: string,
  date: string,
  time: string,
) => {
  return await supabase
    .from("bookings")
    .select("id")
    .eq("barber_id", barberId)
    .eq("date", date)
    .eq("time", time)
    .not("status", "eq", "cancelled");
};

// Create a new booking
export const createBooking = async (data: CreateBookingInput) => {
  return await supabase.from("bookings").insert(data).select().single();
};

// Cancel a booking
export const cancelBooking = async (bookingId: string, userId: string) => {
  return await supabase
    .from("bookings")
    .update({ status: "cancelled" })
    .eq("id", bookingId)
    .eq("user_id", userId) // ensure user owns this booking
    .select()
    .single();
};
