

// importing styles
import "../Styles/auth.css"

// importing comps
import LoginForm from "../Components/loginForm"
import JoinForm from "../Components/joinForm"

// importing assets
import logoImage from "../Assets/logoImage.webp"
import { useLocation } from "react-router-dom"

export default function Auth(){

const loc = useLocation();

    return (
        <main className="mainPage">
            <section className="auth">
            <img src={logoImage} alt="logo not found!" />

{/* conditionally rendered */}
{
    loc.pathname === "/login" ? <> <h1>Login Now!</h1> <LoginForm /> </> : <> <h1>Register Now!</h1> <JoinForm /> </>   
}
            </section>
        </main>
    )
}