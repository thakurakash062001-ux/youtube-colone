import mongoose from "mongoose";

const videoSchema=new mongoose.Schema({
  title:{type:String,required:true},
  description:String,
  filePath:{type:String,required:true},
  thumbnailPath:String,
  views:{type:Number,default:0},
  likes:{type:Number,default:0},
  owner:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
},{timestamps:true});

export default mongoose.model("Video",videoSchema);
