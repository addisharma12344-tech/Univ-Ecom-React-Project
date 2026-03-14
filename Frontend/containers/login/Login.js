import React, { useState } from "react";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";
import ROUTES from "../../navigations/Route";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [formError, setFormError] = useState({});

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let errors = {};
    let isValid = true;

    if (!form.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    }

    if (!form.password.trim()) {
      errors.password = "Password is required";
      isValid = false;
    }

    setFormError(errors);
    return isValid;
  };

  const onLoginSubmit = async () => {

    if (!validate()) return;

    try {

      const response = await axios.post(
        "http://localhost:8080/login",
        form
      );

      // Backend se data
      const { token, id, role } = response.data;

      // Save in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", id);
      localStorage.setItem("userRole", role);
      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful");

      navigate(ROUTES.home.name);

    } catch (error) {

      alert(error.response?.data?.message || "Login Failed");

    }

  };

  return (
    <>
      <Header />

      <div className="row border p-2 m-2">

        <div className="card text-center mx-auto" style={{ width: "400px" }}>

          <div className="card-header bg-info text-white">
            Login
          </div>

          <div className="card-body">

            <div className="form-group row p-2">

              <label className="col-4">Email</label>

              <div className="col-8">

                <input
                  type="text"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={changeHandler}
                />

                <small className="text-danger">
                  {formError.email}
                </small>

              </div>

            </div>

            <div className="form-group row p-2">

              <label className="col-4">Password</label>

              <div className="col-8">

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={form.password}
                  onChange={changeHandler}
                />

                <small className="text-danger">
                  {formError.password}
                </small>

              </div>

            </div>

          </div>

          <div className="card-footer">

            <button
              className="btn btn-info"
              onClick={onLoginSubmit}
            >
              Login
            </button>

          </div>

        </div>

      </div>

    </>
  );
}

export default Login;




// import React, { useState } from "react";
// import Header from "../../components/Header";
// import { useNavigate } from "react-router-dom";
// import ROUTES from "../../navigations/Route";
// import axios from "axios";

// function Login() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const [formError, setFormError] = useState({});

//   const changeHandler = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const validate = () => {
//     let errors = {};
//     let isValid = true;

//     if (!form.email.trim()) {
//       errors.email = "Email is required";
//       isValid = false;
//     }

//     if (!form.password.trim()) {
//       errors.password = "Password is required";
//       isValid = false;
//     }

//     setFormError(errors);
//     return isValid;
//   };

//   const onLoginSubmit = async () => {
//     if (!validate()) return;

//     try {
//       const response = await axios.post(
//         "http://localhost:8080/login",
//         form
//       );

//       // Backend returning id & role
//       const { id, role } = response.data;

//       // Save in localStorage
//       localStorage.setItem("userId", id);
//       localStorage.setItem("userRole", role);
//       localStorage.setItem("isLoggedIn", "true");

//       alert("Login Successful");

//       navigate(ROUTES.home.name);

//     } catch (error) {
//       alert(error.response?.data?.message || "Login Failed");
//     }
//   };

//   return (
//     <>
//       <Header />
//       <div className="row border p-2 m-2">
//         <div className="card text-center mx-auto" style={{ width: "400px" }}>
//           <div className="card-header bg-info text-white">Login</div>

//           <div className="card-body">
//             <div className="form-group row p-2">
//               <label className="col-4">Email</label>
//               <div className="col-8">
//                 <input
//                   type="text"
//                   name="email"
//                   className="form-control"
//                   value={form.email}
//                   onChange={changeHandler}
//                 />
//                 <small className="text-danger">
//                   {formError.email}
//                 </small>
//               </div>
//             </div>

//             <div className="form-group row p-2">
//               <label className="col-4">Password</label>
//               <div className="col-8">
//                 <input
//                   type="password"
//                   name="password"
//                   className="form-control"
//                   value={form.password}
//                   onChange={changeHandler}
//                 />
//                 <small className="text-danger">
//                   {formError.password}
//                 </small>
//               </div>
//             </div>
//           </div>

//           <div className="card-footer">
//             <button className="btn btn-info" onClick={onLoginSubmit}>
//               Login
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Login;