

// importing media
import item1 from '../Assets/item1(cheesy burger).webp';
import item2 from '../Assets/item2(healthy pasta).webp';
import item3 from '../Assets/item3(fruity pizza).webp';
import item4 from '../Assets/item4(chicken zingerBurger).webp';
import item5 from '../Assets/item5(tasty salan).webp';
import item6 from '../Assets/item6(orange juice).webp';
import item7 from '../Assets/item7(soft drinks).webp';
import item8 from '../Assets/item8(refeshments drinks).webp';
import item9 from '../Assets/item9(Almond Chocalate dessert).webp';

// importing mods
import { useEffect, useState } from 'react';
import {useNavigate, useLocation} from "react-router-dom"

// importing styles
import '../Styles/order.css';

export default function OrderNow() {

const nav = useNavigate();
const loc = useLocation();

const [itemsCart, setCart] = useState(loc.state?.itemsListed || []) /*items to be added*/

// adding / removing items
const handleAddCart = (items) => {
    setCart(pre => {
        // check if exist
        const existing = pre.find(c => c.id === items.id)
        if(existing) {
            return pre.map(i => 
                i.id === items.id ? {...i, quantity: i.quantity + 1} : i
            )
        }else {
            return [...pre, {...items, quantity: 1}]
        }
    })
    console.log(itemsCart)
}

const handleRemoveCart = (item_id) => {
    setCart(prev =>
        prev.map(item =>
                item.id === item_id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            .filter(item => item.quantity > 0)
    );
    console.log(itemsCart)

}

// handling shifting of data
const handleShifting = () => {
    if(itemsCart.length > 0){
        nav("/confirmorder", {state: {itemsCart} })
    }else {
        alert("Please add to cart to proceed!")
    }
    
}

let listedItems = [
    { 
        id: 1,
        image: item1,
        title: "Cheesy Burger",
        price: 12.9,
        description: "A delicious cheesy burger with a juicy patty, fresh lettuce, and a special sauce.",         
    },
    { 
        id: 2,
        image: item2,
        title: "Healthy Pasta",
        price: 10.5,
        description: "A wholesome pasta dish made with fresh vegetables and a light sauce.",          
    },
    { 
        id: 3,
        image: item3,
        title: "Fruity Pizza",
        price: 14.0,
        description: "A unique pizza topped with a variety of fresh fruits and a sweet glaze.",          
    },
    { 
        id: 4,
        image: item4,
        title: "Chicken Zinger Burger",
        price: 11.5,
        description: "A spicy chicken burger with crispy lettuce, tomatoes, and a zesty sauce.",          
    },
    { 
        id: 5,
        image: item5,
        title: "Tasty Salan",
        price: 9.0,
        description: "A flavorful salan made with tender meat and a blend of spices.",          
    },
    { 
        id: 6,
        image: item6,
        title: "Orange Juice",
        price: 3.5,
        description: "Freshly squeezed orange juice, perfect for a refreshing drink.",          
    },
    { 
        id: 7,
        image: item7,
        title: "Soft Drinks",
        price: 2.0,
        description: "A variety of soft drinks to quench your thirst.",          
    },
    { 
        id: 8,
        image: item8,
        title: "Refreshments Drinks",
        price: 2.5,
        description: "A selection of refreshing drinks to keep you cool.",          
    },
    { 
        id: 9,
        image: item9,
        title: "Almond Chocolate Dessert",
        price: 7.0,
        description: "A rich and creamy dessert made with almond chocolate, perfect for satisfying your sweet tooth.",          
    }
]

    return (
    <div className="menus">
        <h2>Our Menus</h2>
            <div className="sliderOrder" aria-label='menu'>

                {/* content to be rendered */}
                {
                listedItems.map((items, index)=>{
                // const found = itemsCart.find(c => c.id === items.id)
                const found = Array.isArray(itemsCart) ? itemsCart.find(c => c.id === items.id) : null
                const quantity = found?.quantity || 0

                        return (
                        <div key={index} className='tilesOrder'>
                            <img loading="lazy" src={items.image} alt={ `${items.title} not found`} />
                            <h3>{items.title}</h3>
                            <p>Cost: ${items.price.toFixed(2)}</p>
                            <div className="addToCart">
                                {/* before clicked */}
                                {                                
                                    quantity === 0 ? 
                                    <p style={{width:"100%"}} onClick={() => handleAddCart(items)}>Add to cart</p>
                                    :
                                    <div className='cart'>
                                    <button aria-label='add to cart' onClick={() => handleAddCart(items)}>+</button>
                                    <p>{quantity}</p>
                                    <button aria-label='remove from cart ' onClick={() => handleRemoveCart(items.id)}>-</button>
                                    </div>
                                }                               
                            </div>
                        </div> )
                        }) 
                }
                
            </div>
            <div className='order-btn'>
            <button onClick={handleShifting}>Confirm your order now!</button>
            </div>
    </div>
    )
}