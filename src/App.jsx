import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FeedbackProvider } from "./context/FeedbackContext";

import Portal from "./pages/Portal";
import StudentLogin from "./pages/StudentLogin";
import StudentSignup from "./pages/StudentSignup";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";

import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import CreateForm from "./pages/CreateForm";
import FillForm from "./pages/FillForm";
import FormAnalytics from "./pages/FormAnalytics";

function App() {
  return (
    <FeedbackProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portal />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/student-signup" element={<StudentSignup />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-signup" element={<AdminSignup />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/create-form" element={<CreateForm />} />
          <Route path="/fill-form/:id" element={<FillForm />} />
          <Route path="/analytics/:id" element={<FormAnalytics />} />
        </Routes>
      </BrowserRouter>
    </FeedbackProvider>
  );
}

export default App;