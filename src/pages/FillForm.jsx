import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const FillForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const response = await fetch(`http://localhost:8081/form/${id}`);
        const data = await response.json();
        if (response.ok) {
          setForm(data);
        }
      } catch (error) {
        console.error("Error fetching form:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchForm();
  }, [id]);

  const formatDateTime = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) return (
    <div style={{ background: "#0b1e3b", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: "white" }}>Loading Form...</h2>
    </div>
  );

  if (!form) return (
    <div style={{ background: "#0b1e3b", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <h2 style={{ color: "white" }}>No form available</h2>
    </div>
  );

  const handleSubmit = async () => {
    if (!token) {
      alert("Session expired. Please login again.");
      navigate("/student-login");
      return;
    }

    // Validation for mandatory questions
    for (let i = 0; i < form.questions.length; i++) {
      const q = form.questions[i];
      const answer = answers[i];
      if (q.required && (!answer || (Array.isArray(answer) && answer.length === 0))) {
        alert(`Question ${i + 1} is mandatory. Please provide an answer.`);
        return;
      }
    }

    const responseRequest = {
      formId: Number(id),
      answers: Object.entries(answers)
        .filter(([index, value]) => value !== undefined && value !== "")
        .map(([index, value]) => ({
          questionId: form.questions[Number(index)].id,
          answerText: Array.isArray(value) ? value.join(", ") : String(value)
        }))
    };

    try {
      const resp = await fetch("http://localhost:8081/response/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(responseRequest)
      });

      if (resp.ok) {
        alert("Feedback Submitted Successfully!");
        navigate("/student-dashboard");
      } else {
        const errData = await resp.json();
        alert(`Submission failed: ${errData.message}`);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Network error. Could not submit feedback.");
    }
  };

  return (
    <div style={{ background: "#0b1e3b", minHeight: "100vh", padding: "60px 20px", fontFamily: "'Inter', sans-serif", color: "#1e293b" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "white", padding: "40px", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}>

        {/* Back Button */}
        <button 
          onClick={() => navigate("/student-dashboard")}
          style={{ marginBottom: "20px", background: "none", border: "none", color: "#3b82f6", cursor: "pointer", fontSize: "0.95rem", padding: 0 }}
        >
          ← Back to Dashboard
        </button>

        {/* Header */}
        <div style={{ textAlign: "left", marginBottom: "40px", borderBottom: "2px solid #f1f5f9", paddingBottom: "25px" }}>
          <h1 style={{ color: "#1e3a8a", fontSize: "2.5rem", fontWeight: "800", marginBottom: "8px" }}>{form.title}</h1>
          {form.description && <p style={{ color: "#64748b", fontSize: "1.1rem", marginBottom: "16px", lineHeight: "1.6" }}>{form.description}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", color: "#475569", fontSize: "0.95rem" }}>
            <span><strong>Subject:</strong> <span style={{color: "#3b82f6"}}>{form.subject}</span></span>
            <span><strong>Teacher:</strong> <span style={{color: "#3b82f6"}}>{form.teacher}</span></span>
            <span><strong>Posted on:</strong> {formatDateTime(form.createdAt)}</span>
          </div>
        </div>

        {/* Questions */}
        {form.questions && form.questions.map((q, index) => (
          <div key={index} style={{
            marginBottom: "36px",
            paddingBottom: "36px",
            borderBottom: (index === form.questions.length - 1) ? "none" : "1.5px solid #f8fafc"
          }}>
            {/* Question Text */}
            <p style={{ color: "#0f172a", fontWeight: "600", fontSize: "1.15rem", marginBottom: "20px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span style={{ color: "#3b82f6" }}>{index + 1}.</span>
              <span>
                {q.questionText}
                {q.required && <span style={{ color: "#ef4444", marginLeft: "6px", fontSize: "1.2rem" }} title="Mandatory">*</span>}
              </span>
            </p>

            <div style={{ paddingLeft: "28px" }}>
              {/* RADIO */}
              {q.type === "RADIO" && q.options && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {q.options.map((opt, i) => (
                    <label key={i} style={{ display: "flex", alignItems: "center", gap: "12px", color: "#334155", cursor: "pointer", transition: "color 0.2s" }}>
                      <input
                        type="radio"
                        name={`q${index}`}
                        value={opt.optionText}
                        style={{ width: "18px", height: "18px", cursor: "pointer", accentColor: "#3b82f6" }}
                        onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                      />
                      <span style={{ fontSize: "1rem" }}>{opt.optionText}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* CHECKBOX */}
              {q.type === "CHECKBOX" && q.options && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {q.options.map((opt, i) => (
                    <label key={i} style={{ display: "flex", alignItems: "center", gap: "12px", color: "#334155", cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        value={opt.optionText}
                        style={{ width: "18px", height: "18px", cursor: "pointer", accentColor: "#3b82f6" }}
                        onChange={(e) => {
                          let prev = answers[index] || [];
                          if (e.target.checked) {
                            prev = [...prev, opt.optionText];
                          } else {
                            prev = prev.filter(v => v !== opt.optionText);
                          }
                          setAnswers({ ...answers, [index]: prev });
                        }}
                      />
                      <span style={{ fontSize: "1rem" }}>{opt.optionText}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* STARS */}
              {q.type === "STAR" && (
                <select
                  onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                  style={{ 
                    padding: "12px 16px", 
                    borderRadius: "8px", 
                    background: "#f8fafc", 
                    color: "#1e293b", 
                    border: "1px solid #e2e8f0", 
                    fontSize: "1rem", 
                    width: "100%",
                    maxWidth: "300px",
                    outline: "none"
                  }}
                >
                  <option value="">Rate this...</option>
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{"⭐".repeat(num)} {num}</option>
                  ))}
                </select>
              )}

              {/* TEXT */}
              {q.type === "TEXT" && (
                <textarea
                  placeholder="Type your feedback here..."
                  rows={4}
                  onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "16px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    color: "#1e293b",
                    borderRadius: "8px",
                    resize: "none",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    outline: "none"
                  }}
                />
              )}
            </div>
          </div>
        ))}

        {/* Submit Button */}
        <div style={{ marginTop: "40px", textAlign: "right" }}>
          <button
            onClick={handleSubmit}
            style={{
              padding: "14px 40px",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s shadow",
              boxShadow: "0 4px 6px -1px rgba(59, 130, 246, 0.5)"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "#2563eb";
              e.target.style.boxShadow = "0 10px 15px -3px rgba(59, 130, 246, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "#3b82f6";
              e.target.style.boxShadow = "0 4px 6px -1px rgba(59, 130, 246, 0.5)";
            }}
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FillForm;