import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState([]);
  const [submittedCount, setSubmittedCount] = useState(0);
  const [submittedFormIds, setSubmittedFormIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  const student = JSON.parse(localStorage.getItem("currentStudent"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all available forms
        const formsResp = await fetch("http://localhost:8081/form/all", {
          headers: token ? { "Authorization": `Bearer ${token}` } : {}
        });
        const formsData = await formsResp.json();
        if (formsResp.ok) setForms(formsData);

        // Fetch count of forms this student has submitted
        if (token) {
          const countResp = await fetch("http://localhost:8081/response/student/count", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          const countData = await countResp.json();
          if (countResp.ok) setSubmittedCount(Number(countData));

          // Fetch list of submitted form IDs
          const idsResp = await fetch("http://localhost:8081/response/student/submitted-form-ids", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          const idsData = await idsResp.json();
          if (idsResp.ok) setSubmittedFormIds(new Set(idsData));
        }
      } catch (error) {
        console.error("Error fetching student data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("currentStudent");
    navigate("/");
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) return (
    <div className="dashboard">
      <h1 style={{ color: "white", padding: "40px" }}>Loading...</h1>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>

      <div className="stats">
        <div className="box">
          <h2>{forms.length}</h2>
          <p>Available Forms</p>
        </div>
        <div className="box">
          <h2>{submittedCount}</h2>
          <p>Submitted Solutions</p>
        </div>
      </div>

      <h2 style={{ marginBottom: "20px" }}>Available Feedback Forms</h2>

      {forms.length === 0 ? (
        <p style={{ marginTop: "20px", opacity: 0.7 }}>
          No feedback forms available yet. Admin needs to create a form first.
        </p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {forms.map((form) => (
            <div className="feedback-card" key={form.id} style={{ padding: "20px" }}>
              <h3 style={{ marginBottom: "10px", color: "#60a5fa" }}>{form.title}</h3>
              <p><strong>Subject:</strong> {form.subject || "—"}</p>
              <p><strong>Teacher:</strong> {form.teacher || "—"}</p>
              <p style={{ fontSize: "0.85rem", opacity: 0.6, marginTop: "8px" }}>
                <strong>Posted on:</strong> {formatDateTime(form.createdAt)}
              </p>
              <button
                style={{ 
                  marginTop: "14px", 
                  background: submittedFormIds.has(form.id) ? "#10b981" : "#3b82f6",
                  cursor: submittedFormIds.has(form.id) ? "default" : "pointer"
                }}
                onClick={() => !submittedFormIds.has(form.id) && navigate(`/fill-form/${form.id}`)}
                disabled={submittedFormIds.has(form.id)}
              >
                {submittedFormIds.has(form.id) ? "✓ Submitted" : "Fill Form"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;