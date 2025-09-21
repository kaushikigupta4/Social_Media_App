"use server";
import User from "@/models/user";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const signinAction = async ({ email, password }) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, error: { email: ["Email doesn't exist"] } };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return { success: false, error: { password: ["Invalid Password"] } };
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { success: true, token, user };
  } catch (error) {
    // Handles unexpected errors
    return { success: false, error: { general: [error.message] } };
  }
};
