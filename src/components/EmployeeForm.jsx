import {useState} from 'react';
function EmployeeForm() {
   const[employeeName,setEmployeeName] = useState("");
   const[department,setDepartment] = useState("");
   function handler(event){
    event.preventDefault();
    alert(`Employee: ${employeeName}, Department: ${department}`);
   } 
   return(
    <div>
       <form onSubmit={handler}>
       <h3>Employee Name : <input  value ={employeeName} type ="text" placeholder="Enter user Name" onChange ={(event)=> setEmployeeName(event.target.value)}/></h3>
       <p>{employeeName}</p>
       <h3>Department : <input value ={department} type ="text" placeholder ="department Name" onChange ={(event)=>setDepartment(event.target.value)}/></h3> 
       <p>{department}</p>
       <button onClick ={handler}>Submit</button>
       </form>
    </div>

    )
}
export default EmployeeForm