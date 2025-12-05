import express from "express";
import multer from "multer";
import Video from "../models/Video.js";
import { protect } from "../middleware/auth.js";

const router=express.Router();

const storage=multer.diskStorage({
 destination:(req,file,cb)=>cb(null,"backend/uploads/videos"),
 filename:(req,file,cb)=>cb(null,Date.now()+"-"+file.originalname)
});
const upload=multer({storage});

router.post("/",protect,upload.single("video"),async(req,res)=>{
 try{
   const {title,description}=req.body;
   const video=await Video.create({
     title,description,
     filePath:`/uploads/videos/${req.file.filename}`,
     owner:req.user._id
   });
   res.json(video);
 }catch(err){res.status(500).json({message:err.message});}
});

router.get("/",async(req,res)=>{
 const q=req.query.q;
 const filter=q?{title:{$regex:q,$options:"i"}}:{};
 const videos=await Video.find(filter).populate("owner","username").sort({createdAt:-1});
 res.json(videos);
});

router.get("/:id",async(req,res)=>{
 const video=await Video.findById(req.params.id).populate("owner","username");
 if(!video) return res.status(404).json({message:"Not found"});
 video.views+=1;
 await video.save();
 res.json(video);
});

router.post("/:id/like",protect,async(req,res)=>{
 const video=await Video.findById(req.params.id);
 if(!video) return res.status(404).json({message:"Not found"});
 video.likes+=1;
 await video.save();
 res.json({likes:video.likes});
});

router.get("/channel/:userId",async(req,res)=>{
 const videos=await Video.find({owner:req.params.userId}).sort({createdAt:-1});
 res.json(videos);
});

export default router;
