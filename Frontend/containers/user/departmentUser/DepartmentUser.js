import React, { useEffect, useState } from 'react'
import Header from '../../../components/Header'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ROUTES from '../../../navigations/Route';
function useQuery(){
    const{search}=useLocation();
  return React.useMemo(()=> new URLSearchParams(search),[search]);
}

function DepartmentUser() {
  const query=useQuery();
  const navigate=useNavigate();
  const [departmets,setDepartments]=useState(null);
  function getDepartments(){
    axios.get("http://localhost:8080/department?universityId="+query.get("id")).then((d)=>{
      setDepartments(d.data.depData);
    })
    .catch((e)=>{
      alert(e?.message);
    });
  }
  useEffect(()=>{
    getDepartments();
  },[]);
  function renderDepartments(){
    return departmets?.map((item)=>{
      return(
        <div className='col-3 home-bg' p-2 m-2>
          <div class=" card university-card shadow">
 <img src ={"http://localhost:8080/" + item.image}height="330px" width="338px"/>
  <div class="card-body">
    <h5 class="card-title">{item.name}</h5>
       <button 
                className="btn btn-primary"
                onClick={() => navigate(ROUTES.productUser.name+ "?id=" +item._id)}
              
              >
                View Products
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
        <div className='row border p-2 m-2'>{renderDepartments()}</div>
    </div>
  )
}

export default DepartmentUser