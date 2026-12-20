import {useState} from 'react';
function Attendance(){
const[isPresent,setIsPresent] = useState(false);

return(

       <div>
        <h1>Employee Attendance</h1>
       {isPresent?<p>Present</p>:<p>Absent</p>};
         <button onClick ={()=>{setIsPresent(true);}}>Mark</button>
        <p>{isPresent}</p>

</div>
)
}
export default Attendance;