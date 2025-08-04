

// dishOwner
import dishOwner from '../Assets/dishOwner.webp';

//Footer
export default function Footer() {

const Address = "Lorem ipsum dolor sit amet. Ea eligendi libero et quod consequatur aut ipsa eius a possimus tenetur eos debitis voluptates. In odit placeat vel excepturi omnis vel galisum velit et odit exercitationem sit mollitia neque id molestiae molestias hic dolorem omnis! Quo ipsa dolores aut"


    return(
        <footer>
        {/* images */}
        <img loading="lazy" src={dishOwner} alt="Dishowner Not Found" />
        {/* social links */}
        <div aria-hidden="true" className='social-links'>
            <h3>Social Links</h3>
            <ul>
                <li>facebook_link</li>
                <li>instagram_link</li>
                <li>what'sApp_number</li>
                <li>telegram_channel</li>
                <li>youtube_channel</li>
            </ul>
        </div>
        {/* Address */}
        <div className='address'>
            <h3>Address</h3>
            <p>{Address}</p>
        </div>
        </footer>
    )
}