
// importing mods
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react";

export default function LoginForm() {

const [formInfo, setForm] = useState({
    email: "",
    password:""
})
const nav = useNavigate();

// forms related functions
const handleChange = (e) => {
const {name, value} = e.target

setForm((...pre)=>({
    ...pre,
    [name]: value
}))
}

const handleSubmit = (e) => {
e.preventDefault();
alert("You are now logined");
// after some time
setTimeout(()=>{
nav("/")
}, 2500)
}

    return(
        <form className="form-data" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="email">Email: </label>
                <input required type="text" value={formInfo.email} onChange={handleChange} name="email" id="email" placeholder="type your email address"/>
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input required type="password" value={formInfo.password} onChange={handleChange} name="password" id="password" placeholder="type your password" />
            </div>
            {/* join */}            
            <Link aria-label="join" className="link" to="/register">Don't have an account?</Link>
            {/* submit password */}
            <button>Login</button>
        </form>
    )
}