import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState([]);
  const [responseCount, setResponseCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const admin = JSON.parse(localStorage.getItem("currentAdmin"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!token) {
          navigate("/admin-login");
          return;
        }

        // Fetch all forms
        const formsResp = await fetch("http://localhost:8081/form/all", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const formsData = await formsResp.json();
        if (formsResp.ok) setForms(formsData);

        // Fetch total response count for this admin
        const countResp = await fetch("http://localhost:8081/response/count", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const countData = await countResp.json();
        if (countResp.ok) setResponseCount(Number(countData));

      } catch (error) {
        console.error("Error fetching admin data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token, navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("currentAdmin");
    navigate("/");
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) return (
    <div className="dashboard">
      <h1 style={{ color: "white", textAlign: "center", padding: "40px" }}>Loading Dashboard...</h1>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p style={{ color: "rgba(255,255,255,0.6)" }}>Welcome back, {admin?.name || "Admin"}</p>
        </div>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>

      <div className="stats">
        <div className="box">
          <h2>{forms.length}</h2>
          <p>Feedback Forms Created</p>
        </div>
        <div className="box">
          <h2>{responseCount}</h2>
          <p>Total Responses Received</p>
        </div>
      </div>

      <div style={{ marginBottom: "30px", display: "flex", gap: "15px" }}>
        <button
          onClick={() => navigate("/create-form")}
          style={{
            background: "#3b82f6", color: "white", padding: "12px 24px",
            borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600"
          }}
        >
          + Create New Form
        </button>
        <button
          onClick={async () => {
            if (window.confirm("Are you sure you want to clear ALL your forms and response data?")) {
              try {
                const res = await fetch("http://localhost:8081/form/cleanup", {
                  method: "POST",
                  headers: { "Authorization": `Bearer ${token}` }
                });
                if (res.ok) {
                  alert("Successfully cleared all your data!");
                  window.location.reload();
                } else {
                  alert("Failed to clear data.");
                }
              } catch (e) { console.error(e); }
            }
          }}
          style={{
            background: "#ef4444", color: "white", padding: "12px 24px",
            borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600"
          }}
        >
          🗑️ Clear All My Forms
        </button>
      </div>

      <h2 style={{ marginBottom: "20px", fontSize: "1.8rem" }}>Recent Feedback Forms</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {forms.length === 0 ? (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "40px", background: "rgba(255,255,255,0.05)", borderRadius: "12px" }}>
            <p style={{ fontSize: "1.2rem", opacity: 0.6 }}>No forms created yet.</p>
          </div>
        ) : (
          forms.map((form) => (
            <div
              key={form.id}
              className="feedback-card"
              style={{ cursor: "pointer", padding: "25px", background: "rgba(255,255,255,0.05)", borderRadius: "15px", border: "1px solid rgba(255,255,255,0.1)" }}
              onClick={() => navigate(`/analytics/${form.id}`)}
            >
              <h3 style={{ fontSize: "1.3rem", marginBottom: "12px", color: "#60a5fa" }}>{form.title}</h3>
              <p><strong>Subject:</strong> {form.subject || "—"}</p>
              <p><strong>Teacher:</strong> {form.teacher || "—"}</p>
              <p style={{ fontSize: "0.85rem", opacity: 0.6, marginTop: "8px" }}>
                <strong>Created on:</strong> {formatDateTime(form.createdAt)}
              </p>
              <div style={{ marginTop: "16px", display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                <span style={{ color: "#3b82f6", fontWeight: "600" }}>View Analytics →</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;