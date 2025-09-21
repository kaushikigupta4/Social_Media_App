"use server";

import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "No active session found"
        },
        { status: 400 }
      );
    }
    const response = NextResponse.json(
      {
        success: true,
        message: "Logged out successfully"
      },
      { status: 200 }
    );
    response.cookies.set({
      name: "token",
      value: "",
      httpOnly: true,
      path: "/",
      expires: new Date(0)
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
