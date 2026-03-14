import React, { useState } from "react";
import axios from "axios";
import Header from "../../../components/Header";

function ChangePassword() {

  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: ""
  });

  const token = localStorage.getItem("token");

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const changePassword = async () => {

    try {

      const res = await axios.put(
        "http://localhost:8080/api/changePassword",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data.message);

      setForm({
        oldPassword: "",
        newPassword: ""
      });

    } catch (err) {

      console.log(err);

      alert(
        err?.response?.data?.message ||
        "Password change failed"
      );

    }

  };

  return (

    <div>

      <Header />

      <div className="container mt-4">

        <h2>Change Password</h2>

        <input
          type="password"
          name="oldPassword"
          placeholder="Old Password"
          className="form-control mb-3"
          value={form.oldPassword}
          onChange={changeHandler}
        />

        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          className="form-control mb-3"
          value={form.newPassword}
          onChange={changeHandler}
        />

        <button
          className="btn btn-primary"
          onClick={changePassword}
        >
          Update Password
        </button>

      </div>

    </div>

  );
}

export default ChangePassword;