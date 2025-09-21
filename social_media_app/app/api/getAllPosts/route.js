"use server";

import { NextResponse } from "next/server";
import Post from "@/models/post";
import connectDB from "@/lib/db";

export async function GET(req) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page")) || 1;
    const limit = parseInt(url.searchParams.get("limit")) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({})
      .skip(skip)
      .limit(limit)
      .populate("user", "username email")
      .populate({
        path: "comments",
        select: "comment",
        populate: {
          path: "user",
          select: "username email",
        },
      });

    return NextResponse.json(
      { success: true, message: "All posts retrieved", posts },
      { status: 200 }
      
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Server error", error: err.message },
      { status: 500 }
    );
  }
}
