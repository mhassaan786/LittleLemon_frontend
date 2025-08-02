

// importing components / styles
import LogoImage from '../Assets/logoImage.jpg'
import PicOwner from "../Assets/dishOwner.webp"
import OrderNow from '../Components/orderForm';
import Header from '../Components/header';
import Footer from '../Components/footer';

export default function Order(){

const username = "Username"

    return (
        <>
        <Header />
        <main className="order-online">
            {/* image Logo */}
            <div className="imageContain">
            <img src={PicOwner} alt="Logo not found" />
            </div>
            {/* content */}
            <div className="contentWel">
                <h1>Hey {username},</h1>
                <p>
                    Order food online now, the exact tasty and quality food!
                </p>
            </div>
            {/* Our menus */}
            <OrderNow />            
        </main>
        <Footer />
        </>
    )
}