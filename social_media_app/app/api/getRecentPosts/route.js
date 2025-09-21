"use server";

import { NextResponse } from "next/server";
import Post from "@/models/post";
import Comment from "@/models/comments";

import connectDB from "@/lib/db";
export async function GET() {
  try {
    await connectDB();
    const posts = await Post.find({}).sort({createdAt:-1}).limit(10)
    .populate("user", "username email")
    .populate({
      path:"comments", select :"comment", 
      populate:{
        path:"user", 
        select:"username email"
      }
    }
    )
    
    return NextResponse.json(
      { success: true, message: " all  recent posts retrieved", posts },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "server error", error: err.message },
      { status: 500 }
    );
}
}