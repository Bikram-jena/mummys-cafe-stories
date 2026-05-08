import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Offers from './components/Offers';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <WhyUs />
      <Offers />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingButtons />
    </>
  );
}
