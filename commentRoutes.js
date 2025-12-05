import express from "express";
import Comment from "../models/Comment.js";
import { protect } from "../middleware/auth.js";

const router=express.Router();

router.get("/:videoId",async(req,res)=>{
 const comments=await Comment.find({video:req.params.videoId})
   .populate("user","username").sort({createdAt:-1});
 res.json(comments);
});

router.post("/:videoId",protect,async(req,res)=>{
 const {text}=req.body;
 const comment=await Comment.create({text,video:req.params.videoId,user:req.user._id});
 const populated=await comment.populate("user","username");
 res.json(populated);
});

export default router;
