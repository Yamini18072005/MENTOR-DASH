import { useState } from "react";
import "./App.css";

function App() {

const students = [
{
name:"Arun Kumar",
id:"ST001",
department:"CSE",
project:"AI Healthcare Assistant",
domain:"Artificial Intelligence",
progress:80,
status:"In Progress",
date:"12-06-2026",
updated:"02-08-2026",
github:"github.com/arun",
remarks:"Model training completed"
},

{
name:"Priya S",
id:"ST002",
department:"CSBS",
project:"E-commerce Recommendation System",
domain:"Machine Learning",
progress:65,
status:"In Progress",
date:"15-06-2026",
updated:"01-08-2026",
github:"github.com/priya",
remarks:"Working on recommendation module"
},

{
name:"Kavin R",
id:"ST003",
department:"CSE",
project:"Smart Attendance System",
domain:"IoT",
progress:100,
status:"Completed",
date:"10-06-2026",
updated:"30-07-2026",
github:"github.com/kavin",
remarks:"Project completed successfully"
},

{
name:"Divya M",
id:"ST004",
department:"CSBS",
project:"Personal Finance Tracker",
domain:"Web Development",
progress:45,
status:"Pending",
date:"20-06-2026",
updated:"31-07-2026",
github:"github.com/divya",
remarks:"Need UI improvement"
},

{
name:"Rahul P",
id:"ST005",
department:"IT",
project:"Cloud Monitoring System",
domain:"Cloud Computing",
progress:75,
status:"Need Review",
date:"18-06-2026",
updated:"03-08-2026",
github:"github.com/rahul",
remarks:"Waiting for mentor review"
},

{
name:"Sneha K",
id:"ST006",
department:"CSE",
project:"Medical Image Analysis",
domain:"Computer Vision",
progress:90,
status:"In Progress",
date:"11-06-2026",
updated:"04-08-2026",
github:"github.com/sneha",
remarks:"Testing phase"
},

{
name:"Vijay S",
id:"ST007",
department:"CSBS",
project:"Business Analytics Dashboard",
domain:"Data Analytics",
progress:100,
status:"Completed",
date:"09-06-2026",
updated:"28-07-2026",
github:"github.com/vijay",
remarks:"Final submission done"
},

{
name:"Anu Priya",
id:"ST008",
department:"IT",
project:"Food Delivery App",
domain:"Mobile Application",
progress:55,
status:"Pending",
date:"22-06-2026",
updated:"02-08-2026",
github:"github.com/anu",
remarks:"Backend pending"
},

{
name:"Hari Kumar",
id:"ST009",
department:"CSE",
project:"Cyber Security Monitor",
domain:"Security",
progress:85,
status:"Need Review",
date:"14-06-2026",
updated:"03-08-2026",
github:"github.com/hari",
remarks:"Security testing completed"
},

{
name:"Meena S",
id:"ST010",
department:"CSBS",
project:"Student Management System",
domain:"Full Stack",
progress:70,
status:"In Progress",
date:"17-06-2026",
updated:"01-08-2026",
github:"github.com/meena",
remarks:"Adding features"
}

];


const [search,setSearch]=useState("");
const [status,setStatus]=useState("All");
const [dark,setDark]=useState(false);
const [selected,setSelected]=useState(null);


const filtered = students.filter(s =>
s.name.toLowerCase().includes(search.toLowerCase()) &&
(status==="All" || s.status===status)
);


return(

<div className={dark?"app dark":"app"}>


<header>

<div>
<h1>Mentor Dashboard</h1>
<p>Welcome Yamini M 👋</p>
</div>

<button onClick={()=>setDark(!dark)}>
🌙
</button>

</header>



<section className="profile">

<h2>Yamini M</h2>
<p>Project Mentor</p>
<p>Total Students : 10</p>

</section>



<div className="analytics">

<div>
<h3>Students</h3>
<h1>10</h1>
</div>

<div>
<h3>Completed</h3>
<h1>2</h1>
</div>

<div>
<h3>Ongoing</h3>
<h1>4</h1>
</div>

<div>
<h3>Review</h3>
<h1>2</h1>
</div>

</div>



<div className="filters">

<input
placeholder="Search student..."
onChange={(e)=>setSearch(e.target.value)}
/>


<select onChange={(e)=>setStatus(e.target.value)}>

<option>All</option>
<option>Completed</option>
<option>In Progress</option>
<option>Pending</option>
<option>Need Review</option>

</select>

</div>




<div className="students">

{
filtered.map((s,index)=>(

<div className="card" key={index}
onClick={()=>setSelected(s)}
>


<h2>{s.name}</h2>

<p>{s.department} | {s.id}</p>

<p>{s.project}</p>


<span className={s.status.replace(" ","").toLowerCase()}>
{s.status}
</span>


<div className="bar">

<div style={{width:s.progress+"%"}}></div>

</div>


<p>{s.progress}% Completed</p>


</div>

))
}

</div>



{
selected &&

<div className="modal">

<div className="modalBox">

<h2>{selected.name}</h2>

<p>Project: {selected.project}</p>
<p>Domain: {selected.domain}</p>
<p>Progress: {selected.progress}%</p>
<p>Status: {selected.status}</p>
<p>GitHub: {selected.github}</p>
<p>Remarks: {selected.remarks}</p>


<button onClick={()=>setSelected(null)}>
Close
</button>


</div>

</div>

}


</div>


)

}

export default App;