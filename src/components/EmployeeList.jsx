function EmployeeList() {

    const employees = [
        { id: 101, name: "Hariharan", department: "Java" },
        { id: 102, name: "Pavithran", department: "Testing" },
        { id: 103, name: "Ravi", department: "HR" },
        { id: 104, name: "Kumar", department: "Development" }
    ];

    return (
        <div key ={index}>
            <h2>Employee Management</h2>

           {employees.map((employee , index)=><h2 key = {index}>Employee Name:  {employee.name}  Department :{employee.department}</h2>)}
          
   
        </div>
    );
}

export default EmployeeList;