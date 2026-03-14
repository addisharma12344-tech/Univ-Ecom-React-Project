import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {  useNavigate } from 'react-router-dom';
import ROUTES from '../../../navigations/Route';
import Header from '../../../components/Header';


function University() {
  const [universityId,setUniversityId]=useState(null);
  const[universities,setUniversities]=useState(null);
  const[form,setForm]=useState({name:"",image:null});
  const[formError,setFormError]=useState({name:"",image:""});
const navigate=useNavigate();
  const changeHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  function getAllUniversities()
  {
    axios.get("http://localhost:8080/university").then((d)=>{
      setUniversities(d.data.univData);
    }).catch((e)=>{
      alert("Unable To Access API");
    });
  }
  useEffect(()=>{
    getAllUniversities();
  },[]);
  function createUniversity()
  {
    try {
      let formData=new FormData();
      formData.append("name",form.name)
      formData.append("image",form.image,form.image.name)
      axios.post("http://localhost:8080/university",formData,{
        "content-type":"multipart/form-data",
      })
      .then((d)=>{
        alert(d.data.message);
        getAllUniversities();
        reserForm();
      });
    } catch (error) {
      alert("Unable to Access Api");
    }
    }
  function reserForm(){
    setForm({name:"",image:null});
  }
  function updateUniversity()
  {
    try {
      let formData=new FormData();
      formData.append("name",form.name)
      formData.append("image",form.image,form.image.name)
      formData.append("id",universityId);
      axios.put("http://localhost:8080/university",formData,{
        "content-type":"multipart/form-data",
      })
      .then((d)=>{
        alert(d.data.message);
        getAllUniversities();
        reserForm();
      });
    } catch (error) {
      alert("Unable to Access Api");
    }

    }
function deleteUniversity(id)
  {
    try {
      let ans=window.confirm("want to delete");
      if(!ans) return;
      axios.delete("http://localhost:8080/university",{data:{id:id}})
      .then((d)=>{
        alert(d.data.message);
        getAllUniversities();
        reserForm();
      });
    } catch (error) {
      alert("Unable to Access Api");
    }
    }
    function onUniversitySubmit()
    {
      let errors=false;
      let error={name:"",image:""};
      if(form.name.trim().length==0)
      {
        errors=true;
        error={...error,name:"Name Empty!!"}
      }
      if(form.image==null){
        error={...error,image:"Image Empty"};
      }
      if(errors)setFormError(error);
      else{
        setFormError(error);
        universityId? updateUniversity():createUniversity();
      }
    }
    function renderUniversities()
    {
      return universities?.map((item)=>{
        return(
          <tr>
            <td>
              <img src ={"http://localhost:8080/" + item.image}height="100px" width="110px"/>
            </td>
            <td>{item.name}</td>
            <td>
              <button className='btn btn-success' onClick={()=>{
                navigate(ROUTES.departmentAdmin.name+"?id=" +item._id+ "&name="+item.name)
                }} >Add Department</button>
            </td>
            <td>
              <button className='btn btn-info'onClick={()=>{setUniversityId(item._id);
                setForm({name:item.name});
              }}  >Edit</button>
            </td>
            <td>
              <button className='btn btn-danger' onClick={()=>{deleteUniversity(item._id);

              }} >Delete</button>
            </td>
          </tr>
        )
      })
    }
  return (
    <div>
      <Header />
    <div className="row p-2 m-2">
    <div className="card text-center text-center mx-auto">
  <div className="card-header text bg-dark text-white" > 
 {universityId?"Edit University":"New University"}
  </div>
  <div className="card-body">
<div className='form-group row'>
  <label className="col-4">
    University Name
  </label>
  <div className='col-8'>
    <input type='text' className='form-control' name='name' onChange={changeHandler} value={form.name} />
    <p className='text-danger'>{formError.name}</p>
  </div>
</div>
<div className='form-group row'>
<label className="col-4">
    University Image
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
    <button className='btn btn-dark' onClick={()=>{onUniversitySubmit()}} >{universityId?"Update":"Save"}</button>
  </div>
</div>
    </div>
    <div className='row border p-2 m-2'>
      <table className='table table-border table-stripped table-active'>
        <thead>
          <tr>
         <th>University Image</th>
         <th>Name</th>
         <th>Add Department</th>
         <th>Edit</th>
         <th>Delete</th>
          </tr>
        </thead>
        <tbody>{renderUniversities()}</tbody>
      </table>
    </div>
      </div>
  );
}

export default University;