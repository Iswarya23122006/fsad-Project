import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const AdminDashboard = () => {

const navigate = useNavigate();

const admin =
JSON.parse(localStorage.getItem("currentAdmin"));

const allForms =
JSON.parse(localStorage.getItem("feedbackForms")) || [];

const forms = allForms.filter(
form => form.adminEmail === admin.email
);

const allResponses =
JSON.parse(localStorage.getItem("feedbackResponses")) || [];

const responses = allResponses.filter(
r => r.adminEmail === admin.email
);

const logout = () => {

localStorage.removeItem("currentAdmin");

navigate("/");

};

const downloadCSV = () => {

let csv = "FormID,StudentEmail,Answers\n";

responses.forEach((r)=>{

csv += `${r.formId},${r.studentEmail},"${Object.values(r.answers).join("-")}"\n`;

});

const blob = new Blob([csv],{type:"text/csv"});

const link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "feedback-report.csv";

link.click();

};

return (

<div className="dashboard">

<div style={{display:"flex",justifyContent:"space-between"}}>

<h1>Admin Dashboard</h1>

<button onClick={logout}>
Logout
</button>

</div>

<div className="stats">

<div className="box">
<h2>{forms.length}</h2>
<p>Total Forms</p>
</div>

<div className="box">
<h2>{responses.length}</h2>
<p>Total Responses</p>
</div>

</div>

<div style={{marginBottom:"20px"}}>

<button
onClick={()=>navigate("/create-form")}
style={{marginRight:"10px"}}
>
Create Feedback Form
</button>

<button onClick={downloadCSV}>
Download Report
</button>

</div>

<h2>Feedback Forms</h2>

<div style={{display:"flex",gap:"20px",flexWrap:"wrap"}}>

{forms.map((form)=>(
<div
key={form.id}
className="feedback-card"
style={{cursor:"pointer"}}
onClick={()=>navigate(`/analytics/${form.id}`)}
>

<h3>{form.title}</h3>

<p>Subject: {form.subject}</p>

<p>Teacher: {form.teacher}</p>

<p style={{color:"#ccc"}}>
Click to view analytics
</p>

</div>
))}

</div>

</div>

);

};

export default AdminDashboard;