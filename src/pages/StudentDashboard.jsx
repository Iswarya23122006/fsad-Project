import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const StudentDashboard = () => {

const navigate = useNavigate();

const forms =
JSON.parse(localStorage.getItem("feedbackForms")) || [];

const responses =
JSON.parse(localStorage.getItem("feedbackResponses")) || [];

const student =
JSON.parse(localStorage.getItem("currentStudent"));

const submitted = responses.filter(
r => r.studentEmail === student.email
);

const logout = () => {

localStorage.removeItem("currentStudent");

navigate("/");

};

return (

<div className="dashboard">

<div style={{display:"flex",justifyContent:"space-between"}}>

<h1>Student Dashboard</h1>

<button onClick={logout}>
Logout
</button>

</div>

<div className="stats">

<div className="box">
<h2>{forms.length}</h2>
<p>Available Forms</p>
</div>

<div className="box">
<h2>{submitted.length}</h2>
<p>Submitted Solutions</p>
</div>

</div>

<h2>Available Feedback Forms</h2>

{forms.length === 0 ? (

<p style={{marginTop:"20px"}}>
No feedback forms available yet.
Admin needs to create a form first.
</p>

) : (

forms.map((form)=>{

const alreadySubmitted = responses.find(
r => r.studentEmail === student.email && r.formId === form.id
);

return(

<div className="feedback-card" key={form.id}>

<h3>{form.title}</h3>

<p>Subject: {form.subject}</p>

<p>Teacher: {form.teacher}</p>

<button
disabled={alreadySubmitted}
onClick={()=>navigate(`/fill-form/${form.id}`)}
>

{alreadySubmitted ? "Submitted" : "Fill Form"}

</button>

</div>

);

})

)}

</div>

);

};

export default StudentDashboard;