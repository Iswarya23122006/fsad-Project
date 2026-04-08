import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

const FormAnalytics = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);   // detailed student responses
  const [analytics, setAnalytics] = useState(null); // question-level analytics
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch form details
        const formResp = await fetch(`http://localhost:8081/form/${id}`);
        const formData = await formResp.json();
        if (formResp.ok) setForm(formData);

        // 2. Fetch detailed student responses (name + answers)
        const responsesResp = await fetch(`http://localhost:8081/response/form/${id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const responsesData = await responsesResp.json();
        if (responsesResp.ok) setResponses(responsesData);

        // 3. Fetch analytics (charts data)
        const analyticsResp = await fetch(`http://localhost:8081/analytics/${id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const analyticsData = await analyticsResp.json();
        if (analyticsResp.ok) setAnalytics(analyticsData);

      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, token]);

  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) return (
    <div style={{ padding: "40px", color: "white", textAlign: "center", background: "#0f172a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <h2>Loading Analytics...</h2>
    </div>
  );

  if (!form) return (
    <div style={{ padding: "40px", color: "white", textAlign: "center", background: "#0f172a", minHeight: "100vh" }}>
      <h2>Form not found</h2>
      <button onClick={() => navigate("/admin-dashboard")}>Back to Dashboard</button>
    </div>
  );

  return (
    <div style={{ padding: "40px 20px", color: "white", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "8px", background: "linear-gradient(to right, #60a5fa, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Feedback Analytics</h1>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "600", opacity: 0.9, marginBottom: "16px" }}>{form.title}</h2>
          
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "30px", marginBottom: "20px", fontSize: "1.05rem", opacity: 0.8 }}>
            <span><strong>Subject:</strong> {form.subject || "—"}</span>
            <span><strong>Teacher:</strong> {form.teacher || "—"}</span>
            <span><strong>Created on:</strong> {formatDateTime(form.createdAt)}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
            <div style={{ background: "rgba(59, 130, 246, 0.2)", padding: "10px 24px", borderRadius: "30px", border: "1px solid rgba(59, 130, 246, 0.3)", fontSize: "1rem" }}>
              📊 Total Responses: <strong>{responses.length}</strong>
            </div>
            <button
              onClick={() => navigate("/admin-dashboard")}
              style={{ padding: "10px 24px", background: "rgba(255,255,255,0.05)", color: "white", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "30px", cursor: "pointer", transition: "all 0.2s" }}
              onMouseOver={(e) => { e.target.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseOut={(e) => { e.target.style.background = "rgba(255,255,255,0.05)"; }}
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>

        {/* Question Analytics - Dynamic Charts */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "30px", marginBottom: "50px" }}>
          {analytics?.questionAnalytics?.map((q, idx) => {
            if (q.type === "TEXT") return null;

            // Prepare Chart Data
            let chartData = [];
            if (q.type === "STAR") {
              // Extract star counts if we have them, otherwise just show Average
              // Since the backend might not return distribution for STAR, let's derive it from responses or just show average bar
              // For consistent look with user request "display responses using a bar graph", let's try to derive distribution
              const counts = { "1⭐": 0, "2⭐": 0, "3⭐": 0, "4⭐": 0, "5⭐": 0 };
              responses.forEach(res => {
                const ans = res.answers?.find(a => a.question === q.questionText);
                if (ans && !isNaN(ans.answer)) {
                  const val = Math.round(Number(ans.answer));
                  if (val >= 1 && val <= 5) counts[`${val}⭐`]++;
                }
              });
              chartData = Object.keys(counts).map(label => ({ name: label, count: counts[label] }));
            } else {
              // RADIO or CHECKBOX
              chartData = Object.entries(q.optionCounts || {}).map(([key, val]) => ({
                name: key,
                count: val
              }));
            }

            return (
              <div key={idx} style={{ background: "rgba(255,255,255,0.03)", padding: "30px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "25px" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: "600", maxWidth: "70%" }}>
                    <span style={{ color: "#60a5fa", marginRight: "10px" }}>{idx + 1}.</span>
                    {q.questionText}
                  </h3>
                  {q.type === "STAR" && (
                     <div style={{ background: "#3b82f6", padding: "6px 14px", borderRadius: "8px", fontSize: "0.9rem", fontWeight: "700" }}>
                        Avg: {q.averageRating?.toFixed(1)} ⭐
                     </div>
                  )}
                </div>

                <div style={{ height: "300px", width: "100%" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30, top: 10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                      <XAxis type="number" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                      <YAxis type="category" dataKey="name" stroke="white" width={100} fontSize={13} />
                      <Tooltip 
                        cursor={{ fill: "rgba(255,255,255,0.05)" }}
                        contentStyle={{ background: "#1e293b", border: "none", borderRadius: "10px", color: "white", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.5)" }}
                      />
                      <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={25} label={{ position: 'right', fill: '#fff', fontSize: 12 }} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            );
          })}
        </div>

        {/* Student Responses Table */}
        <div style={{ background: "rgba(255,255,255,0.03)", padding: "35px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <h3 style={{ marginBottom: "20px", fontSize: "1.4rem" }}>👨‍🎓 Student Responses</h3>

          {responses.length === 0 ? (
            <p style={{ opacity: 0.6, textAlign: "center", padding: "30px" }}>No responses submitted yet.</p>
          ) : (
            responses.map((res, idx) => (
              <div key={idx} style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                  <div style={{ width: "42px", height: "42px", background: "#3b82f6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "1.1rem" }}>
                    {(res.studentName || "?")[0].toUpperCase()}
                  </div>
                  <div>
                    <p style={{ fontWeight: "700", fontSize: "1.05rem" }}>{res.studentName}</p>
                    <p style={{ opacity: 0.6, fontSize: "0.85rem" }}>{res.studentEmail}</p>
                  </div>
                  <span style={{ marginLeft: "auto", background: "#10b981", padding: "4px 12px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600" }}>
                    Submitted
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {res.answers && res.answers.map((ans, aIdx) => (
                    <div key={aIdx} style={{ background: "rgba(0,0,0,0.2)", padding: "10px 14px", borderRadius: "8px" }}>
                      <p style={{ fontSize: "0.85rem", opacity: 0.7, marginBottom: "4px" }}>Q: {ans.question}</p>
                      <p style={{ fontWeight: "600" }}>A: {ans.answer || "—"}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default FormAnalytics;