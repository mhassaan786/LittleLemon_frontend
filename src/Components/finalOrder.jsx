
import { useNavigate } from "react-router-dom"

export default function FinalizeOrder() {

const itemsListed = [
    {
        id: 1,
        item: "Special Chicken Pasta",
        quantity: 1, 
        cost: 500.0
    },
    {
        id: 2,
        item: "Chicken Roll",
        quantity: 2, 
        cost: 60.0
    },
    {
        id: 3,
        item: "Chocolate Dessert",
        quantity: 1, 
        cost: 300.0
    },
    {
        id: 4,
        item: "Mega Chicken Pizza",
        quantity: 1, 
        cost: 730.0
    },
]

const nav = useNavigate();

// calculation amount
const totalAmount = itemsListed.reduce((acc, item)=>{
    return acc + item.cost * item.quantity
}, 0).toFixed(2);

    return (
<>
        <main className="final-order">
        <h2>Order Now!</h2>
        <section className="main-order">
            <h3>Your Items:- </h3>
            <div className="table">
                {/* headers */}
                <div className="order-header">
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
                                <p><b>{items.quantity}</b> - {items.item}</p>
                                <p>{items.cost.toFixed(2)}</p>
                            </li>
                        ))
                    }
                </ul>
                {/* total cost */}
                <div className="order-cost">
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
        <button className="backToCart" onClick={() => nav(-1)}>Back</button>
</>
    )
}