import React from "react";
import "../styles/auth.css";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Portal = () => {
  const navigate = useNavigate();

  return (
    <div className="portal-container">

      <h1>Student Feedback System</h1>
      <p>Educational Institution Management Portal</p>

      <h2>Select Your Portal</h2>

      <div className="portal-cards">

        <div className="card">
          <h3>Student Portal</h3>
          <p>Submit course feedback and track submissions</p>

          <button onClick={() => navigate("/student-login")}>
            Student Login
          </button>

          <button
            className="outline"
            onClick={() => navigate("/student-signup")}
          >
            Student Signup
          </button>
        </div>

        <div className="card">
          <h3>Administrator Portal</h3>
          <p>View feedback analytics and manage courses</p>

          <button onClick={() => navigate("/admin-login")}>
            Admin Login
          </button>

          <button
            className="outline"
            onClick={() => navigate("/admin-signup")}
          >
            Admin Signup
          </button>
        </div>

      </div>
    </div>
  );
};

export default Portal;