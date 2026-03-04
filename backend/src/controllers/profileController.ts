// src/controllers/profileController.ts
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import {
  getProfileById,
  updateProfile,
  deleteProfile,
} from "../models/userModel";
import supabase from "../lib/supabase";

// ── GET /api/profile ──
export const getProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const { data: profile, error } = await getProfileById(userId);

    if (error || !profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }

    res.status(200).json({
      user: {
        id: profile.id,
        name: profile.name,
        email: req.user!.email,
        phone: profile.phone,
        preferredBarber: profile.preferred_barber || "",
        joinedDate: new Date(profile.created_at).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      },
    });
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── PATCH /api/profile ──
export const updateUserProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { name, phone, preferred_barber } = req.body;

    if (!name && !phone && !preferred_barber) {
      res.status(400).json({ error: "Nothing to update" });
      return;
    }

    const { data: profile, error } = await updateProfile(userId, {
      name,
      phone,
      preferred_barber,
    });

    if (error || !profile) {
      res.status(500).json({ error: "Failed to update profile" });
      return;
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: profile.id,
        name: profile.name,
        email: req.user!.email,
        phone: profile.phone,
        preferredBarber: profile.preferred_barber || "",
      },
    });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── DELETE /api/profile ──
export const deleteUserProfile = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user!.id;

    // Delete profile from profiles table
    const { error: profileError } = await deleteProfile(userId);
    if (profileError) {
      res.status(500).json({ error: "Failed to delete profile" });
      return;
    }

    // Delete user from Supabase Auth
    const { error: authError } = await supabase.auth.admin.deleteUser(userId);
    if (authError) {
      res.status(500).json({ error: "Failed to delete account" });
      return;
    }

    res.status(200).json({ message: "Account deleted successfully" });
  } catch (err) {
    console.error("Delete profile error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
