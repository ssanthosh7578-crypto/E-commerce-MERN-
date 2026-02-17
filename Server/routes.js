import dotenv from "dotenv";
dotenv.config();
import {  reviewModel, userModel } from "./middleware.js";
import bcrypt from 'bcrypt'
import express from 'express'
import jwt from "jsonwebtoken"
import transporter from "./Nodemailer.js";
import { decode } from './jwtverify.js'

const router=express.Router();

router.post('/register',async(req,res)=>{
  try {
     const {name,email,password}=req.body
    if(!name||!email||!password){
        return res.status(400).json({Message:'invalide please fill the details',success:false})
    }
    const existUser = await userModel.findOne({ email });
    if (existUser) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    const hash=await bcrypt.hash(password,10)
    const user=new userModel({name,email,password:hash})
    await user.save();
    await transporter.sendMail({
         from:process.env.email,
        to: user.email,
    subject: "Hello ✔",
    text: "Hello welcome to santho e-commerce app", 
    
    })
    res.status(201).json({message:'registered successfully',success:true})
  } catch (error) {
    res.status(500).send(error)
  }
}
)
router.post('/login',async(req,res)=>{
    try {
        const {email,password}=req.body
    if(!email || !password){
        return res.json({Message:'invalide please fill the details',success:false})
    }
    const user=await userModel.findOne({email})
    if(!user){
        return res.json({message:"no user find",success:false})
    }
    const compare=await bcrypt.compare(password,user.password)
    if(!compare){
        return res.json({message:"invalid password",succes:false})
    }
    const token= jwt.sign( { id: user._id },
      process.env.SECRET,
      { expiresIn: "1d" })
    res.cookie("token", token, {
  httpOnly: true,
  secure: false,      
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000 
});
res.json({
  message: "Login successful",
  success: true
});
    } catch (error) {
  console.log("LOGIN ERROR:", error);   // 👈 this will show real reason
  res.status(500).json({
    message: error.message,
    success: false
  });
}

    

})
router.post('/logout',(req,res)=>{
     try {
    res.clearCookie("token");

    res.json({
      message: "Logout successful",
      success: true
    });
  } catch (error) {
    res.json({
      message: error.message,
      success: false
    });
  }
})
router.get('/me',decode,async(req,res)=>{
        try {
    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
    } catch (error) {
         res.json({
      message: error.message,
      success: false
    });
    }
})
router.post('/subscribe',async(req,res)=>{
  try {
    const {email}=req.body
    if(!email){
      return res.json({message:'invalide email',success:false})
    }
    await transporter.sendMail({
         from:process.env.email,
        to: email,
    subject: "Subscription ✔",
    text: "Hello welcome to santho e-commerce app, you have successfully subscribed to our newsletter",
    })
    res.json({message:'Subscribed successfully',success:true})
  } catch (error) {
      res.json({message:error.message,success:false})
  }
})

//review route
router.post("/review",decode,async(req,res)=>{
 try {
  const {review,rating,productId}=req.body
  const userId = req.userId;
  
  if(!review || !rating || !productId){
    return res.json({message:"invalid review, rating, or productId",success:false})
  }
  const existingReview = await reviewModel.findOne({user:userId,product:productId});
  if(existingReview){
    return res.json({message:"already review",success:false})
  }else{
    const newreview=new reviewModel({user:userId,product:productId,review,rating})
    await newreview.save()
    res.json({message:"review submitted successfully",success:true})  
  }
 } catch (error) {
   res.json({message:error.message,success:false})
 }
})
router.get("/existreview",decode,async(req,res)=>{
  try {
    const userId = req.userId;              // from token
    const productId = req.query.productId; // from frontend

    const reviewData = await reviewModel.findOne({
      user: userId,
      product: productId
    });

    if(!reviewData) {
      return res.json({message:"no review found",success:false})
    }
    res.json({message:"review found",success:true,review:reviewData.review,rating:reviewData.rating,date:reviewData.date})
  } catch (error) {
    res.json({message:error.message,success:false})
 
  }
})
router.put("/update",decode,async(req,res)=>{
  try {
    const {review,rating,productId}=req.body
    const userId = req.userId;
    if(!review || !rating || !productId){
      return res.json({message:"invalid review, rating, or productId",success:false})
    }
    const existingReview=await reviewModel.findOne({user:userId,product:productId})
    if(!existingReview){
      return res.json({message:"no existing review to update",success:false})
    }
    existingReview.review=review
    existingReview.rating=rating
    existingReview.date=Date.now()
    await existingReview.save()
    res.json({message:"review updated successfully",success:true,review:existingReview.review,rating:existingReview.rating,date:existingReview.date})
  } catch (error) {
     res.json({message:error.message,success:false})
  }
})
router.delete('/delete',decode,async(req,res)=>{
  try {
    const userId=req.userId;
    const productId=req.body.productId
    if(!productId){
      return res.json({message:"invalid productId",success:false})
    }
    const existingReview=await reviewModel.findOne({user:userId,product:productId})
    if(!existingReview){
      return res.json({message:"no existing review to delete",success:false})
    }
    await reviewModel.deleteOne({user:userId,product:productId,review:existingReview.review,rating:existingReview.rating,date:existingReview.date})
    res.json({message:"review deleted successfully",success:true})
  } catch (error) {
        res.json({message:error.message,success:false})
  }
})

export default router;
