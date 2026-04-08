import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateForm = () => {

const navigate = useNavigate();

const [title,setTitle] = useState("");
const [description,setDescription] = useState("");
const [subject,setSubject] = useState("");
const [teacher,setTeacher] = useState("");

const [questions,setQuestions] = useState([]);

const admin =
JSON.parse(localStorage.getItem("currentAdmin"));

const addQuestion = () => {
setQuestions([
...questions,
{
question:"",
type:"radio",
required: true,
options:[""]
}
]);
};

const updateQuestion = (index,value) => {
const updated = [...questions];
updated[index].question = value;
setQuestions(updated);
};

const updateType = (index,value) => {
const updated = [...questions];
updated[index].type = value;
setQuestions(updated);
};

const updateRequired = (index, value) => {
const updated = [...questions];
updated[index].required = value;
setQuestions(updated);
};

const updateOption = (qIndex,oIndex,value)=>{
const updated = [...questions];
updated[qIndex].options[oIndex] = value;
setQuestions(updated);
};

const addOption = (index)=>{
const updated = [...questions];
updated[index].options.push("");
setQuestions(updated);
};

const createForm = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Session expired. Please login again.");
        navigate("/admin-login");
        return;
    }

    const newForm = {
        title,
        description,
        subject,
        teacher,
        questions: questions.map(q => ({
            question: q.question,
            type: q.type === "stars" ? "STAR" : q.type.toUpperCase(),
            required: q.required,
            options: q.options
        }))
    };

    try {
        console.log("Sending form data:", newForm);
        const response = await fetch("http://localhost:8081/form/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(newForm)
        });

        const data = await response.json();
        console.log("API Response:", data);

        if (response.ok) {
            alert("Form Created Successfully");
            navigate("/admin-dashboard");
        } else {
            alert(`Error: ${data.message || "Failed to create form"}`);
        }
    } catch (error) {
        console.error("API Error:", error);
        alert("Network error. Please make sure the backend is running.");
    }
};

return(

<div className="form-page">
    <div className="form-container">
        <div className="form-card">
            <div className="form-header">
                <h1>Create Feedback Form</h1>
                <p style={{color: "#888"}}>Design a new evaluation form for your students</p>
            </div>

            <div className="form-section">
                <h2 className="section-title">Form Details</h2>
                <div className="form-grid">
                    <div className="form-group">
                        <label>Form Title</label>
                        <input
                            placeholder="e.g., End of Semester Feedback"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Form Description</label>
                        <textarea
                            placeholder="e.g., Please provide your honest feedback..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            style={{
                                width: "100%",
                                padding: "10px",
                                background: "rgba(255, 255, 255, 0.1)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                color: "white",
                                borderRadius: "6px",
                                minHeight: "80px",
                                resize: "none"
                            }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Subject</label>
                        <input
                            placeholder="e.g., Full Stack Web Dev"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>Faculty Name</label>
                    <input
                        placeholder="e.g., Dr. Jane Smith"
                        value={teacher}
                        onChange={(e) => setTeacher(e.target.value)}
                    />
                </div>
            </div>

            <div className="form-section">
                <h2 className="section-title">Questions</h2>
                {questions.map((q, index) => (
                    <div key={index} className="question-item">
                        <div className="question-row">
                            <div className="form-group" style={{flex: 1, marginBottom: 0}}>
                                <label>Question {index + 1}</label>
                                <input
                                    placeholder="Enter your question here..."
                                    value={q.question}
                                    onChange={(e) => updateQuestion(index, e.target.value)}
                                />
                            </div>
                            <div className="form-group" style={{width: "180px", marginBottom: 0}}>
                                <label>Input Type</label>
                                <select
                                    value={q.type}
                                    onChange={(e) => updateType(index, e.target.value)}
                                >
                                    <option value="radio">Radio Button</option>
                                    <option value="checkbox">Checkbox</option>
                                    <option value="stars">Stars</option>
                                    <option value="text">Text</option>
                                </select>
                            </div>
                            <div className="form-group" style={{width: "120px", marginBottom: 0, justifyContent: "center"}}>
                                <label style={{marginBottom: "5px"}}>Mandatory</label>
                                <input
                                    type="checkbox"
                                    checked={q.required}
                                    onChange={(e) => updateRequired(index, e.target.checked)}
                                    style={{width: "25px", height: "25px", cursor: "pointer"}}
                                />
                            </div>
                        </div>

                        {(q.type === "radio" || q.type === "checkbox") && (
                            <div className="options-list">
                                <label style={{fontSize: "0.8rem", color: "#888"}}>Options</label>
                                {q.options.map((opt, i) => (
                                    <div key={i} className="option-row">
                                        <input
                                            placeholder={`Option ${i + 1}`}
                                            value={opt}
                                            onChange={(e) => updateOption(index, i, e.target.value)}
                                        />
                                    </div>
                                ))}
                                <button 
                                    className="btn-secondary" 
                                    style={{padding: "5px 12px", fontSize: "12px", width: "fit-content"}}
                                    onClick={() => addOption(index)}
                                >
                                    + Add Option
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="btn-group">
                <button className="btn-secondary" onClick={addQuestion}>
                    Add Question
                </button>
                <button className="btn-primary" onClick={createForm}>
                    Create Form
                </button>
            </div>
        </div>
    </div>
</div>

);

};

export default CreateForm;