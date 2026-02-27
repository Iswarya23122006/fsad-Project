import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Tooltip,
PieChart,
Pie,
Cell,
Legend,
ResponsiveContainer
} from "recharts";

const COLORS = ["#ff4d4d","#ff944d","#ffd24d","#8ee26b","#3cb371"];

const FormAnalytics = () => {

const { id } = useParams();
const navigate = useNavigate();

const forms =
JSON.parse(localStorage.getItem("feedbackForms")) || [];

const responses =
JSON.parse(localStorage.getItem("feedbackResponses")) || [];

const form = forms.find(f => f.id === Number(id));

const formResponses = responses.filter(
r => r.formId === Number(id)
);

const ratingCount = {
1:0,
2:0,
3:0,
4:0,
5:0
};

formResponses.forEach(res => {

Object.values(res.answers).forEach(ans => {

const rating = Number(ans);

if(rating >=1 && rating <=5){
ratingCount[rating]++;
}

});

});

const barData = [
{rating:"1⭐",count:ratingCount[1]},
{rating:"2⭐",count:ratingCount[2]},
{rating:"3⭐",count:ratingCount[3]},
{rating:"4⭐",count:ratingCount[4]},
{rating:"5⭐",count:ratingCount[5]}
];

const pieData = [
{name:"1⭐",value:ratingCount[1]},
{name:"2⭐",value:ratingCount[2]},
{name:"3⭐",value:ratingCount[3]},
{name:"4⭐",value:ratingCount[4]},
{name:"5⭐",value:ratingCount[5]}
];

if(!form){
return <h2>No analytics available</h2>;
}

return (

<div style={{padding:"40px"}}>

<h1 style={{textAlign:"center"}}>Feedback Analytics</h1>

<h2 style={{textAlign:"center"}}>{form.title}</h2>

<p style={{textAlign:"center"}}>Subject: {form.subject}</p>
<p style={{textAlign:"center"}}>Teacher: {form.teacher}</p>

<div style={{textAlign:"center",marginBottom:"30px"}}>

<button onClick={()=>navigate("/admin-dashboard")}>
Back
</button>

</div>

<div
style={{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"40px"
}}
>

{/* BAR GRAPH */}

<div>

<h3 style={{textAlign:"center"}}>
Bar Graph Analysis
</h3>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={barData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="rating"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="count" fill="#4f46e5"/>

</BarChart>

</ResponsiveContainer>

</div>

{/* PIE CHART */}

<div>

<h3 style={{textAlign:"center"}}>
Pie Chart Analysis
</h3>

<ResponsiveContainer width="100%" height={300}>

<PieChart>

<Pie
data={pieData}
dataKey="value"
nameKey="name"
outerRadius={120}
label
>

{pieData.map((entry,index)=>(
<Cell key={index} fill={COLORS[index]}/>
))}

</Pie>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

</div>

</div>

);

};

export default FormAnalytics;