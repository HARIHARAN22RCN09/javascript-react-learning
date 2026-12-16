function Profile(props) {
  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {props.name}</p>
      <p>Role: {props.role}</p>
      <p>Department: {props.department}</p>
    </div>
  )
}   

export default Profile