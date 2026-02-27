import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const StudentSignup = () => {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    enrollment:"",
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
      alert("Full Name is required");
      return false;
    }

    if(!form.email.includes("@")){
      alert("Enter valid email");
      return false;
    }

    if(!form.enrollment){
      alert("Enrollment number required");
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

    let users = JSON.parse(localStorage.getItem("students")) || [];

    const exists = users.find(u => u.email === form.email);

    if(exists){
      alert("User already exists");
      return;
    }

    users.push(form);

    localStorage.setItem("students",JSON.stringify(users));

    alert("Signup Successful");

    navigate("/student-login");
  };

  return (

    <div className="auth-container">

      <button className="back" onClick={()=>navigate("/")}>
        ← Back to Home
      </button>

      <div className="auth-card">

        <h2>Student Signup</h2>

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
          name="enrollment"
          placeholder="Enrollment Number"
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

export default StudentSignup;