import {useState} from 'react';

function EmployeeInput(){
const[employeeName,setEmployeeName] = useState("");
const[departmentName,setDepartmentName] = useState("");
 function display(){
      alert("Name: "+employeeName+"\n Department: "+ departmentName);
   }
return(

<div>
<h1>Employee details</h1>
<input type ="text" value ={employeeName}  onChange = {(event)=>{setEmployeeName(event.target.value);}}/>
<input type ="text" value = {departmentName} onChange ={(event)=>{setDepartmentName(event.target.value);}}/>
<button onClick = {display}>Submit</button>
</div>

)
}
export default EmployeeInput