import React, { useEffect, useState } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Facilities from './components/Facilities';
import Pricing from './components/Pricing';
import Transformation from './components/Transformation';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer from './components/Footer';


function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-element');
    elements.forEach((el) => observer.observe(el));

    // Force re-observation on dynamic changes
    const timer = setTimeout(() => {
      const updatedElements = document.querySelectorAll('.reveal-element');
      updatedElements.forEach((el) => observer.observe(el));
    }, 1000);

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      clearTimeout(timer);
    };
  }, []);

  // Handle scroll to top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen bg-luxury-black text-white font-sans selection:bg-neon-green selection:text-black">
      {/* Background ambient light effects */}
      <div className="absolute top-0 left-0 w-full h-[600px] ambient-glow-green pointer-events-none -z-10" />
      <div className="absolute top-[1200px] right-0 w-[500px] h-[500px] ambient-glow-orange pointer-events-none -z-10" />
      <div className="absolute top-[2800px] left-0 w-[500px] h-[500px] ambient-glow-green pointer-events-none -z-10" />
      <div className="absolute top-[4500px] right-0 w-[500px] h-[500px] ambient-glow-orange pointer-events-none -z-10" />
      
      {/* Core UI Sections */}
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Pricing />
      <Transformation />
      <Trainers />
      <Testimonials />
      <Gallery />
      <CTA />
      <Contact />
      <FAQ />
      <Footer />

      {/* Floating Action Buttons */}
      
      {/* Floating WhatsApp Widget */}
      <a
        href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20joining%20Iron%20Pulse%20Fitness%20Club."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute right-16 bg-glass-heavy px-3 py-1.5 rounded-lg border border-white/10 text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with Us
        </span>
      </a>

      {/* Scroll to Top Widget */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 bg-luxury-card border border-white/15 text-white rounded-full shadow-lg hover:border-neon-green/50 hover:text-neon-green transition-all duration-300 transform cursor-pointer ${
          showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-50 pointer-events-none'
        }`}
        aria-label="Scroll to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}

export default App;
