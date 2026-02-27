import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const AdminSignup = () => {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    department:"",
    password:"",
    confirm:""
  });

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const validateForm = () => {

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/;

    if(!form.name){
      alert("Full Name required");
      return false;
    }

    if(!form.email.includes("@")){
      alert("Enter valid email");
      return false;
    }

    if(!form.department){
      alert("Department required");
      return false;
    }

    if(!passwordRegex.test(form.password)){
      alert(
        "Password must contain Capital letter, Number and Special character"
      );
      return false;
    }

    if(form.password !== form.confirm){
      alert("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleSignup = ()=>{

    if(!validateForm()) return;

    let admins = JSON.parse(localStorage.getItem("admins")) || [];

    const exists = admins.find(a => a.email === form.email);

    if(exists){
      alert("Admin already exists");
      return;
    }

    admins.push({
      name:form.name,
      email:form.email,
      department:form.department,
      password:form.password
    });

    localStorage.setItem("admins",JSON.stringify(admins));

    alert("Admin Signup Successful");

    navigate("/admin-login");
  };

  return (

    <div className="auth-container">

      <button className="back" onClick={()=>navigate("/")}>
        ← Back to Home
      </button>

      <div className="auth-card">

        <h2>Administrator Signup</h2>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="confirm"
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        <button onClick={handleSignup}>
          Sign Up
        </button>

      </div>

    </div>
  );
};

export default AdminSignup;