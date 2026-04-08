import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Captcha from "../components/Captcha";
import "../styles/auth.css";

const AdminLogin = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!isCaptchaValid) {
      alert("Invalid CAPTCHA code! Please try again.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("currentAdmin", JSON.stringify(data));
        navigate("/admin-dashboard");
      } else {
        alert(data.message || "Invalid Admin Email or Password");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Network error. Please make sure the backend is running at http://localhost:8081");
    }
  };

  return (

    <div className="auth-container">

      <button className="back" onClick={()=>navigate("/")}>
        ← Back to Home
      </button>

      <div className="auth-card">

        <h2>Administrator Login</h2>

        <div className="input-group" style={{ marginBottom: "15px" }}>
          <input
            type="email"
            placeholder="Email Address"
            onChange={(e)=>setEmail(e.target.value)}
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc", boxSizing: "border-box" }}
          />
        </div>

        <div className="input-group" style={{ position: "relative", marginBottom: "15px" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}
            style={{ width: "100%", padding: "12px", paddingRight: "45px", borderRadius: "8px", border: "1px solid #ccc", boxSizing: "border-box" }}
          />
          <span 
            onClick={() => setShowPassword(!showPassword)}
            style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#666", fontSize: "1.2rem", height: "24px", display: "flex", alignItems: "center" }}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            )}
          </span>
        </div>

        <Captcha onValidate={setIsCaptchaValid} />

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