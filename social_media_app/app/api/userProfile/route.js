"use server";
import connectDb from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Profile from "@/models/profile";

export async function POST(req) {
  try {
    await connectDb();
    const { bio, profileImage } = await req.json();

    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const existingProfile = await Profile.findOne({ user: userId }).populate("user", "username email")
    if (existingProfile) {
      return NextResponse.json(
        {
          success: false,
          message: "Profile already created",
          profile: existingProfile
        },
        { status: 409 }
      );
    }

    const newUserProfile = await Profile.create({
      user: userId,
      bio,
      profileImage
    });

    return NextResponse.json(
      {
        success: true,
        message: "Profile created successfully",
        profile: newUserProfile
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Profile creation error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}




export async function PUT(req) {
  try {
    await connectDb();
    const { bio, profileImage } = await req.json();
    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const updatedProfile = await Profile.findOneAndUpdate(
      { user: userId },
      {
        $set: { profileImage, bio }
      },
      { new: true }
    );
    if (!updatedProfile) {
  return NextResponse.json(
    { success: false, message: "Profile not found" },
    { status: 404 }
  );
}
    return NextResponse.json({
      success: true,
      message: "profile updated", 
      updatedProfile
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
  
export async function GET(req) {
  try {
    await connectDb();
    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const profile = await Profile.findOne( {user:userId}).populate("user", "username email");
    if(!profile){
       return NextResponse.json(
      {
        success: false,
        message: "Profile not found",
        profile
      },
      { status: 400 }
    );  
    }
  
    return NextResponse.json(
      {
        success: true,
        message: "Profile found successfully",
        profile
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Profile:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
