import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,   
  },
  email: {
    type: String,
    unique: true,
    required: true,   
  },
  password: {
    type: String,
    required: true,  
  }
});
const reviewSchema=new mongoose.Schema({
  user:{
    type:String,
    required:true
  },
  product:{
    type:String,
    required:true
  },
  review:{
    type:String,
    required:true
  },
  rating:{
    type:String,
    required:true
  },
  date:{
    type:Date,
    default:Date.now()
  }
});
const adminSchema=new mongoose.Schema({
  id:{
    type:Number,
    unique:true
  },
  name:{
    type:String,
    required:true
  },
  price :{
    type:String,
    required:true
  },
  category:{
    type:String,
    required:true
  },
  fileName:{
    type:String,
    required:true
  }
});
export const reviewModel=mongoose.model("Review",reviewSchema)
export const userModel = mongoose.model("User", userSchema);
export const adminModel = mongoose.model("Admin", adminSchema);

