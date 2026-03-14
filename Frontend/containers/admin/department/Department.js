import axios from "axios";
import React, { useEffect, useState } from "react";
import{useLocation, useNavigate} from "react-router-dom";
import AppRoutes from "../../../navigations/Route";
import ROUTES from "../../../navigations/Route";


function useQuery(){
  const{search}=useLocation();
  return React.useMemo(()=> new URLSearchParams(search),[search]);
}

function Department() {
  const query=useQuery();
  const[departmentId,setDepartmentId]=useState(null);
  const[departments,setDepartments]=useState(null);
  const[form,setForm]=useState({name:"",image:null,universityId:query.get("id")  });
  const[formError,setFormError]=useState({
    name:"",
    image:"",
  });
  const navigate=useNavigate();
  const changeHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }
  function getDepartmentsByUniversity(){
    try {
      axios.get("http://localhost:8080/department?universityId=" + query.get("id")).then((d)=>{
        setDepartments(d.data.depData);
      });
    } catch (error) {
      alert("Unable to access API!");
    }
  }
  useEffect(()=>{
    getDepartmentsByUniversity();
  },[]);
  function CreateDepartment(){
    try {
      let formData=new FormData();
      formData.append("name",form.name);
      formData.append("image", form.image, form.image.name);
      formData.append("universityId",form.universityId);
      axios.post("http://localhost:8080/department",formData,{
        "content-type":"multipart/form-data",
      })
      .then((d)=>{
        alert(d.data.message);
        getDepartmentsByUniversity();
        resetForm();
      });
    } catch (error) {
      alert("unable to access API")
    }
  }
   function UpdateDepartment(){
    try {
      let formData=new FormData();
      formData.append("name",form.name);
      formData.append("image",form.image,form.image.name);
      formData.append("universityId",query.get("id"));
      formData.append("id",departmentId);
      axios.put("http://localhost:8080/department",formData,{
        "content-type":"multipart/form-data",
      })
      .then((d)=>{
        alert(d.data.message);
        getDepartmentsByUniversity();
        resetForm();
      });
    } catch (error) {
      alert("unable to access API")
    }
  }
  function DeleteDepartment(id){
    try {
      axios.delete("http://localhost:8080/department",{data:{id:id}})
      .then((d)=>{
        alert(d.data.message);
        getDepartmentsByUniversity();
        resetForm();
      });
    } catch (error) {
      alert("unable to access API")
    }
  }
  function onDepartmentSubmit()
  {
    let errors=false;
    let error={name:"",image:""};
    if(form.name.trim().length==0)
    {
      errors=true;
      error={...error,name:"Department Cannot be Empty"};
    }
    if(form.image==null){
      errors=true;
      error={...error,image:"Plz Select Image"};
    }
    if(errors)setFormError(error)
      else{
    setFormError(error);
    departmentId? UpdateDepartment(): CreateDepartment();
      }
  }
  function resetForm(){
    setForm({name:"",image:null,universityId:query.get("id")});
  }
  function renderDepartments(){
    return departments?.map((item)=>{
      return(
         <tr>
            <td>
              <img src ={"http://localhost:8080/" + item.image}height="100px" width="110px"/>
            </td>
            <td>{item.name}</td>
            <td>
              <button className='btn btn-success' onClick={()=>{
                navigate(ROUTES.productAdmin.name+"?id=" +item._id+ "&name="+item.name)
                }} >Add Product</button>
            </td>
            <td>
              <button className='btn btn-info'onClick={()=>{setDepartmentId(item._id);
                setForm({...form , name:item.name});
              }}  >Edit</button>
            </td>
            <td>
              <button className='btn btn-danger' onClick={()=>{DeleteDepartment(item._id);
              }} >Delete</button>
            </td>
          </tr>
        )
      })
    }
  return (
    <div>
 <div className="row p-2 m-2">
    <div className="card text-center text-center mx-auto">
  <div className="card-header text bg-dark text-white" > 
 {departmentId?"Edit Department":"New Department"}
  </div>
  <div className="card-body">
<div className='form-group row'>
  <label className="col-4">
    Department Name
  </label>
  <div className='col-8'>
    <input type='text' className='form-control' name='name' onChange={changeHandler} value={form.name} />
    <p className='text-danger'>{formError.name}</p>
  </div>
</div>
<div className='form-group row'>
<label className="col-4">
    Department Image
  </label>
  <div className="col-8">
    <input type='file' className='form-control' name='image' onChange={(e)=>{
      let file=e.target.files[0]; setForm({...form,image:file});
    }}/>
    <p className='text-danger'>{formError.image}</p>
  </div>
  </div>
  </div>


  <div className="card-footer text-muted">
    <button className='btn btn-dark' onClick={()=>{onDepartmentSubmit()}} >{departmentId?"Update":"Save"}</button>
  </div>
</div>
    </div>
    <div className='row border p-2 m-2'>
      <table className='table table-border table-stripped table-active'>
        <thead>
          <tr>
         <th> Department Image</th>
         <th>Department Name</th>
         <th>Add Product</th>
         <th>Edit</th>
         <th>Delete</th>
          </tr>
        </thead>
        <tbody>{renderDepartments()}</tbody>
      </table>
    </div>
      </div>
  );
}

export default Department;