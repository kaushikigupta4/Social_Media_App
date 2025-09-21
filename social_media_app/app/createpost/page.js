"use client";

import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function CreatePost() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 flex justify-center">
      <Card className="w-full max-w-md border border-gray-800 bg-gray-900 rounded-2xl shadow-lg">
        <CardHeader>
          <h2 className="text-2xl font-bold text-green-500">Create a Post</h2>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Caption Input */}
          <Textarea
            placeholder="Write something..."
            className="bg-gray-800 border-gray-700 focus:ring-green-500 focus:border-green-500"
          />

          {/* Image Upload */}
          <div className="flex flex-col space-y-2">
            <label className="cursor-pointer bg-gray-800 px-4 py-2 rounded-md text-green-500 hover:bg-gray-700 text-center">
              Upload Image
              <input type="file" accept="image/*" className="hidden" />
            </label>

            {/* Static Preview Placeholder */}
            <div className="w-full h-48 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center text-gray-500">
              Image Preview
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button className="bg-green-500 hover:bg-green-600">
            Post
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
