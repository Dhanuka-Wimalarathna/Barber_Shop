// src/controllers/authController.ts
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import supabase from "../lib/supabase";
import { createProfile, getProfileById } from "../models/userModel";

// Generate JWT token
const generateToken = (id: string, email: string): string => {
  return jwt.sign({ id, email }, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });
};

// ── POST /api/auth/register ──
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, password } = req.body;

    // Validate input
    if (!name || !email || !phone || !password) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({ error: "Password must be at least 8 characters" });
      return;
    }

    // Create user in Supabase Auth
    const { data: authData, error: authError } =
      await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // auto confirm for now
      });

    if (authError) {
      res.status(400).json({ error: authError.message });
      return;
    }

    const userId = authData.user.id;

    // Create profile in profiles table
    const { data: profile, error: profileError } = await createProfile({
      id: userId,
      name,
      phone,
    });

    if (profileError) {
      // Rollback: delete the auth user if profile creation fails
      await supabase.auth.admin.deleteUser(userId);
      res.status(500).json({ error: "Failed to create profile" });
      return;
    }

    // Generate JWT
    const token = generateToken(userId, email);

    res.status(201).json({
      message: "Account created successfully",
      token,
      user: {
        id: userId,
        name: profile.name,
        email,
        phone: profile.phone,
        preferredBarber: profile.preferred_barber || "",
        joinedDate: new Date(profile.created_at).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── POST /api/auth/login ──
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }

    // Sign in with Supabase Auth
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const userId = authData.user.id;

    // Get profile from profiles table
    const { data: profile, error: profileError } = await getProfileById(userId);

    if (profileError || !profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }

    // Generate JWT
    const token = generateToken(userId, email);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: userId,
        name: profile.name,
        email,
        phone: profile.phone,
        preferredBarber: profile.preferred_barber || "",
        joinedDate: new Date(profile.created_at).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ── POST /api/auth/logout ──
export const logout = async (_req: Request, res: Response): Promise<void> => {
  // JWT is stateless — client just deletes the token
  res.status(200).json({ message: "Logged out successfully" });
};
