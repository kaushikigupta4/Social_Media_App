import mongoose, {models, model} from "mongoose";
const ProfileSchema = new mongoose.Schema({
  user:{ type: mongoose.Schema.Types.ObjectId, ref:"User", required:true },
  bio: { type: String, required: true },
  profileImage: { type: String, required: true }
});
const Profile= models.Profile || model("Profile", ProfileSchema)
export default Profile