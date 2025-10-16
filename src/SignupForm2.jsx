import {useState} from "react"

function SignupForm() {
    const [formData, setFormData] = useState({ firstName: "", lastName: "", password: "" });
    const handleChange = (evt) => {
        const changedField = evt.target.name
        const newValue = evt.target.value
        setFormData(currData => {
            currData[changedField] = newValue;
            return { ...currData };
        })
    }
    return (
        <div>
            <label htmlFor="firstName">First Name</label>
            <input
                name="firstName"
                type="text" placeholder="First Name"
                value={formData.firstName} onChange={handleChange} id="firstName" />

            <label htmlFor="lastName">Last Name</label>
            <input
                name="lastName"
                type="text" placeholder="Last Name"
                value={formData.lastName} onChange={handleChange} id="lastName" />
            <label htmlFor="password">Password</label>
            <input
                name="password"
                type="password" placeholder="Password"
                value={formData.password} onChange={handleChange} id="password" />
            <button>Submit</button>
        </div>
    )
}

export default SignupForm