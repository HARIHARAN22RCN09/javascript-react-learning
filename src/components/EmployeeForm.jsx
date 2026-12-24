import {useState} from 'react';
function EmployeeForm(){

const[Employee,setEmployee]= useState([{id:101,name:"Hariharan",dep:"Java"}]);
const[employeeName,setEmployeeName] =useState("");
const[department,setDepartment] = useState();
function handleSubmit(event){
event.preventDefault();
const newEmployee={
 id:Date.now(),
 name:employeeName,
 dep:department,
}; 
setEmployee(prEmployee=>[
...prEmployee,newEmployee]
);

setEmployeeName("");
setDepartment("");
}




return(
<div>
<form onSubmit={handleSubmit}>
<input 
value={employeeName}
type ="text"
placeholder="Enter your name"
onChange ={(e)=>setEmployeeName(e.target.value)

}/>
<input

  value={department}
placeholder="Enter your department name"
 type ="text"

onChange ={(e)=>setDepartment(e.target.value)
}/>
<button type= "submit">Submit</button>


</form>
{Employee.map((emp) => (
 <div key={emp.id}>
 <p>Name: {emp.name}</p>
 <p>Department: {emp.dep}</p>
 </div>
))}
</div>
)


}
export default EmployeeForm;