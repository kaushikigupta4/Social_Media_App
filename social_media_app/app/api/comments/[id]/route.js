"use server";
import { NextResponse } from "next/server";
import Comments from "@/models/comments";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import { cookies } from "next/headers";
import Post from "@/models/post";

export async function POST(req, { params }) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page")) || 1;
    const limit = parseInt(url.searchParams.get("limit")) || 10;
    const skip = (page - 1) * limit;

    const { comment } = await req.json(); // ✅ single comment, not "comments"
    const postId = params.id;

    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorised access" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const post = await Post.findById(postId);
    if (!post) {
      return NextResponse.json(
        { success: false, message: "Post not found" },
        { status: 404 }
      );
    }

    const newComment = await Comments.create({
      user: userId,
      post: postId,
      comment
    });

    post.comments.push(newComment._id); // ✅ only works if Post schema has ref
    await post.save();

    return NextResponse.json({
      success: true,
      message: "Comment added successfully",
      newComment
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req, { params }) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page")) || 1;
    const limit = parseInt(url.searchParams.get("limit")) || 10;
    const skip = (page - 1) * limit;
    const postId = params.id;

    const comments = await Comments.find({ post: postId })
      .populate("user", "username email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      message: "Comments retrieved",
      comments,
      pagination: {
        page: 2,
        limit: 10,
        totalPages: 5,
        totalComments: 50
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
