import React from 'react';
import { Dumbbell, Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Programs', href: '#programs' },
  { name: 'Plans', href: '#plans' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

function Footer() {
  const handleScrollTo = (href) => {
    const target = document.querySelector(href);
    if (target) {
      const navHeight = 90;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-luxury-black border-t border-white/5 pt-24 pb-10 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[700px] h-[150px] bg-neon-green/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          
          {/* Logo & Info description */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-neon-green to-neon-orange rounded-xl flex items-center justify-center shadow-lg">
                <Dumbbell className="w-4.5 h-4.5 text-black" />
              </div>
              <span className="font-display font-black text-xl tracking-widest uppercase text-white">
                IRON<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">PULSE</span>
              </span>
            </div>
            
            <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              Upgrade your routine and transform your physique at Bhopal's premium fitness destination in MP Nagar. Exceptional equipment and elite coaches await you.
            </p>
            
            {/* Social media icons with glow rings */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-neon-green hover:border-neon-green/30 hover:bg-neon-green/5 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-neon-orange hover:border-neon-orange/30 hover:bg-neon-orange/5 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-neon-green hover:border-neon-green/30 hover:bg-neon-green/5 flex items-center justify-center transition-all duration-300"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-4.5 h-4.5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-neon-orange hover:border-neon-orange/30 hover:bg-neon-orange/5 flex items-center justify-center transition-all duration-300"
                aria-label="Twitter Feed"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links list */}
          <div className="lg:col-span-3 space-y-6 md:ml-8">
            <h4 className="font-display font-black text-xs uppercase text-white tracking-widest">
              Quick Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleScrollTo(link.href); }}
                    className="text-gray-400 hover:text-neon-green text-xs sm:text-sm font-light transition-colors duration-200 cursor-pointer block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts info list */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="font-display font-black text-xs uppercase text-white tracking-widest">
              Club Contact Details
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm">
              <li className="flex items-start space-x-3.5">
                <MapPin className="w-4.5 h-4.5 text-neon-green shrink-0 mt-0.5" />
                <span className="text-gray-400 font-light leading-relaxed">
                  MP Nagar, Bhopal, Madhya Pradesh, India
                </span>
              </li>
              <li className="flex items-center space-x-3.5">
                <Phone className="w-4.5 h-4.5 text-neon-orange shrink-0" />
                <span className="text-gray-400 font-light">
                  +91 98765 43210
                </span>
              </li>
              <li className="flex items-center space-x-3.5">
                <Mail className="w-4.5 h-4.5 text-neon-green shrink-0" />
                <span className="text-gray-400 font-light">
                  ironpulsefitness@gmail.com
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator Divider */}
        <div className="h-[1px] bg-white/10 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-gray-500 text-[10px] sm:text-xs font-light tracking-wide">
            © {new Date().getFullYear()} Iron Pulse Fitness Club. All rights reserved.
          </p>
          <p className="text-gray-600 text-[9px] uppercase font-bold tracking-widest">
            Designed for high performance.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
