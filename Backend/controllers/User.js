// import UserModel from "../models/User.js"

// export const Register=async(req,res)=>{
//     try{
//         let userInDb=await UserModel.findOne({email: req.body.email});
//         if(userInDb) return res.status(404).send({message:"User Already in Use"});
//         let userData=await UserModel.create({
//             ...req.body,
//             profilePic: req?.file?.filename,
//         });
//         if(userData) res.status(201).send({message:"User Created"});
//         else res.status(404).send({message:"Unable to create user"});
//     }catch(error){
//         console.log("Fail to submit data");
//     }
// };
// export const Login =async (req, res)=>{
//     try {
//         let userInDb=await UserModel.findOne({
//             email:req.body.email,
//             password:req.body.password,
//         });
//         if(userInDb)
//             res.status(200).send({id: userInDb._id, role:userInDb.role});
//         else return res.status(400).send({message:"wrong user / pass"});
//     } catch (error) {
//         console.log("fail to submit data");
//     }
// }
import UserModel from "../models/User.js";
import jwt from "jsonwebtoken"; // ✅ Yeh import add karna zaroori hai

export const Register = async(req,res)=>{
    try{
        let userInDb = await UserModel.findOne({email: req.body.email});
        if(userInDb) return res.status(400).send({message:"User Already in Use"}); // 400 is better for this
        
        let userData = await UserModel.create({
            ...req.body,
            profilePic: req?.file?.filename,
        });
        
        if(userData) res.status(201).send({message:"User Created"});
        else res.status(400).send({message:"Unable to create user"});
    }catch(error){
        console.log("Fail to submit data", error);
        res.status(500).send({message:"Server Error"});
    }
};

export const Login = async (req, res)=>{
    try {
        let userInDb = await UserModel.findOne({
            email: req.body.email,
            password: req.body.password,
        });

        if(userInDb) {
            // ✅ YAHAN BAN RAHA HAI AAPKA TOKEN!
            const token = jwt.sign(
                { id: userInDb._id, role: userInDb.role }, 
                process.env.JWT_SECRET, 
                { expiresIn: "7d" } // Token 7 din tak valid rahega
            );

            // Ab hum id, role ke sath sath 'token' bhi bhejenge
            res.status(200).send({
                message: "Login successful",
                id: userInDb._id, 
                role: userInDb.role,
                token: token // 👈 Yeh raha wo lamba sa token!
            });
        }
        else {
            return res.status(400).send({message:"wrong user / pass"});
        }
    } catch (error) {
        console.log("fail to submit data", error);
        res.status(500).send({message:"Server Error"});
    }
}