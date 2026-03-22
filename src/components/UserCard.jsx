

function UserCard({username, age, isLoggedIn, userInfo, skills}) {
  return (
    <div style={{
        border:"2px solid orange",
        padding:"20px",
        margin:"40px",
        borderRadius:"10px"
    }}>
        <h2>Name:{username}</h2>
        <p>Age:{age}</p>
        <p>Status:{isLoggedIn ? "Logged In" : "Not logged in"}</p>
        <h3>{userInfo.city}</h3>
        <h4>Skills</h4>
        <ul>
        {skills.map((skill,idx)=>(
            <li>{skill}</li>
        ))}
        </ul>
    </div>
  )
}

export default UserCard