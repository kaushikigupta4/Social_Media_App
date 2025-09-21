import { Divide } from "lucide-react";
import UserPostCard from "./UserPostCard";

export default function UserPosts(){
   const posts = [
  { postid: 1, caption: "nice", image: "", likes: 0, comments: "nice beauty" },
  { postid: 2, caption: "chilling vibes", image: "", likes: 12, comments: "love the mood!" },
  { postid: 3, caption: "sunset view", image: "", likes: 25, comments: "amazing colors" },
  { postid: 4, caption: "coding late night", image: "", likes: 18, comments: "relatable haha" },
  { postid: 5, caption: "coffee time", image: "", likes: 30, comments: "need one too!" },
  { postid: 6, caption: "weekend trip", image: "", likes: 42, comments: "looks so fun!" },
];

    return(
        <div className="w-full space-y-1">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      {
                posts.map((post)=>(
                    <UserPostCard post={post} key={post.postid}/>
                ))
             }
            </div>
       
        </div>
    )
}