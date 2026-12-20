function EmployeeActions(){
    const name ="Hariharan";
    function showName(){
        alert(name);
    }
    return(
        <div>
            <h1>Employee Action Portal</h1>
          <button onClick={()=>{showName();}}>click me</button>  
        </div>
    )
}
export default EmployeeActions;