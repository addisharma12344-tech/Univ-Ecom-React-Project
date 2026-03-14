import React, { useEffect, useState } from 'react'
import Header from '../../../components/Header'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ROUTES from '../../../navigations/Route';

function useQuery(){
    const{search}=useLocation();
  return React.useMemo(()=> new URLSearchParams(search),[search]);
}
function ProductUser() {
  const query=useQuery();
  const navigate=useNavigate();
  const[products,setProducts]=useState(null);
  function getProductsByDepartment()
  {
    axios.get("http://localhost:8080/product?departmentId="+query.get("id")).then((d)=>{
      setProducts(d.data.prdData);
    })
     .catch((e)=>{
      alert(e?.message);
    });
  }
  useEffect(()=>{
    getProductsByDepartment();
  },[]);
  function renderProducts(){
    return products?.map((item)=>{
      return(
        <div className='col-3 home-bg'>
          <div class="card card university-card shadow"> 
            <img src ={"http://localhost:8080/" + item.images[0]}height="330px" width="338px"/>  
          <div class="card-body">
    <h5 class="card-title">Product Name:{item.name}</h5>
      <h5 class="card-title">Product Description:{item.description}</h5>
        <h5 class="card-title">Product Price:{item.price}</h5>
          <h5 class="card-title">Product Qty:{item.qty}</h5>
          <button 
                className="btn btn-primary"
                onClick={() => navigate(ROUTES.productDetail.name+ "?id=" +item._id)}
              
              >
                View Products Detail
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
       <div className='row border p-2 m-2'>{renderProducts()}</div>
    
    </div>
  )
}

export default ProductUser