
import { useNavigate, useLocation } from "react-router-dom"

export default function FinalizeOrder() {

// const itemsListed = [
//     {
//         id: 1,
//         item: "Special Chicken Pasta",
//         quantity: 1, 
//         cost: 500.0
//     },
//     {
//         id: 2,
//         item: "Chicken Roll",
//         quantity: 2, 
//         cost: 60.0
//     },
//     {
//         id: 3,
//         item: "Chocolate Dessert",
//         quantity: 1, 
//         cost: 300.0
//     },
//     {
//         id: 4,
//         item: "Mega Chicken Pizza",
//         quantity: 1, 
//         cost: 730.0
//     },
// ]

// finding items from cart
const Location = useLocation();
const itemsListed = Location.state?.itemsCart || []

const nav = useNavigate();

// calculation amount
const totalAmount = itemsListed.reduce((acc, item)=>{
    return acc + item.price * item.quantity
}, 0).toFixed(2);

// handleOrder
const handleOrder = () => {
    alert("your order is on the way Rs 250 is added as delivery charges!")
    setTimeout(()=>{
        nav("/")
    }, 1000)
}

    return (
<>
        <main className="final-order">
        <h2>Order Now!</h2>
        <section className="main-order">
            <h3>Your Items:- </h3>
            <div aria-hidden="true" className="table">
                {/* headers */}
                <div aria-hidden="true" className="order-header">
                    <p>S.no</p>
                    <p>Items</p>
                    <p>Price ($)</p>
                </div>
                {/* content */}
                <ul className="order-content">
                    {/* rendered / generate programatically */}
                    {
                        itemsListed.map((items, index)=> (
                            <li key={index}>
                                <p>{index + 1}</p>
                                <p><b>{items.quantity}</b> - {items.title}</p>
                                <p>{items.price.toFixed(2)}</p>
                            </li>
                        ))
                    }
                </ul>
                {/* total cost */}
                <div aria-hidden="true" className="order-cost">
                    <strong>Total Cost:</strong>
                    <strong>${totalAmount}/-</strong>
                </div>
            </div>
        </section>
        </main>
        {/* map */}
        <article onClick={()=> alert("This feature is preimium!")} className="map">
            <p>Choose Location</p>
            <p style={{fontSize: "30px"}}>&#128506;</p>
        </article>
        <button className="ordernow" onClick={handleOrder}>Order Now!</button>
        <button className="backToCart" onClick={() => nav("/order", {state: {itemsListed} })}>Back</button>
</>
    )
}