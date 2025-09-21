"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import HomePagePosts from "./HomePagePosts";

export default function HomePageFeed() {
  
  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ["allPosts"],
    queryFn: async () => {
      const res = await axios.get("/api/getAllPosts");
      return res.data;
    },
  });

  if (isLoading) {
    return <p className="text-center text-gray-400">Loading posts...</p>;
  }

  if (isError) {
    return <p className="text-center text-red-500">Failed to load posts</p>;
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center p-6">
      {posts?.map((post) => (
        <HomePagePosts key={post.id} post={post} />
      ))}
    </div>
  );
}
