"use server";

import connectDb from "@/lib/db";
import { NextResponse } from "next/server";
import { signinAction } from "@/actions/user-signin";

export async function POST(req) {
  try {
    await connectDb();

    const { email, password } = await req.json();

    const result = await signinAction({ email, password });

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: "Login unsuccessful", error: result.error },
        { status: 400 }
      );
    }


    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: result.user }
    );

    response.cookies.set({
      name: "token",
      value: result.token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
      secure: process.env.NODE_ENV === "production"
    });

    return response;

  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
