import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Post from "@/models/post";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req, { params }) {
  try {
    await connectDB();

    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const postId = params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return NextResponse.json({ success: false, message: "Post not found" }, { status: 404 });
    }

    // Toggle like/unlike using a query param from frontend
    const { action } = await req.json(); // action = "like" or "unlike"

    if (action === "like") {
      post.likes += 1;
    } else if (action === "unlike" && post.likes > 0) {
      post.likes -= 1;
    }

    await post.save();

    return NextResponse.json({
      success: true,
      message: action === "like" ? "Post liked" : "Post unliked",
      likesCount: post.likes,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
