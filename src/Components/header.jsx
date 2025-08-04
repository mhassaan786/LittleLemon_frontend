
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Image Assets
import Logo from '../Assets/logoImage.webp'

//Header Section
export default function Header() {

const nav = useNavigate();

const [open, setOpen] = useState(false);
const [dia, setDia] = useState('&#9776;');

// handling the icon
const handleClick = () => {
setOpen(!open);
setDia(dia == '&#9776;' ? '&times;' : '&#9776;')
}

// automatically close on scroll
useEffect(()=>{

const handleScroll = () => {
    setOpen(false);
    setDia('&#9776;')
}

window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
}, [])

    return(
        <header>
        {/* image */}
        <img src={Logo} alt="Logo Can't Found" />
        {/* navigation */}
        <nav className={open ? 'active' : ''}>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/#about">About</a></li>
                <li><a href="/#menu">Menu</a></li>
                <li><a href="/reserveTable">Reservations</a></li>
                <li><a href="/order">Order Now!</a></li>
            </ul>
            <button onClick={()=> {nav("/login")}}>Login</button>
        </nav>
        {/* humberger icon */}
        <div className='humberger' onClick={handleClick} aria-hidden="true">
           <span dangerouslySetInnerHTML={{__html: dia}}></span> 
        </div>
        </header>
    )
}