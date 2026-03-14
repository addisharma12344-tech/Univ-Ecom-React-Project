import DepartmentModel from "../models/Department.js"
import fs from "fs";
import path from "path";
export const CreateDepartment =async(req,res)=>{
    try{
        const depData=await DepartmentModel.create({
            name:req.body.name,
            image:req?.file?.filename,
            university:req.body.universityId
        });
        if(depData)res.status(201).send({message:"Dep created"});
        else res.status(404).send ({message:"Unable to create dep"});
    }catch(error){
        console.log("fail to submit data");
    }
};
export const UpdateDepartment =async (req,res)=>{
    try{
          // 1️⃣ old department nikaalo
    const dep = await DepartmentModel.findById(req.body.id);

    if (!dep)
      return res.status(404).send({ message: "Department not found" });

    // 2️⃣ old image delete (agar new image aayi ho)
    if (req.file && dep.image) {
      const imgPath = path.join("UploadsDep", dep.image);
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    }
        const depData=await DepartmentModel.findByIdAndUpdate({_id:req.body.id}, 
          { 
             name:req.body.name,
            image:req?.file?.filename,
            university:req.body.universityId,
        },);
        if(depData)res.status(200).send({message:"Dep Updated"});
        else res.status(404).send ({message:"Unable to Updated dep"});
    }catch(error){
        console.log("fail to submit data");
    }
};
export const DeleteDepartment =async (req,res)=>{
    try{
        const depData=await DepartmentModel.findByIdAndDelete({_id:req.body.id});
        if(depData)res.status(200).send({message:"Dep Deleted"});
        else res.status(404).send ({message:"Unable to Delete dep"});
    }catch(error){
        console.log("fail to submit data");
    }
};
export const GetDepartmentsByUniversityId=async(req,res)=>{
    try{
        const depData=await DepartmentModel.find({university:req.query.universityId           
        }).populate("university");
        res.status(200).send({depData});
    }catch(error){
        console.log("Fail to submit data");
    }
};