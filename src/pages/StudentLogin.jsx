import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const StudentLogin = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = ()=>{

    const users = JSON.parse(localStorage.getItem("students")) || [];

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if(!user){
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("currentStudent", JSON.stringify(user));

    navigate("/student-dashboard");
  };

  return (
    <div className="auth-container">

      <button className="back" onClick={()=>navigate("/")}>
        ← Back to Home
      </button>

      <div className="auth-card">

        <h2>Student Login</h2>

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don't have an account?{" "}
          <span onClick={()=>navigate("/student-signup")}>
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
};

export default StudentLogin;