import EditModel from "../models/Edit.js";
import UserModel from "../models/User.js";

// GET PROFILE
export const getProfile = async (req,res)=>{

try{

const user = await EditModel.findById(req.userId).select("-password");

res.json(user);

}catch(error){

console.log(error);

res.status(500).json({
message:"Server Error"
});

}

};


// UPDATE PROFILE
export const updateProfile = async (req,res)=>{

try{

const {name,email,phone} = req.body;

const user = await EditModel.findByIdAndUpdate(
req.userId,
{name,email,phone},
{new:true}
).select("-password");

res.json({
message:"Profile Updated",
user
});

}catch(error){

console.log(error);

res.status(500).json({
message:"Update Failed"
});
}
};


export const changePassword = async (req,res)=>{

try{

const {oldPassword,newPassword} = req.body;

// user find
const user = await UserModel.findById(req.userId);

if(!user){
return res.status(404).json({
message:"User not found"
});
}

// old password check
if(user.password !== oldPassword){
return res.status(400).json({
message:"Old password incorrect"
});
}

// new password update
user.password = newPassword;

await user.save();

res.json({
message:"Password changed successfully"
});

}catch(err){

console.log(err);

res.status(500).json({
message:"Server Error"
});

}

};