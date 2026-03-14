import UniversityModel from "../models/University.js";
import fs from "fs";
import path from "path";

export const CreateUniversity =async(req,res)=>{
    try{
        const univData=await UniversityModel.create({
            name:req.body.name,
            image:req?.file?.filename,
        });
        if(univData)res.status(201).send({
            message:"University has been Created"
        });
        else res.status(404).send({message:"unable to create"});
    }catch(error){
        console.log("Fail to submit Data");
    }
};
export const UpdateUniversity = async (req, res) => {
  try {
    // console.log("BODY 👉", req.body);
    // console.log("FILE 👉", req.file);

    const univ = await UniversityModel.findById(req.body.id);
    if (!univ)
      return res.status(404).send({ message: "University not found" });

    // ✅ SAFE delete old image
    if (req.file && univ.image) {
      const imgPath = path.resolve("UploadsUniv", univ.image);

      if (fs.existsSync(imgPath)) {
        fs.unlink(imgPath, (err) => {
          if (err) console.log("IMAGE DELETE ERROR 👉", err);
        });
      }
    }

   const univData=await UniversityModel.findByIdAndUpdate({_id:req.body.id},
             {
            name:req.body.name,
            image:req?.file?.filename,
        },
    );
        if(univData)res.status(200).send({
            message:"University has been Updated"
        });
        else res.status(404).send({message:"unable to Updated"});
    }catch(error){
        console.log("Fail to submit Data");
    }
};

// export const UpdateUniversity =async(req,res)=>{
//     try{
//         const univData=await UniversityModel.findByIdAndUpdate({_id:req.body.id},
//             {
//             name:req.body.name,
//             image:req?.file?.filename,
//         },
//     );
//         if(univData)res.status(200).send({
//             message:"University has been Updated"
//         });
//         else res.status(404).send({message:"unable to Updated"});
//     }catch(error){
//         console.log("Fail to submit Data");
//     }
// };
export const DeleteUniversity =async(req,res)=>{
    try{
        const univData=await UniversityModel.findByIdAndDelete({_id:req.body.id},);
        if(univData)res.status(200).send({
            message:"University has been Deleted"
        });
        else res.status(404).send({message:"unable to Deleted"});
    }catch(error){
        console.log("Fail to submit Data");
    }
};
export const GetUniversities =async(req,res)=>{
    try{
        const univData=await UniversityModel.find();
       res.status(200).send({univData});
    }catch(error){
        console.log("Fail to Submit Data");
    }

};