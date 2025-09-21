"use client";

import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Heart, MessageCircle, Bookmark } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function HomePagePosts({ post }) {
  return (
    <Card className="w-[350px] min-h-[350px] border border-gray-800 bg-gradient-to-b from-gray-900 to-black text-white rounded-2xl shadow-lg hover:shadow-green-500/20 transition duration-300 flex flex-col">
      {/* Post Header */}
    <CardHeader className="pb-2">
  <div className="flex items-center gap-2">
    {/* Avatar */}
    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-black font-bold">
      {post.user?.username?.[0]?.toUpperCase() || "U"}
    </div>

    {/* Username + Caption */}
    <div>
      <h4 className="text-sm font-medium text-white">{post.user?.username}</h4>
      <p className="text-xs text-gray-400">{post.caption}</p>
    </div>
  </div>
</CardHeader>


      {/* Post Image (if available) */}
      {post.image && (
        <CardContent className="flex justify-center p-0 flex-1">
          <img
            src={post.image}
            alt={post.caption}
            className="rounded-xl w-full max-h-60 object-cover hover:opacity-95 transition duration-300"
          />
        </CardContent>
      )}

      {/* Spacer if no image */}
      {!post.image && <div className="flex-1"></div>}

      {/* Post Footer (Likes + Comments + Save) */}
      <CardFooter className="flex justify-between items-center text-gray-400 text-sm mt-3 border-t border-gray-800 pt-3">
        {/* Likes */}
        <div className="flex items-center gap-2 hover:text-red-400 transition duration-200 cursor-pointer">
          <Heart size={18} className="text-red-500" />
          <span>{post.likes} Likes</span>
        </div>

        {/* Comments with Modal */}
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex items-center gap-2 hover:text-green-400 transition duration-200 cursor-pointer">
              <MessageCircle size={18} className="text-green-400" />
              <span>{post.comments}</span>
            </div>
          </DialogTrigger>

          <DialogContent className="bg-gray-900 text-white border border-gray-700 rounded-xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg text-green-400">Comments</DialogTitle>
            </DialogHeader>

            {/* Existing comments container */}
            <div className="space-y-3 mt-3">
              <p className="p-2 bg-gray-800 rounded-md">{post.comments}</p>
              {/* Map more comments here */}
            </div>

            {/* Add new comment */}
            <div className="mt-4 space-y-2">
              <Textarea
                placeholder="Write your comment..."
                className="bg-gray-800 border-gray-700 focus:ring-green-500 focus:border-green-500"
              />
              <Button className="bg-green-500 hover:bg-green-600 text-white w-full">
                Post Comment
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Save Button */}
        <div className="flex items-center gap-2 hover:text-yellow-400 transition duration-200 cursor-pointer">
          <Bookmark size={18} className="text-gray-400" />
          <span>Save</span>
        </div>
      </CardFooter>
    </Card>
  );
}  