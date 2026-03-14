import React from 'react';
 // Ye import zaroori hai

// Aapke saare imports (same as before)
import About from "../containers/about/About";
import Contact from "../containers/contact/Contact";
import Support from "../containers/support/Support";
import Register from "../containers/register/Register";
import Login from "../containers/login/Login";
import University from "../containers/admin/university/University";
import Department from "../containers/admin/department/Department";
import Product from "../containers/admin/product/Product";
import Home from "../containers/user/home/Home";
import DepartmentUser from "../containers/user/departmentUser/DepartmentUser";
import ProductUser from "../containers/user/productUser/ProductUser";
import ProductDetail from "../containers/user/productDetail/ProductDetail";
import Checkout from '../containers/checkout/Checkout';
import Cart from '../containers/user/cartUser/cart';
import EditProfile from '../containers/user/editProfile/EditProfile';
import ChangePassword from '../containers/user/changePassword/ChangePassword';



const ROUTES = {
    about: {
        name: "/about",
        component: <About />,
    },
    contact: {
        name: "/contact",
        component: <Contact />,
    },
    support: {
        name: "/support",
        component: <Support />,
    },
    register: {
        name: "/register",
        component: <Register />,
    },
    login: {
        name: "/login",
        component: <Login />,
    },
    universityAdmin: {
        name: "/universityAdmin",
        component: <University />,
    },
    departmentAdmin: {
        name: "/departmentAdmin",
        component: <Department />,
    },
    productAdmin: {
        name: "/productAdmin",
        component: <Product />,
    },
    home: {
        name: "/home",
        component: <Home />,
    },
    departmentUser: {
        name: "/departmentUser",
        component: <DepartmentUser />,
    },
    productUser: {
        name: "/productUser",
        component: <ProductUser />,
    },
    productDetail: {
        name: "/productDetail",
        component: <ProductDetail />,
    },
    checkout:{
name:"/checkout",
component:<Checkout/>,
},
cartUser:{
 name:"/cart",
 component:<Cart/>
},
editProfile:{
    name:"/editProfile",
    component:<EditProfile/>
},
changePassword:{
    name:"/changePassword",
    component:<ChangePassword/>
},
};

// Yahan hum Object ko Component mein badal rahe hain
// const AppRoutes = () => {
//     return (
//         <Routes>
//             {/* Object.values se hum ROUTES ke andar ki items nikal kar loop chala rahe hain */}
//             {Object.values(ROUTES).map((route, index) => (
//                 <Route 
//                     key={index} 
//                     path={route.name} 
//                     element={route.component} 
//                 />
//             ))}
            
//             {/* Optional: Default Route (Agar koi "/" pe aaye to Home dikhaye) */}
//             <Route path="/" element={<Home />} />
//         </Routes>
//     );
// };

// export default AppRoutes;



// import About from "../containers/about/About";
// import Contact from "../containers/contact/Contact";
// import Support from "../containers/support/Support";
// import Register from "../containers/register/Register";
// import Login from "../containers/login/Login";
// import University from "../containers/admin/university/University";
// import Department from "../containers/admin/department/Department";
// import Product from "../containers/admin/product/Product";
// import Home from "../containers/user/home/Home";
// import DepartmentUser from "../containers/user/departmentUser/DepartmentUser";
// import ProductUser from "../containers/user/productUser/ProductUser";
// import ProductDetail from "../containers/user/productDetail/ProductDetail";

// const ROUTES={
//     about:{
//         name:"/about",
//         component:<About/>,
//     },
//     contact:{
//         name:"/contact",
//         component:<Contact/>,
//     },
//     support:{
//         name:"/support",
//         component:<Support/>,
//     },
//     register:{
//         name:"/register",
//         component:<Register/>,
//     },
//     login:{
//         name:"/login",
//         component:<Login/>,
//     },
//     universityAdmin:{
//         name:"/universityAdmin",
//         component:<University/>,
//     },
//     departmentAdmin:{
//         name:"/departmentAdmin",
//         component:<Department/>,
//     },
//     productAdmin:{
//         name:"/productAdmin",
//         component:<Product/>,
//     },
//     home:{
//         name:"/home",
//         component:<Home/>,
//     },
//     departmentUser:{
//         name:"/departmentUser",
//         component:<DepartmentUser/>,
//     },
//     productUser:{
//         name:"/productUser",
//         component:<ProductUser/>,
//     },
//     productDetail:{
//         name:"/productDetail",
//         component:<ProductDetail/>,
//     },
// };
export default ROUTES;