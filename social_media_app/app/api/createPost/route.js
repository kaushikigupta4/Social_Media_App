"use server";

import { NextResponse } from "next/server";
import Post from "@/models/post";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import {cookies} from "next/headers"
export async function POST(req) {
  try {
    await connectDB();
    const { image, caption } = await req.json();
    const token =cookies().get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorised access" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const newPost = await Post.create({
      image,
      user: userId,
      caption,
      likes:0,
      comments: []
    });

    newPost= await Post.findById(newPost._id).populate("user", "username email");
    return NextResponse.json({
      success: true,
      message: "Post created successfully",
      newPost
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
