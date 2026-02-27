import React,{useState} from "react";
import { useParams,useNavigate } from "react-router-dom";

const FillForm = ()=>{

const {id} = useParams();
const navigate = useNavigate();

const forms =
JSON.parse(localStorage.getItem("feedbackForms")) || [];

const responses =
JSON.parse(localStorage.getItem("feedbackResponses")) || [];

const student =
JSON.parse(localStorage.getItem("currentStudent"));

const form = forms.find(f => f.id === Number(id));

const [answers,setAnswers] = useState({});

if(!form){

return(

<div style={{padding:"40px"}}>

<h2>No form available</h2>

</div>

);

}

const handleSubmit = ()=>{

const newResponse = {

formId: form.id,

studentEmail: student.email,

adminEmail: form.adminEmail,

answers

};

const updated = [...responses,newResponse];

localStorage.setItem(
"feedbackResponses",
JSON.stringify(updated)
);

alert("Feedback Submitted");

navigate("/student-dashboard");

};

return(

<div style={{padding:"40px"}}>

<h2>{form.title}</h2>

<p>Subject: {form.subject}</p>
<p>Teacher: {form.teacher}</p>

{form.questions.map((q,index)=>(
<div key={index} style={{marginBottom:"20px"}}>

<p>{q.question}</p>

{/* RADIO */}

{q.type === "radio" && q.options.map((opt,i)=>(
<label key={i}>
<input
type="radio"
name={`q${index}`}
value={opt}
onChange={(e)=>
setAnswers({...answers,[index]:e.target.value})
}
/>
{opt}
</label>
))}

{/* CHECKBOX */}

{q.type === "checkbox" && q.options.map((opt,i)=>(
<label key={i}>
<input
type="checkbox"
value={opt}
onChange={(e)=>{

let prev = answers[index] || [];

if(e.target.checked){

prev = [...prev,opt];

}else{

prev = prev.filter(v=>v!==opt);

}

setAnswers({...answers,[index]:prev});

}}
/>
{opt}
</label>
))}

{/* STARS */}

{q.type === "stars" && (

<select
onChange={(e)=>
setAnswers({...answers,[index]:e.target.value})
}
>

<option>Rate</option>
<option value="1">⭐</option>
<option value="2">⭐⭐</option>
<option value="3">⭐⭐⭐</option>
<option value="4">⭐⭐⭐⭐</option>
<option value="5">⭐⭐⭐⭐⭐</option>

</select>

)}

{/* TEXT */}

{q.type === "text" && (

<input
placeholder="Your answer"
onChange={(e)=>
setAnswers({...answers,[index]:e.target.value})
}
/>

)}

</div>
))}

<button onClick={handleSubmit}>
Submit Feedback
</button>

</div>

);

};

export default FillForm;