

// Assets Images
import heroImage from '../Assets/dishPic.webp';

//Hero section
export default function HeroSection() {

const content = `
Lorem ipsum dolor sit amet. In doloremque consequatur vel veniam illo qui quas 
necessitatibus rem quia cupiditate eum sapiente rerum. Ad magnam dolorem et 
facere galisum sed iure maxime At laboriosam nostrum quo iusto dolorum. Rem 
quas saepe est harum`

    return(
        <main className="hero">
        {/* content */}
        <div aria-label='herosection' className="hero-content">
            <div id='hero-text'>
            <h1>Little Lemon Restaurant</h1>
            <span>Located in New York, America</span>
            </div>

            <p>{content}</p>
        </div>
        {/* image */}
        <img loading="lazy" src={heroImage} alt="Hero image not found" />
        </main>
    )
}