

// importing assets
import LogoImage from "../Assets/logoImage.webp";

// importing components
import Header from "../Components/header"
import FinalizeOrder from "../Components/finalOrder"
import Footer from "../Components/footer"


export default function ConfirmOrder(){

    return (
        <div className="confirm-order">
        <Header />
        <div className="imageContain">
        <img loading="lazy" src={LogoImage} alt="Logo not found" />
        </div>
        <FinalizeOrder />
        <Footer />
        </div>
    )
} 