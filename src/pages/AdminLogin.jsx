import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const AdminLogin = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = ()=>{

    const admins = JSON.parse(localStorage.getItem("admins")) || [];

    const admin = admins.find(
      a => a.email === email && a.password === password
    );

    if(!admin){
      alert("Invalid Admin Email or Password");
      return;
    }

    localStorage.setItem("currentAdmin",JSON.stringify(admin));

    navigate("/admin-dashboard");
  };

  return (

    <div className="auth-container">

      <button className="back" onClick={()=>navigate("/")}>
        ← Back to Home
      </button>

      <div className="auth-card">

        <h2>Administrator Login</h2>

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
          <span onClick={()=>navigate("/admin-signup")}>
            Sign up
          </span>
        </p>

      </div>

    </div>
  );
};

export default AdminLogin;