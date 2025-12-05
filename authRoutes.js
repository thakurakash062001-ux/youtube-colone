import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();
const genToken=id=>jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7d"});

router.post("/register",async(req,res)=>{
 try{
   const {username,email,password}=req.body;
   if(await User.findOne({email})) return res.status(400).json({message:"Email already in use"});
   const user=await User.create({username,email,password});
   res.json({_id:user._id,username:user.username,email:user.email,token:genToken(user._id)});
 }catch(err){res.status(500).json({message:err.message});}
});

router.post("/login",async(req,res)=>{
 try{
   const {email,password}=req.body;
   const user=await User.findOne({email});
   if(!user || !(await user.matchPassword(password))) return res.status(401).json({message:"Invalid credentials"});
   res.json({_id:user._id,username:user.username,email:user.email,token:genToken(user._id)});
 }catch(err){res.status(500).json({message:err.message});}
});

export default router;
