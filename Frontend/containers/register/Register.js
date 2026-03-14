import React, { useState } from 'react'
import Header from '../../components/Header'
import { useNavigate } from 'react-router-dom';
import ROUTES from '../../navigations/Route';
import axios from "axios";

function Register() {
 const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [formError, setFormError] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  function registerUser() {
    axios.post("http://localhost:8080/register", form).then((d) => {
      alert(d.data.message);
      navigate(ROUTES.login.name);
    });
  }
  function onRegisterSubmit() {
    let errors = false;
    let error = {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    if (form.firstName.trim().length == 0) {
      errors = true;
      error = { ...error, firstName: "firstName Empty" };
    }
    if (form.lastName.trim().length == 0) {
      errors = true;
      error = { ...error, lastName: "lastName Empty" };
    }
    if (form.email.trim().length == 0) {
      errors = true;
      error = { ...error, email: "Email Empty" };
    }
    if (form.password.trim().length == 0) {
      errors = true;
      error = { ...error, password: "Password Empty" };
    }
    if (form.confirmPassword.trim().length == 0) {
      errors = true;
      error = { ...error, confirmPassword: "ConfirmPassword Empty" };
    }
    if (form.password !== form.confirmPassword) {
      errors = true;
      error = { ...error, confirmPassword: "Passwords do not match" };
    }
    if (!(form.password.length >= 6 && form.password.length <= 12)) {
      errors = true;
      error = {
        ...error,
        password: "Password must be 6 to 12 characters long",
      };
    }
    if (errors) setFormError(error);
    else {
      setFormError(error);
      registerUser();
    }
  }

  return (
    <>
      <Header />
      <div className="row border p-2 m-2">
        <div class="card text-center mx-auto">
          <div class="card-header bg-info text-white">Register</div>
          <div class="card-body">
            <div className="form-group row p-2 m-2">
              <label className="col-4">FirstName</label>
              <div className="col-8">
                <input
                  type="text"
                  name="firstName"
                  className="form-control"
                  onChange={changeHandler}
                />
              </div>
              <p className="text-danger">{formError.firstName}</p>
            </div>
            <div className="form-group row p-2 m-2">
              <label className="col-4">LastName</label>
              <div className="col-8">
                <input
                  type="text"
                  name="lastName"
                  className="form-control"
                  onChange={changeHandler}
                />
              </div>
              <p className="text-danger">{formError.lastName}</p>
            </div>
            <div className="form-group row p-2 m-2">
              <label className="col-4">Email</label>
              <div className="col-8">
                <input
                  type="text"
                  name="email"
                  className="form-control"
                  onChange={changeHandler}
                />
              </div>
              <p className="text-danger">{formError.email}</p>
            </div>
            <div className="form-group row p-2 m-2">
              <label className="col-4">Password</label>
              <div className="col-8">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  onChange={changeHandler}
                />
              </div>
              <p className="text-danger">{formError.password}</p>
            </div>
            <div className="form-group row p-2 m-2">
              <label className="col-4">ConfirmPassword</label>
              <div className="col-8">
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  onChange={changeHandler}
                />
              </div>
              <p className="text-danger">{formError.confirmPassword}</p>
            </div>
          </div>
          <div class="card-footer text-muted">
            <button
              className="btn btn-info "
              onClick={() => {
                onRegisterSubmit();
              }}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Register;