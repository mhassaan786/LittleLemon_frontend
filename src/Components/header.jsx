

// Image Assets
import Logo from '../Assets/logoImage.jpg'

//Header Section
export default function Header() {

    return(
        <header>
        {/* image */}
        <img src={Logo} alt="Logo Can't Found" />
        {/* navigation */}
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Menu</a></li>
                <li><a href="#">Reservations</a></li>
            </ul>
            <button>Login</button>
        </nav>
        </header>
    )
}