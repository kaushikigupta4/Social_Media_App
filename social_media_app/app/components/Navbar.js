"use client";

import { Home, Search, MessageCircle, PlusSquare, Bell, User, Link } from "lucide-react";

import { useRouter } from "next/navigation";

export default function Navbar() {
    const router= useRouter();
   const handleAvatar=()=>{
    router.push("/userprofile")
   }
  return (
    <nav className="w-full bg-black border-b border-gray-800 px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      {/* Left - Logo */}
      <div className="flex items-center space-x-2">
        <h1 className="text-2xl font-bold text-green-400 tracking-wide">
          SnapSphere
        </h1>
      </div>

      {/* Middle - Navigation Links */}
      <div className="hidden sm:flex items-center space-x-6 text-gray-400">
        <button className="hover:text-green-400 transition" onClick={()=>router.push("/")}>
          <Home size={22} />
        </button>
        <button className="hover:text-green-400 transition">
          <Search size={22} />
        </button>
        <button className="hover:text-green-400 transition">
          <MessageCircle size={22} />
        </button>
         <button className="hover:text-green-400 transition">
          < PlusSquare size={22} onClick={()=>router.push("/createpost")}/>
        </button>
        
        <button className="hover:text-green-400 transition">
          <Bell size={22} />
        </button>
      </div>

      {/* Right - User Profile */}
      <div className="flex items-center space-x-3">
        <img

          onClick={handleAvatar}
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kaushiki"
          alt="User"
          className="w-9 h-9 rounded-full border border-gray-700 hover:border-green-400 transition cursor-pointer"
        />
       
      </div>
    </nav>
  );
}
