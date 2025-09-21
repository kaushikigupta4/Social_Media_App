"use client";

import HomePagePosts from "./components/HomePagePosts";
import UserPostCard from "./components/UserPostCard";

export default function Home() {
  const posts = [
    { postid: 1, caption: "nice", image: "", likes: 0, comments: "nice beauty" },
    { postid: 2, caption: "chilling vibes", image: "", likes: 12, comments: "love the mood!" },
    { postid: 3, caption: "sunset view", image: "", likes: 25, comments: "amazing colors" },
    { postid: 4, caption: "coding late night", image: "", likes: 18, comments: "relatable haha" },
    { postid: 5, caption: "coffee time", image: "", likes: 30, comments: "need one too!" },
    { postid: 6, caption: "weekend trip", image: "", likes: 42, comments: "looks so fun!" },
  ];

  const recentPosts = posts.slice(-3).reverse();
  

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      {/* Recent Posts / Stories (Optional) */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-green-500 mb-4 border-b-2 border-green-500 inline-block pb-1">
          Recent Posts
        </h2>
        <div className="  overflow-x-auto pb-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <div key={post.postid} className="flex-shrink-0 w-72 transition-transform hover:scale-105">
              <HomePagePosts post={post} />
            </div>
          ))}
        </div>
      </section>

      {/* Main Feed */}
      <section>
        <h2 className="text-3xl font-bold text-green-500 mb-6 border-b-2 border-green-500 inline-block pb-1">
          All Posts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.postid} className="transition-transform hover:scale-105">
              <HomePagePosts post={post} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
