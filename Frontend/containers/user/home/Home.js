import React, { useEffect, useState } from 'react'
import Header from '../../../components/Header'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import ROUTES from '../../../navigations/Route';


function Home() {
const navigate =useNavigate();
const [universities,setUniversities]=useState(null);
function getUniversities(){
  axios.get("http://localhost:8080/university")
  .then((d)=>{
    setUniversities(d.data.univData);
  })
  .catch((error )=>{
    alert(error?.message);
  });
}
useEffect(()=>{
  getUniversities();
},[]);
function renderUniversities(){
  return universities?.map((item)=>{
    return(
 <div className='col-md-3 mb-4' key={item._id}>

  <div className="card university-card shadow">

    <img
      src={"http://localhost:8080/" + item.image}
      className="card-img-top"
      style={{height:"220px" ,objectFit:"cover"}}
    />

    <div className="card-body text-center">

      <h5 className="card-title">{item.name}</h5>

      <button
        className="btn btn-primary"
        onClick={() =>
          navigate(ROUTES.departmentUser.name + "?id=" + item._id)
        }
      >
        View Departments
      </button>

    </div>

  </div>

</div>
      )
    })
  }
  return (
    <div>
      <Header/>
      <div className='row border p-2 m-2'>{renderUniversities()}</div>
    </div>
  )
}

export default Home;