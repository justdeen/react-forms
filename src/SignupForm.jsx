import {useState} from "react"

function SignupForm() {
    const [firstName, setfirstName] = useState("");
    const [lastName, setlastName] = useState("");
    const updatefirstName = (evt) => {
        setfirstName(evt.target.value)
    }
    const updatelastName = (evt) => {
        setlastName(evt.target.value)
    }
    const handleSubmit = (evt) => {
        console.log(firstName, lastName)
    }
    return (
        <div>
            <label htmlFor="firstName">First Name</label>
            <input type="text" placeholder="First Name" value={firstName} onChange={updatefirstName} id="firstName"/>

            <label htmlFor="lastName">Last Name</label>
            <input type="text" placeholder="Last Name" value={lastName} onChange={updatelastName} id="lastName"/>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default SignupForm