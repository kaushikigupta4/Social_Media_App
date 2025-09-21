"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Plus } from "lucide-react";
import { LogOut} from "lucide-react"
import UserPosts from "../components/UserPosts";
import { useRouter } from "next/navigation";
export default function UserProfile() {
  const router= useRouter();
  return (
    <div className="min-h-screen bg-black flex flex-col items-center py-10 space-y-8">
      {/* Profile Section */}
      <Card className="w-full max-w-3xl shadow-xl border border-gray-800 bg-gray-900 text-white hover:shadow-green-500/50 transition-shadow duration-300">
        <CardContent className="flex items-center justify-between">
          {/* Left: Profile Image */}
          <Avatar className="w-24 h-24 ring-4 ring-green-500">
            <AvatarImage src="https://i.pravatar.cc/150?img=3" alt="Profile Picture" />
            <AvatarFallback>UG</AvatarFallback>
          </Avatar>

          {/* Middle: Name + Bio */}
          <div className="flex-1 px-6">
            <h2 className="text-2xl font-bold text-green-500">Kaushiki Gupta</h2>
            <p className="text-gray-300 mt-2 max-w-md">
              Hi! I’m Kaushiki, a final-year IT student and a full-stack developer. 
              I love building web apps, working on machine learning projects, and 
              exploring new technologies.
            </p>
          </div>

          {/* Right: Create Post Button */}
          <div className="space-y-2"> <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl shadow-md transition" onClick={()=>router.push("/createpost")}>
            <Plus size={20} />
            <span>Create Post</span>
          </button>
           <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-xl shadow-md transition" >
          <LogOut size={20} />
            <span>Sign out</span>
          </button></div>
         
        </CardContent>
      </Card>

      {/* User Posts Section */}
      <div className="w-full  text-white">
        <h2 className="text-xl font-semibold text-green-500 mb-4">My Posts</h2>
        <div className="border border-gray-800 rounded-lg p-6 bg-gray-900 text-gray-400 flex flex-col space-y-4">
          <UserPosts />
        </div>
      </div>
    </div>
  );
}
