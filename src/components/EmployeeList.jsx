import {useState} from 'react';
function EmployeeList(){
 const employees =[{id:101 ,name :"Hariharan",department :"Java"},
{id:102 ,name :"John",department :"It"},
{id:103 ,name :"Stark",department :"Ai"},
 ];
  const [selectedEmployees,setSelectedEmployees] = useState("All");
  const filteredEmployees = selectedEmployees ==="All"?employees:employees.filter(emp=>emp.department===selectedEmployees);
 return(
 <div>
 <h1>Employee Dashboard Management</h1>
 <button onClick= {()=>setSelectedEmployees("All")}>All</button>
<button onClick ={()=> setSelectedEmployees("Java")}>Java</button>
<button onClick ={()=> setSelectedEmployees("It")}>It</button>
<button onClick ={()=> setSelectedEmployees("Ai")}>Ai</button>

{filteredEmployees.map(emp=>
<p key ={emp.id}> EmployeeName: {emp.name}, Department ={emp.department} </p>


)}
 </div>
 
 )


}
export default EmployeeList;