function Employee(props){
    return (
        <div>
            <h2>Employee id:{props.id} </h2>
            <p> Employee name: {props.name}</p>
            <p>department: {props.department}</p>

        </div>
    )
}
export default Employee