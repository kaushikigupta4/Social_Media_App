"use server";

import connectDb from "@/lib/db";
import { NextResponse } from "next/server";
import Post from "@/models/post";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function PUT(req, { params }) {
  try {
    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json({
        message: "User not authenticated"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    await connectDb();
    const postid = params.id;
    const { caption, image } = await req.json();
    const post = await Post.findById(postid);
    if (!post) {
      return NextResponse.json(
        {
          success: false,
          message: "post doesn't exists"
        },
        { status: 400 }
      );
    }
    if (post.user.toString() !== userId) {
      return NextResponse.json(
        { success: false, messgae: "you can only update your own post" },
        {
          status: 403
        }
      );
    }
    post.caption = caption;
    post.image = image;
    await post.save();

    return NextResponse.json(
      {
        success: true,
        message: "post updated successfully",
        post
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}



export async function DELETE(req, { params }) {
  try {
    const token = (await cookies()).get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "user not authenticated" },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    await connectDb();
    const postid = params.id;

    const post = await Post.findById(postid);
    if (!post) {
      return NextResponse.json(
        { success: false, message: "post doesn't exist" },
        { status: 404 }
      );
    }

    if (post.user.toString() !== userId) {
      return NextResponse.json(
        { success: false, message: "you can only delete your own posts" },
        { status: 403 }
      );
    }

    await Post.deleteOne({ _id: postid });

    return NextResponse.json(
      { success: true, message: "post deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", error: error.message },
      { status: 500 }
    );
  }
}
