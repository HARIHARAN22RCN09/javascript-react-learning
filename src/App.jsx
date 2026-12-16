import Employee from './components/Employee';
import Student from './components/Student';
import LeaveCounter from './components/LeaveCounter';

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
        </div>
    );
}

export default App;