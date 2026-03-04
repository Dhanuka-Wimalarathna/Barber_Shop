// src/models/barberModel.ts
import supabase from "../lib/supabase";

export type Barber = {
  id: string;
  name: string;
  specialty: string;
  available: boolean;
  created_at: string;
};

// Get all available barbers
export const getAllBarbers = async () => {
  return await supabase
    .from("barbers")
    .select("*")
    .eq("available", true)
    .order("name");
};

// Get barber by ID
export const getBarberById = async (barberId: string) => {
  return await supabase.from("barbers").select("*").eq("id", barberId).single();
};
