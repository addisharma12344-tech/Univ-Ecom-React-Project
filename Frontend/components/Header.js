import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Header() {

const navigate = useNavigate();

const [cartCount,setCartCount]=useState(0);
const [theme,setTheme]=useState("light");
const [isLoggedIn,setIsLoggedIn]=useState(false);


// CHECK LOGIN
useEffect(()=>{

const token = localStorage.getItem("token");

if(token){
setIsLoggedIn(true);
getCartCount();
}

const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

document.body.style.background =
savedTheme === "dark" ? "#121212" : "#ffffff";

document.body.style.color =
savedTheme === "dark" ? "#ffffff" : "#000000";

},[]);


// GET CART COUNT
const getCartCount = async () => {

const token = localStorage.getItem("token");

if(!token) return;

try{

const res = await axios.get(
"http://localhost:8080/api/cart/count",
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

setCartCount(res.data);

}catch(err){
console.log(err);
}

};


// THEME TOGGLE
const toggleTheme = () => {

const newTheme = theme === "light" ? "dark" : "light";

setTheme(newTheme);

localStorage.setItem("theme",newTheme);

document.body.style.background =
newTheme === "dark" ? "#121212" : "#ffffff";

document.body.style.color =
newTheme === "dark" ? "#ffffff" : "#000000";

};


// LOGOUT
const logout = () => {

localStorage.removeItem("token");

setIsLoggedIn(false);

navigate("/login");

};


return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

<Link className="navbar-brand text-warning" to="/home">

</Link>

<div className="ml-auto d-flex align-items-center">

<Link to="/home" className="btn btn-outline-light mx-1">
Home
</Link>


{/* IF USER LOGGED IN */}

{isLoggedIn ? (

<>

<Link to="/cart" className="btn btn-outline-warning mx-1">
🛒 Cart ({cartCount})
</Link>

<button
className="btn btn-outline-info mx-1"
onClick={()=>navigate("/editProfile")}
>
Edit Profile
</button>

<button
className="btn btn-outline-secondary mx-1"
onClick={()=>navigate("/changePassword")}
>
Change Password
</button>

<button
className="btn btn-danger mx-1"
onClick={logout}
>
Logout
</button>

</>

) : (

<>
<button
className="btn btn-outline-primary mx-1"
onClick={()=>navigate("/login")}
>
Login
</button>

<button
className="btn btn-outline-success mx-1"
onClick={()=>navigate("/register")}
>
Register
</button>
</>

)}


{/* THEME BUTTON */}

<button
className="btn btn-outline-light mx-1"
onClick={toggleTheme}
>
{theme === "light" ? "🌙 Dark" : "☀ Light"}
</button>


</div>

</nav>

);

}

export default Header;


// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import ROUTES from "../navigations/Route";
// import axios from "axios";

// function Header() {

// const navigate = useNavigate();
// const [cartCount,setCartCount]=useState(0);

// const token = localStorage.getItem("token");

// const getCartCount = async () => {

// if(!token) return;

// try{

// const res = await axios.get(
// "http://localhost:8080/api/cart/count",
// {
// headers:{
// Authorization:`Bearer ${token}`
// }
// }
// );

// setCartCount(res.data);

// }catch(err){
// console.log(err);
// }

// };

// useEffect(()=>{
// getCartCount();
// },[]);

// const logout = () => {

// localStorage.removeItem("token");
// navigate("/login");

// };

// return(

// <nav className="navbar navbar-light bg-light">

// <Link className="navbar-brand" to="/home">
// </Link>

// <div>

// <Link to="/home" className="btn btn-outline-primary mr-2">
// Home
// </Link>

// <Link to="/cart" className="btn btn-outline-dark mr-2">
// 🛒 Cart ({cartCount})
// </Link>

// <button
// className="btn btn-outline-warning mr-2"
// onClick={()=>navigate("/changePassword")}
// >
// Change Password
// </button>

// <button
// className="btn btn-outline-info mr-2"
// onClick={()=>navigate("/editProfile")}
// >
// Edit Profile
// </button>

// <button
// className="btn btn-outline-danger"
// onClick={logout}
// >
// Logout
// </button>

// </div>

// </nav>

// );

// }

// export default Header;


//   import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import ROUTES from "../navigations/Route";
// import axios from "axios";

// function Header() {

//   const navigate = useNavigate();

//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [cartCount, setCartCount] = useState(0);

//   // GET CART COUNT
//   const getCartCount = async () => {

//     const token = localStorage.getItem("token");

//     if (!token) return;

//     try {

//       const res = await axios.get(
//         "http://localhost:8080/api/cart/count",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       setCartCount(res.data);

//     } catch (error) {
//       console.log(error);
//     }

//   };

//   useEffect(() => {

//     const token = localStorage.getItem("token");

//     if (token) {
//       setIsLoggedIn(true);
//       getCartCount();
//     }

//     // listen cart update
//     window.addEventListener("cartUpdated", getCartCount);

//     return () => {
//       window.removeEventListener("cartUpdated", getCartCount);
//     };

//   }, []);

//   const handleLogout = () => {

//     localStorage.removeItem("token");
//     localStorage.removeItem("isLoggedIn");

//     setIsLoggedIn(false);

//     navigate(ROUTES.login.name);

//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light">

//       <Link className="navbar-brand" to={ROUTES.home.name}>
//       </Link>

//       <div className="ml-auto d-flex align-items-center">

//         {isLoggedIn ? (
//           <>

//             <button
//               className="btn btn-outline-warning mr-2"
//               onClick={() => navigate(ROUTES.changePassword.name)}
//             >
//               Change Password
//             </button>

//             <button
//               className="btn btn-outline-info mr-2"
//               onClick={() => navigate(ROUTES.editProfile.name)}
//             >
//               Edit Profile
//             </button>

//             <Link
//               to="/cart"
//               className="btn btn-outline-dark mr-2"
//             >
//               🛒 Cart ({cartCount})
//             </Link>

//             <button
//               className="btn btn-outline-danger"
//               onClick={handleLogout}
//             >
//               Logout
//             </button>

//           </>
//         ) : (
//           <>

//             <button
//               className="btn btn-outline-primary mr-2"
//               onClick={() => navigate(ROUTES.login.name)}
//             >
//               Login
//             </button>

//             <button
//               className="btn btn-outline-success"
//               onClick={() => navigate(ROUTES.register.name)}
//             >
//               Register
//             </button>

//           </>
//         )}

//       </div>

//     </nav>
//   );
// }

// export default Header;


//     import React, { useEffect, useState } from "react";
//     import { Link, useNavigate } from 'react-router-dom';
// import ROUTES from "../navigations/Route";
// import axios from "axios";


// function Header() {
//    const navigate = useNavigate();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [universities, setUniversities] = useState([
//     { id: 1, name: "Chandigarh University(CU)" },
//     { id: 2, name: "Chitkara University (PU)" }
//   ]);
// const [cartCount, setCartCount] = useState(0);
// useEffect(() => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     axios.get("https://localhost:8080/api/cart/count", {
//       headers: { Authorization: `Bearer ${token}` }
//     }).then(res => {
//       setCartCount(res.data);
//     });
//   }
// }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('userToken');
//     setIsLoggedIn(false);
//     navigate(ROUTES.login.name);
//   };
//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-light bg-light">
//         <a className="navbar-brand" href="#">
//           Navbar
//         </a>
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-toggle="collapse"
//           data-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav mr-auto">
//             {/* Navigation items removed */}
//           </ul>
//           <div className="form-inline my-2 my-lg-0">
//             {isLoggedIn ? (
//               <>
//                 <button 
//                   className="btn btn-outline-warning my-2 my-sm-0 mr-2" 
//                   type="button"
//                   onClick={() => navigate(ROUTES.changePassword.name)}
//                 >
//                   Change Password
//                 </button>
//                 <button 
//                   className="btn btn-outline-info my-2 my-sm-0 mr-2" 
//                   type="button"
//                   onClick={() => navigate(ROUTES.editProfile.name)}
//                 >
//                   Edit Profile
//                 </button>
//                 <button 
//                   className="btn btn-outline-danger my-2 my-sm-0" 
//                   type="button"
//                   onClick={handleLogout}
//                 >
//                   Logout
//                 </button>
//                 <li>
//   <Link to="/cart">
//     🛒 {cartCount}
//   </Link>
// </li>
//               </>
//             )                                                                                                                                                                           : (
//               <>
//                 <button 
//                   className="btn btn-outline-primary my-2 my-sm-0 mr-2" 
//                   type="button"
//                   onClick={() => navigate(ROUTES.login.name)}
//                 >
//                   Login
//                 </button>
//                 <button 
//                   className="btn btn-outline-success my-2 my-sm-0" 
//                   type="button"
//                   onClick={() => navigate(ROUTES.register.name)}
//                 >
//                   Register
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// }

// export default Header;