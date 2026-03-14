import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../../components/Header";

function EditProfile(){

const [form,setForm]=useState({
name:"",
email:"",
phone:""
});

const token = localStorage.getItem("token");


// GET PROFILE
const getProfile = async () => {

try{

const res = await axios.get(
"http://localhost:8080/api/profile",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

if(res.data){
setForm(res.data);
}

}catch(err){
console.log(err);
}

};


// UPDATE PROFILE
const updateProfile = async () => {

try{

await axios.put(
"http://localhost:8080/api/profile",
form,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

alert("Profile Updated");

}catch(err){
console.log(err);
alert("Update Failed");
}

};


const changeHandler=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};


useEffect(()=>{
getProfile();
},[]);


return(

<div>

<Header/>

<div className="container mt-4">

<h2>Edit Profile</h2>

<input
className="form-control mb-2"
name="name"
value={form?.name || ""}
onChange={changeHandler}
placeholder="Name"
/>

<input
className="form-control mb-2"
name="email"
value={form?.email || ""}
onChange={changeHandler}
placeholder="Email"
/>

<input
className="form-control mb-2"
name="phone"
value={form?.phone || ""}
onChange={changeHandler}
placeholder="Phone"
/>

<button
className="btn btn-primary"
onClick={updateProfile}
>
Update Profile
</button>

</div>

</div>

);

}

export default EditProfile;