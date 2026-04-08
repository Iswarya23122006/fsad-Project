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

  const handleSignup = async () => {

    if(!validateForm()) return;

    try {
      const response = await fetch("http://localhost:8081/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: "STUDENT"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Signup Successful");
        navigate("/student-login");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Network error. Please make sure the backend is running at http://localhost:8081");
    }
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