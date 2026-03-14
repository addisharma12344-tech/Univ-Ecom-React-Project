import ProductModel from "../models/Product.js";
import fs from "fs";
import path from "path";


export const CreateProduct=async(req,res)=>{
    try {
        let images=req?.files?.map((item)=>{
            return item.filename;
        });
        const prdData=await ProductModel.create({
            name:req.body.name,
            description:req.body.description,
            qty:req.body.qty,
            price:req.body.price,
            images:images,
            department:req.body.departmentId
        });
        if(prdData) res.status(201).send({message:"Product Create!!"});
        else res.status(404).send({message:"Unable to Create Product"});
    } catch (error) {
        console.log("Fail to submit data");
    }
};
export const UpdateProduct=async (req,res)=>{ 
    try
     { 
         // 1️⃣ old product nikaalo
    // const product = await ProductModel.findById(req.body.id);

    // if (!product)
    //   return res.status(404).send({ message: "Product not found" });

    // // 2️⃣ old images delete (agar new images aayi ho)
    // if (req.files && req.files.length > 0) {
    //   product.images.forEach((img) => {
    //     const imgPath = path.join("Uploadsprd", img);
    //     if (fs.existsSync(imgPath)) {
    //       fs.unlinkSync(imgPath);
    //     }
    //   });
    // }

        let images=req?.files?.map((item)=>{ 
        return item.filename; });
         const prdData=await ProductModel.findByIdAndUpdate({_id:req.body.id}, 
            { name:req.body.name, 
                description:req.body.description, 
                qty:req.body.qty,
                 price:req.body.price,
                  images:images, 
                  department:req.body.departmentId,
                 }); if(prdData)res.status(200).send({message:"Product UPDATED!!"}); 
                 else res.status(404).send({message:"Unable to UPDATE Product"}); } 
                 catch (error) { 
                    console.log("Fail to submit data"); 
                }
                 };

// export const UpdateProduct = async (req, res) => {
//   try {
//     const id = req.params.id; // ✅ FIXED

//     const product = await ProductModel.findById(id);
//     if (!product)
//       return res.status(404).send({ message: "Product not found" });

//     let images = product.images; // keep old images by default

//     // If new images uploaded
//     if (req.files && req.files.length > 0) {

//       // delete old images
//       product.images.forEach((img) => {
//         const imgPath = path.join("Uploadsprd", img);
//         if (fs.existsSync(imgPath)) {
//           fs.unlinkSync(imgPath);
//         }
//       });

//       images = req.files.map((item) => item.filename);
//     }

//     const prdData = await ProductModel.findByIdAndUpdate(
//       id,
//       {
//         name: req.body.name,
//         description: req.body.description,
//         qty: req.body.qty,
//         price: req.body.price,
//         images: images,
//         department: req.body.departmentId,
//       },
//       { new: true }
//     );

//     if (prdData)
//       res.status(200).send({ message: "Product UPDATED!!" });
//     else
//       res.status(404).send({ message: "Unable to UPDATE Product" });

//   } catch (error) {
//     console.log(error);
//     res.status(500).send({ message: "Server Error" });
//   }
// };
// export const DeleteProduct=async (req,res)=>{
//      try {
//          const prdData=await ProductModel.findByIdAndDelete({_id:req.body.id});
//           if(prdData)res.status(200).send({message:"Product Deleted!!"});
//            else res.status(404).send({message:"Unable to Delete Product"}); 
//         } catch (error) 
//         { console.log("Fail to submit data"); }
//      };

export const DeleteProduct = async (req, res) => {
  try {
    const id = req.params.id; // ✅ FIXED

    const prdData = await ProductModel.findByIdAndDelete(id);

    if (prdData)
      res.status(200).send({ message: "Product Deleted!!" });
    else
      res.status(404).send({ message: "Unable to Delete Product" });

  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Server Error" });
  }
};
export const GetProductsByDepartmentId=async(req,res)=>{
    try {
        const prdData=await ProductModel.find({
            department:req.query.departmentId,
        }).populate({path:"department",populate:[{path:"university"}]});
        res.status(200).send({prdData});
    } catch (error) {
        console.log("fail to submit data")
    }
};
export const GetProductsDetails=async(req,res)=>{
    try {
        const prdData=await ProductModel.findOne(
            {
            _id:req.query.id,
        }).populate({path:"department",populate:[{path:"university"}]});
        res.status(200).send({prdData});
    } catch (error) {
        console.log("fail to submit data")
    }
};
export const UpdateProductQty=async(req,res)=>{
    try {
        let  productInDb=await ProductModel.findOne({_id:req.body.id});
        let active=true;
        if(productInDb.qty + req.body.qty <= 0) active=false;
        let prdData=await ProductModel.findByIdAndUpdate({_id:req.body.id},{
            qty:productInDb.qty - req.body.qty,
            active:active,
        },);
        if(prdData)res.status(200).send({message:"Product Updated"});
        else res.status(404).send({message:"unable to updated product"});
    } catch (error) {
        console.log("Fail To Submit Data");
    }
};