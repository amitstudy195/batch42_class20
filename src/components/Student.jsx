
    // 1st way and 2nd way
// function Student(props) {
    // 3rd way
function Student({name, city, state, pincode}) {

    //destructuring 2nd way
    // const {name, city, state, pincode}=props
  return (
    <>
    {/* <div>
        Name is :{props.name} <br />
        city is :{props.city}
        State is :{props.state}
        Pincode is:{props.pincode}
    </div> */}
    <div>
        Name is :{name} <br />
        city is :{city}
        State is :{state}
        Pincode is:{pincode}
    </div>
    
    </>
  )
}

export default Student