

// dishes
import item1 from '../Assets/item1(cheesy burger).webp';
import item4 from '../Assets/item4(chicken zingerBurger).webp';
import item5 from '../Assets/item5(tasty salan).webp';
import dishPic from '../Assets/dishPic.webp';
import item9 from '../Assets/item9(Almond Chocalate dessert).webp';

//About section
export default function About() {

const AboutContent = "Lorem ipsum dolor sit amet. Ea eligendi libero et quod consequatur aut ipsa eius a possimus tenetur eos debitis voluptates. In odit placeat vel excepturi omnis vel galisum velit et odit exercitationem sit mollitia neque id molestiae molestias hic dolorem omnis! Quo ipsa dolores aut"

const Images = [item1, item4, item5, dishPic, item9]

    return(
        <div className="about" id='about'>
            <h2>About Us</h2>
            <p>{AboutContent}</p>
            {/* images */}
            <div tabIndex="0" className="dishesSuper">
                {
                    Images.map((image, index)=>(
                        <img loading="lazy" key={index} src={image} alt={ `${image} not found`}/>
                    ))
                }
            </div>
        </div>
    )
}