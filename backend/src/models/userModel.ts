// src/models/userModel.ts
import supabase from "../lib/supabase";

export type Profile = {
  id: string;
  name: string;
  phone: string;
  preferred_barber: string;
  created_at: string;
};

export type CreateProfileInput = {
  id: string;
  name: string;
  phone: string;
};

export type UpdateProfileInput = {
  name?: string;
  phone?: string;
  preferred_barber?: string;
};

// Get profile by user ID
export const getProfileById = async (userId: string) => {
  return await supabase.from("profiles").select("*").eq("id", userId).single();
};

// Create a new profile (called after register)
export const createProfile = async (data: CreateProfileInput) => {
  return await supabase
    .from("profiles")
    .insert({
      id: data.id,
      name: data.name,
      phone: data.phone,
    })
    .select()
    .single();
};

// Update profile
export const updateProfile = async (
  userId: string,
  data: UpdateProfileInput,
) => {
  return await supabase
    .from("profiles")
    .update(data)
    .eq("id", userId)
    .select()
    .single();
};

// Delete profile
export const deleteProfile = async (userId: string) => {
  return await supabase.from("profiles").delete().eq("id", userId);
};
