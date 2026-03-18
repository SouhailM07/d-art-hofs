import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import Categories from './components/Categories';
import ProductsShowcase from './components/ProductsShowcase';
import BeforeAfter from './components/BeforeAfter';
import Brands from './components/Brands';
import SpecialOffer from './components/SpecialOffer';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import { MessageCircle } from 'lucide-react';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <TrustSection />
        <Categories />
        <BeforeAfter />
        <ProductsShowcase />
        <SpecialOffer />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Conversion Overlays */}
      <FloatingCTA />
      
      {/* Sticky WhatsApp Button */}
      <a 
        href="https://wa.me/213562775827" 
        className="whatsapp-sticky" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}

export default App;
