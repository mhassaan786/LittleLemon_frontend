

// Assets / Images
import { useEffect, useRef } from 'react';
import item1 from '../Assets/item1(cheesy burger).webp';
import item2 from '../Assets/item2(healthy pasta).webp';
import item3 from '../Assets/item3(fruity pizza).webp';
import item4 from '../Assets/item4(chicken zingerBurger).webp';
import item5 from '../Assets/item5(tasty salan).webp';
import item6 from '../Assets/item6(orange juice).webp';
import item7 from '../Assets/item7(soft drinks).webp';
import item8 from '../Assets/item8(refeshments drinks).webp';
import item9 from '../Assets/item9(Almond Chocalate dessert).webp';

//Highlights section
export default function Highlights() {

// ref to the scroll
const scrollRef = useRef(null);

const listedItems = [
    { 
        image: item1,
        title: "Cheesy Burger",
        price: "$12.9",
        description: "A delicious cheesy burger with a juicy patty, fresh lettuce, and a special sauce.", 
    },
    { 
        image: item2,
        title: "Healthy Pasta",
        price: "$10.5",
        description: "A wholesome pasta dish made with fresh vegetables and a light sauce.", 
    },
    { 
        image: item3,
        title: "Fruity Pizza",
        price: "$14.0",
        description: "A unique pizza topped with a variety of fresh fruits and a sweet glaze.", 
    },
    { 
        image: item4,
        title: "Chicken Zinger Burger",
        price: "$11.5",
        description: "A spicy chicken burger with crispy lettuce, tomatoes, and a zesty sauce.", 
    },
    { 
        image: item5,
        title: "Tasty Salan",
        price: "$9.0",
        description: "A flavorful salan made with tender meat and a blend of spices.", 
    },
    { 
        image: item6,
        title: "Orange Juice",
        price: "$3.5",
        description: "Freshly squeezed orange juice, perfect for a refreshing drink.", 
    },
    { 
        image: item7,
        title: "Soft Drinks",
        price: "$2.0",
        description: "A variety of soft drinks to quench your thirst.", 
    },
    { 
        image: item8,
        title: "Refreshments Drinks",
        price: "$2.5",
        description: "A selection of refreshing drinks to keep you cool.", 
    },
    { 
        image: item9,
        title: "Almond Chocolate Dessert",
        price: "$7.0",
        description: "A rich and creamy dessert made with almond chocolate, perfect for satisfying your sweet tooth.", 
    }
]

// scrolling behavior
useEffect(()=>{
const slider = scrollRef.current;
    let scrollAmount = 0;
    const scrollStep = 300;
    const interval = setInterval(()=>{
        if(!interval) return ;
        
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollAmount >= maxScroll){
            scrollAmount = 0; //reset to the initial
        }else {
            scrollAmount += scrollStep; //increment the scroll amount
        }

slider.scrollTo({
    left: scrollAmount,
    behavior: 'smooth'
})

    }, 2500)

    return () => clearInterval(interval)
}, [])

    return(
        <section className="highlights" id='menu'>
        <h2>What's Special inside?</h2>
        <div className="slider" ref={scrollRef} aria-label='items'>
            {
                listedItems.map((item, index)=>(
                    <div className='tiles' key={index}>
                        <img loading="lazy" src={item.image} alt={`item-${index}`} />
                        <h3>{item.title}</h3>
                        <p>Price: {item.price}</p>
                        <p>{item.description}</p>
                    </div>
                ))
            }
        </div>
        </section>
    )
}