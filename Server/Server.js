import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import router from "./routes.js";
import cors from 'cors';
import multer from "multer";
import path from "path";
import { adminModel } from "./middleware.js";
dotenv.config();   

const app = express();

app.use(express.json());
app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174","http://localhost:5175"],
    credentials:true
})) 
app.use(cookieParser());

// Setup multer for product routes
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Product routes at /api level
app.post('/api/admin/products', upload.single("image"), async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const fileName = req.file.filename;
    if (!name || !price || !category || !fileName) {
      return res.json({ message: "Invalid product data", success: false });
    }
    const lastProduct = await adminModel.findOne().sort({ id: -1 });
    const newId = lastProduct ? lastProduct.id + 1 : 1;
    const newProduct = new adminModel({ id: newId, name, price, category, fileName });
    await newProduct.save();
    res.json({ message: "Product added successfully", success: true, product: newProduct });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
});

app.get('/api/getproducts', async (req, res) => {
  try {
    const products = await adminModel.find();
    const formattedProducts = products.map(product => ({
      id: product.id,
      name: product.name,
      category: product.category,
      new_price: parseFloat(product.price),
      old_price: 0,
      image: `http://localhost:1000/uploads/${product.fileName}`
    }));
    res.json({ message: "Products fetched successfully", success: true, products: formattedProducts });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
});

app.use('/api/auth', router)
app.use('/uploads', express.static('uploads'));

const PORT=1000;

mongoose.connect("mongodb://127.0.0.1:27017/commerce").then(()=>console.log("mongoose connected"))
app.listen(PORT,()=>{
    console.log(`app listening to ${PORT}`)
})
