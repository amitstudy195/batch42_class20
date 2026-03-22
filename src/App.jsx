import Student from "./components/Student"
import UserCard from "./components/UserCard"


function App() {
  // object 
  const user= {
    name:"venkat",
    city:"bangalore"
  }
  const user1= {
    name:"ram",
    city:"chennai"
  }

  // array data
  const skills = ["React", "HTML", "CSS", "javascript"]
  const skills1 = ["HTML", "CSS", "javascript"]
  return (
    <>
    {/* <Student name="hema" city="bangalore" state="KA" pincode="560036"/>
    <Student name="manikantha" city="chennai" state="TN" pincode="532134"/>
    <Student name="prashant" city="mumbai" state="MH" pincode="567342"/>
    <Student name="amit" city="patna" state="BH" pincode="800026"/>
    <Student name="ayushi" city="vizag" state="AP" pincode="507653"/> */}

    <UserCard  username="venkat" age={25} isLoggedIn={true} userInfo={user} skills={skills}/>

    </>
  )
}

export default App