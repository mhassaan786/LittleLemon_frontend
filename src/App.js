// components
import Header from './Components/header';
import HeroSection from './Components/heroSection';
import Highlight from './Components/highlights';
import PopularDishes from './Components/mostPopular';
import About from './Components/about';
import Footer from './Components/footer';

// styles
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <Highlight />
      <PopularDishes />
      <About />
      <Footer />
    </div>
  );
}

export default App;
