import Employee from './components/Employee';
import Student from './components/Student';
import LeaveCounter from './components/LeaveCounter';
import EmployeeActions from './components/EmployeeActions';
import EmployeeInput from './components/EmployeeInput';
import Attendance from './components/Attendance';
import EmployeeList from './components/EmployeeList';
function App() {
    return (
        <div>
            <Employee
                name="Ravivarma"
                age={24}
                department="General"
                salary={25000}
            />

            <Student name="Hariharan" />
      
            <LeaveCounter />
           <EmployeeInput/>
           <Attendance/>
           <EmployeeList/>
        </div>
    );
}

export default App;