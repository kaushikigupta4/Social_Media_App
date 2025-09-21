"use server";

import { z } from "zod";
import User from "@/models/user";
import bcrypt from "bcryptjs";
;



// Validation schema
const registerValidation = z.object({
  username: z.string().min(1, { message: "Username is required" }),
  email: z.string().email({ message: "Invalid Email Address" }),
  password: z.string().min(4, { message: "Password must be at least 4 characters" })
});

export const registerAction = async ({ username, email, password }) => {
  try {
   

    // Validate input
    const result = registerValidation.safeParse({ username, email, password });
    if (!result.success) {
      return { success: false, error: result.error.flatten().fieldErrors };
    }

    // Check if user already exists
    const userExists = await User.findOne({ $or: [{ username }, { email }] });
    if (userExists) {
      return { success: false, error: { general: ["Username or email already taken"] } };
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    return { success: true, user };
  } catch (err) {
    return { success: false, error: { general: [err.message] } };
  }
};
