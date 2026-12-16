import {useState} from 'react';
function LeaveCounter(){
const[Leave,setLeave] = useState(12);
function decrease(){
  if(Leave>0){
    setLeave(Leave=>Leave-1);
  }
}
function reset(){
  setLeave(12);
}

return(
<div> 
      <h1>
        Leave Counter
      </h1>
     <h3>AvailableLeave Count:{Leave}</h3> 
     <button onClick = {decrease}>Take Leave</button>
     <button onClick ={reset}>Reset</button>
</div>
)
}
export default LeaveCounter;