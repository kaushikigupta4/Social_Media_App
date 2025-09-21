import mongoose, { model, models } from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    comment: { type: String, required: true }, // better to name this `comment` not `comments`
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true }
  },
  { timestamps: true }
);

const Comment = models.Comment || model("Comment", CommentSchema);
export default Comment;
