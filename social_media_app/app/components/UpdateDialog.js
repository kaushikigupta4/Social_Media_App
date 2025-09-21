"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";

export default function UpdateDialog({ post }) {
  return (
    <Dialog>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <button className="p-1 rounded-md hover:bg-green-700 transition">
          <Edit size={16} className="text-green-400" />
        </button>
      </DialogTrigger>

      {/* Dialog Content */}
      <DialogContent className="bg-gray-900 text-white border border-gray-700 rounded-xl max-w-md">
        <DialogHeader>
          <DialogTitle className="text-green-400">Update Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-3">
          {/* Prefill caption */}
          <Textarea
            
            placeholder="Update caption..."
            className="bg-gray-800 border-gray-700 focus:ring-green-500 focus:border-green-500"
          />

          {/* Prefill image */}
          <input
            
            placeholder="Image URL"
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 text-white focus:ring-green-500 focus:border-green-500"
          />

          <Button className="bg-green-500 hover:bg-green-600 text-white w-full">
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
