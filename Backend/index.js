import "dotenv/config";
import mongoose  from "mongoose";
import cors from "cors";
import multer from "multer";
import express from "express";
import { CreateUniversity, DeleteUniversity, GetUniversities, UpdateUniversity } from "./controllers/University.js";
import { CreateDepartment, DeleteDepartment, GetDepartmentsByUniversityId, UpdateDepartment } from "./controllers/Departmnet.js";
import { CreateProduct, DeleteProduct, GetProductsByDepartmentId, GetProductsDetails, UpdateProduct, UpdateProductQty } from "./controllers/Product.js";
import { Login, Register } from "./controllers/User.js";

import authMiddleware from "./middleware/authMiddleware.js";
import Cart from "./controllers/Cart.js";
import { changePassword, getProfile, updateProfile } from "./controllers/UserProfile.js";







const app=express();

app.use(express.json());
app.use(cors());

//UNiversity Module
const storageUniv=multer.diskStorage({
    destination:"UploadsUniv/",
    filename:(req,file,cb)=>{
        cb(null,`${Date.now()}--${file.originalname}`);
    },
});
const uploadUniv=multer({
    storage:storageUniv,
});

//http://localhost:8080/university
app.post("/university",uploadUniv.single("image"),CreateUniversity);
app.put("/university",uploadUniv.single("image"),UpdateUniversity);
app.delete("/university",DeleteUniversity);
app.get("/university",GetUniversities);
//Department Module
const storageDep=multer.diskStorage({
    destination:"UploadsDep/",
    filename:(req,file,cb)=>{
        cb(null,`${Date.now()}--${file.originalname}`);
    },
});
const uploadDep=multer({
    storage:storageDep,
});
// http://localhost:8080/department?universityId=697884ff63f62ee4b89c2200
app.post("/department",uploadDep.single("image"),CreateDepartment);
app.put("/department",uploadDep.single("image"),UpdateDepartment);
app.delete("/department",DeleteDepartment);
app.get("/department",GetDepartmentsByUniversityId)

// Product Module
const storagePrd=multer.diskStorage({
    destination:"Uploadsprd/",
    filename:(req,file,cb)=>{
        cb(null,`${Date.now()}--${file.originalname}`);
    },
});
const uploadPrd=multer({
    storage:storagePrd,
});
//http://localhost:8080/product
//GET..http://localhost:8080/product?departmentId=69789ded14a887d0ac742f95
//GETPRODUCTDETAIL...http://localhost:8080/productDetails?departmentId=69789ded14a887d0ac742f95

app.post("/product",uploadPrd.array("images"),CreateProduct);
app.put("/product",uploadPrd.array("images"),UpdateProduct);
app.delete("/product",DeleteProduct);
app.get("/product",GetProductsByDepartmentId);
app.get("/productDetails",GetProductsDetails);       
app.put("/updateProductQty",UpdateProductQty);

// User Module
app.post("/register",Register);
app.post("/login",Login);
//Cart Module

app.post("/api/cart/add",authMiddleware, Cart.addToCart);
app.get("/api/cart/count",authMiddleware,Cart.getCartCount);
app.get("/api/cart", authMiddleware, Cart.getCartItems);
app.post("/api/cart/create-payment-intent", authMiddleware, Cart.createPaymentIntent);
app.post("/api/cart/confirm-order", authMiddleware, Cart.confirmOrder);
//Image Access
app.use(express.static("UploadsUniv"));
app.use(express.static("UploadsDep"));
app.use(express.static("Uploadsprd"));

//edit profile
app.get("/api/profile",authMiddleware,getProfile);
app.put("/api/profile",authMiddleware,updateProfile);
//change password
app.put("/api/changePassword",authMiddleware,changePassword),

mongoose.connect(process.env.DB_URL)
.then((d)=>{
    console.log("DB Connected");
    app.listen(process.env.PORT,()=>{
    console.log("Server Running at Port:" + process.env.PORT);
    });
}).catch((error)=>{
    console.log("database connection error");
});