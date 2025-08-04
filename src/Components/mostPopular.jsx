
// Images Assets
import dishOne from '../Assets/dish1(ostrich_egg).webp';
import dishTwo from '../Assets/dish2(meaty_meal).webp';
import dishThree from '../Assets/dish3(special healthy breakfast).webp';

//Dishes Table
export default function PopularDishes() {

const dishes = [
    {
        image: dishOne,
        name: "Ostrich Egg",
        ratings: "4.5"
    },
    {
        image: dishTwo,
        name: "Meaty Meal",
        ratings: "4.2"
    },
    {
        image: dishThree,
        name: "Special Healthy Breakfast",
        ratings: "4.8"
    }
]

    return(
        <article className="dishes">
            <h2>Popular Dishes</h2>
            {/* marble */}
            <div className="marble" aria-hidden="true">
                {/* rendered list */}
                {
                    dishes.map((dish, index)=>(
                        <div key={index}>
                        <img loading="lazy" src={dish.image} alt="ImageOne not found" />
                        <p><b>{dish.name}</b><br />{dish.ratings} / 5</p>
                        </div>
                    ))
                }
            </div>
        </article>
    )
}