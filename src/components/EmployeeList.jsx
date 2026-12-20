import {useState} from 'react';

function EmployeeList(){
  const employees =[{id :101 , name :"Hariharan" ,department :"Java"},
    {id :102 , name :"Pavithran" ,department :"Testing"},
    {id :103 , name :"Ravi" ,department :"HR"},
    {id :104 , name :"Kumar" ,department :"Development"}];
    const [selectedEmployee, setSelectedEmployee] =useState("All");
    const filteredEmployees = selectedEmployee === "All" ? employees : employees.filter(employee => employee.department=== selectedEmployee);
    return(
        <div>
            <h1>Employee Management Dashboard</h1>
            <p>Total Employees: {employees.length}</p>
            <h1>Filter by department</h1>
            <button onClick={()=>setSelectedEmployee("All")}>All</button>
            <button onClick={()=>setSelectedEmployee("Java")}>Java</button>
            <button onClick={()=>setSelectedEmployee("Testing")}>Testing</button>
            <button onClick={()=>setSelectedEmployee("HR")}>HR</button>
            <button onClick={()=>setSelectedEmployee("Development")}>Development</button>
            {filteredEmployees.map(employee=>(
            <p key ={employee.id}>{employee.name} - {employee.department}</p>)
            )}
        </div>
    
        )
}
export default EmployeeList;    