import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateForm = () => {

const navigate = useNavigate();

const [title,setTitle] = useState("");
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

const createForm = ()=>{

const forms =
JSON.parse(localStorage.getItem("feedbackForms")) || [];

const newForm = {

id: Date.now(),

title,

subject,

teacher,

questions,

adminEmail: admin.email

};

forms.push(newForm);

localStorage.setItem(
"feedbackForms",
JSON.stringify(forms)
);

alert("Form Created");

navigate("/admin-dashboard");

};

return(

<div style={{padding:"40px"}}>

<h1>Create Feedback Form</h1>

<input
placeholder="Form Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
placeholder="Subject"
value={subject}
onChange={(e)=>setSubject(e.target.value)}
/>

<input
placeholder="Teacher"
value={teacher}
onChange={(e)=>setTeacher(e.target.value)}
/>

<h2>Questions</h2>

{questions.map((q,index)=>(
<div key={index} style={{marginBottom:"20px"}}>

<input
placeholder="Enter Question"
value={q.question}
onChange={(e)=>updateQuestion(index,e.target.value)}
/>

<select
value={q.type}
onChange={(e)=>updateType(index,e.target.value)}
>

<option value="radio">Radio Button</option>
<option value="checkbox">Checkbox</option>
<option value="stars">Stars</option>
<option value="text">Text</option>

</select>

{(q.type === "radio" || q.type === "checkbox") && (

<div>

{q.options.map((opt,i)=>(
<input
key={i}
placeholder="Option"
value={opt}
onChange={(e)=>updateOption(index,i,e.target.value)}
/>
))}

<button onClick={()=>addOption(index)}>
Add Option
</button>

</div>

)}

</div>
))}

<button onClick={addQuestion}>
Add Question
</button>

<br/><br/>

<button onClick={createForm}>
Create Form
</button>

</div>

);

};

export default CreateForm;