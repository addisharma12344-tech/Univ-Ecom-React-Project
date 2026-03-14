import React, { useEffect, useState } from "react";
import Header from "../../../components/Header";
import { useLocation } from "react-router-dom";
import axios from "axios";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

function ProductDetail() {

  const query = useQuery();
  const [prdDet, setPrdDet] = useState(null);

  // ADD TO CART
  const addToCart = async (productId) => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      await axios.post(
        "http://localhost:8080/api/cart/add",
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added to cart successfully");

    } catch (error) {
      console.log(error);
      alert("Cart error");
    }

  };

  function getProductDetail() {

    axios
      .get("http://localhost:8080/productDetails?id=" + query.get("id"))
      .then((d) => {
        setPrdDet(d.data.prdData);
      })
      .catch((e) => {
        alert(e?.message);
      });

  }

  useEffect(() => {
    getProductDetail();
  }, []);

  function renderImages() {
    return prdDet?.images?.map((item, index) => {
      return (
        <img
          key={index}
          src={"http://localhost:8080/" + item}
          alt=""
          style={{ width: "200px", margin: "10px" }}
        />
      );
    });
  }

  return (
    <div>

      <Header />

      <div className="row border p-2 m-2 home-bg">

        <div className="card mx-auto  university-card shadow">

          <div style={{ display: "flex", flexDirection: "row" }}>
            {renderImages()}
          </div>

          <div className="card-body">

            <h5 className="card-title">
              Product Name: {prdDet?.name}
            </h5>

            <h5 className="card-title">
              Product Description: {prdDet?.description}
            </h5>

            <h5 className="card-title">
              Product Price: ₹{prdDet?.price}
            </h5>

            <h5 className="card-title">
              Product Qty: {prdDet?.qty}
            </h5>

            <button
              className="btn btn-primary"
              onClick={() => addToCart(prdDet?._id)}
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetail;



// import React, { useEffect, useState } from 'react'
// import Header from '../../../components/Header'
// import { useLocation, useNavigate } from 'react-router-dom';
// import axios  from 'axios';
// function useQuery(){
//     const{search}=useLocation();
//   return React.useMemo(()=> new URLSearchParams(search),[search]);
// }
// function ProductDetail() {
//   const navigate=useNavigate();
//   const query=useQuery();
//   const [prdDet,setPrdDet]=useState(null);
//   const addToCart = (productId) => {
//   const token = localStorage.getItem("token");

//   axios.post(`https://localhost:8080/api/cart/count"?productId=${productId}`, {}, {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//   .then(() => {
//     alert("Added to cart");
//   });
// };
//   function getProductDetail(){
//      axios.get("http://localhost:8080/productDetails?id="+query.get("id"))
//      .then((d)=>{
//       setPrdDet(d.data.prdData);
//     })
//      .catch((e)=>{
//       alert(e?.message);
//     });
//   }
//   useEffect(()=>{
//     getProductDetail();
//   },[]);
//   function renderImages()
//   {
//     return prdDet?.images.map((item)=>{
//       return(
//         <img src={'http://localhost:8080/'+item}></img>
//       );
//     });
//   }
//   return (
//     <div>ProductDetail
//       <Header/>
//       <button onClick={() => addToCart(product.id)}>
//   Add To Cart
// </button>
//       <div className='row border p-2 m-2'>
// <div class="card mx-auto">
// <div style={{display:"flex", flexDirection:"row"}}>
//   {renderImages()}
// </div>
//   <div class="card-body">
//     <h5 class="card-title">Product Name:{prdDet?.name}</h5>
//     <h5 class="card-title">Product Description:{prdDet?.description}{""}</h5>
//       <h5 class="card-title">Product Price:{prdDet?.price}</h5>
//         <h5 class="card-title">Product Qty:{prdDet?.qty}</h5>
//                <a href="#" class="btn btn-primary text-white">
//               Add To Cart
//             </a>
//           </div>
//         </div>
//       </div>
//       </div>
//   );

// }

// export default ProductDetail;