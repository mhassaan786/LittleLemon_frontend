
// importing mods
import { useState } from "react"; 
import { Link, useNavigate } from "react-router-dom"

export default function JoinForm(){

const [formInfo, setInfo] = useState({
    name: "",
    email: "",
    password: ""
}) 
const nav = useNavigate();

// forms related operations
const handleChange = (e) => {
const {name, value} = e.target

setInfo((...pre)=>({
    ...pre,
    [name]: value
}))
}

const handleSubmit = (e) => {
e.preventDefault();
alert("You are now member");
// after some time
setTimeout(()=>{
nav("/login")
}, 2500)
}

    return (
        <form tabIndex="0" onSubmit={handleSubmit} className="form-data">
            <div>
                <label htmlFor="name">Name: </label>
                <input required type="text" onChange={handleChange} value={formInfo.name} name="name" id="name" placeholder="type your name"/>
            </div>
            <div>
                <label htmlFor="email">Email: </label>
                <input required type="email" onChange={handleChange} value={formInfo.email} name="email" id="email" placeholder="type your email address"/>
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input required type="password" onChange={handleChange} value={formInfo.password} name="password" id="password" placeholder="type your password" />
            </div>
            {/* join */}            
            <Link aria-label="login" className="link" to="/login"> Already have an account?</Link>
            {/* submit password */}
            <button type="submit">Register</button>
        </form>
    )
}