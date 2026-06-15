import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, PhoneCall } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Programs', href: '#programs' },
  { name: 'Plans', href: '#plans' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check which section is in view
      const sections = navLinks.map(link => link.href.substring(1));
      let currentSection = 'home';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 90; // Balanced header offset
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
      scrolled 
        ? 'bg-luxury-black/70 backdrop-blur-xl py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]' 
        : 'bg-transparent py-6'
    }`}>
      {/* Sleek bottom border with responsive glow */}
      <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent transition-all duration-500 ${
        scrolled ? 'via-neon-green/20' : 'via-white/5'
      }`} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with interactive spin/glow */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }}
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <div className="w-11 h-11 bg-gradient-to-br from-neon-green to-neon-orange rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(57,255,20,0.25)] group-hover:shadow-[0_0_25px_rgba(57,255,20,0.5)] group-hover:scale-105 transition-all duration-500">
              <Dumbbell className="w-5.5 h-5.5 text-black transform group-hover:rotate-[135deg] transition-transform duration-700" />
            </div>
            <span className="font-display font-black text-xl lg:text-2xl tracking-widest uppercase text-white">
              IRON<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">PULSE</span>
            </span>
          </a>

          {/* Desktop Nav links with smooth gradient underlines */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  className={`relative font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 py-1.5 cursor-pointer ${
                    isActive ? 'text-white text-glow-green' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-neon-green to-neon-orange rounded-full transition-all duration-300 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full'
                  }`} />
                </a>
              );
            })}
          </div>

          {/* Header Button with Light Sweep and Hover scale */}
          <div className="hidden md:block">
            <a
              href="#plans"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#plans'); }}
              className="btn-sweep px-6 py-3 rounded-full bg-white/5 border border-neon-green/40 text-neon-green font-display text-xs font-bold tracking-widest uppercase hover:bg-neon-green hover:text-black hover:border-neon-green hover:shadow-neon-green-glow hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Get Membership
            </a>
          </div>

          {/* Mobile Hamburguer Toggler */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none cursor-pointer rounded-lg hover:bg-white/5"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-neon-orange" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-y-0 right-0 w-[300px] bg-luxury-dark/95 backdrop-blur-2xl border-l border-white/10 z-50 p-8 md:hidden shadow-2xl transition-all duration-500 ease-in-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-6 h-6 text-neon-green" />
            <span className="font-display font-black tracking-wider uppercase text-lg">
              IRON<span className="text-neon-green">PULSE</span>
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col space-y-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className={`text-lg font-display font-black tracking-widest uppercase transition-colors duration-300 cursor-pointer ${
                  isActive ? 'text-neon-green text-glow-green' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          
          {/* Mobile CTA */}
          <div className="pt-6 border-t border-white/5 space-y-4">
            <a
              href="#plans"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#plans'); }}
              className="flex items-center justify-center w-full py-4 rounded-xl bg-gradient-to-r from-neon-green to-neon-orange text-black font-display font-black tracking-widest uppercase shadow-lg shadow-neon-green/10 cursor-pointer"
            >
              Get Membership
            </a>
            
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center space-x-2 w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white font-display font-bold tracking-widest uppercase hover:bg-white/10 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-neon-orange" />
              <span>Call Reception</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
