import mongoose , {model, models}from "mongoose";

const PostSchema = new mongoose.Schema(
  {
    image: { type: String, required: true },
    user:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    caption:{type:String, required:true},
    likes: { type: Number, default: 0 },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
  },
  { timestamps: true }
);
const Post= models.Post || model("Post", PostSchema)
export default Post
