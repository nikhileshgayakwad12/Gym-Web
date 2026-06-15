import React, { useState, useEffect } from 'react';
import { Play, Calendar, ShieldCheck, ChevronRight, Activity } from 'lucide-react';

const statsData = [
  { value: 500, suffix: '+', label: 'Active Members' },
  { value: 12, suffix: '+', label: 'Certified Trainers' },
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 1000, suffix: '+', label: 'Transformations' },
];

function StatCounter({ end, suffix, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const endVal = parseInt(end, 10);
    const increment = Math.ceil(endVal / (duration / 16));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= endVal) {
        setCount(endVal);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="bg-glass/80 backdrop-blur-md border border-white/5 rounded-3xl p-6 text-center hover:border-neon-green/30 hover:shadow-[0_15px_30px_rgba(57,255,20,0.05)] transition-all duration-500 transform hover:-translate-y-2 group">
      <div className="font-display font-black text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-white to-neon-orange tracking-tighter group-hover:scale-105 transition-transform duration-500">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-[10px] lg:text-xs font-bold uppercase mt-3 tracking-widest leading-relaxed">
        {label}
      </div>
    </div>
  );
}

function Hero() {
  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      const navHeight = 90;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Background Image with Dark Vignette */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-20 scale-105 bg-luxury-black"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-luxury-black/45 -z-10" />

      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-neon-green/8 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-neon-orange/8 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col justify-between h-full relative z-10">
        
        {/* Main Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-9 space-y-8 text-left reveal-element active">
            
            {/* Floating Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4.5 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green hover:border-neon-green/30 hover:bg-neon-green/5 transition-all duration-300 transform hover:-translate-y-0.5 animate-float-slow shadow-[0_5px_15px_rgba(57,255,20,0.05)]">
              <Activity className="w-3.5 h-3.5 text-neon-green animate-pulse" />
              <span> Bhopal's Ultimate Luxury Gym</span>
            </div>

            {/* Title / Bold Headings */}
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] uppercase">
              Transform Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-lime-300 to-neon-green text-glow-green">Body</span>. <br />
              Upgrade Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-orange via-amber-400 to-neon-orange text-glow-orange">Lifestyle</span>.
            </h1>

            {/* Subtext */}
            <p className="max-w-2xl text-gray-300 text-sm sm:text-base md:text-lg font-light leading-relaxed">
              Step into Bhopal's most exclusive fitness club. Located in MP Nagar, we combine premium equipment, elite coaches, and custom workout plans to redefine your training expectations.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => handleScrollTo('#plans')}
                className="btn-sweep px-8 py-4.5 bg-gradient-to-r from-neon-green to-lime-500 text-black font-display font-black uppercase tracking-widest text-xs rounded-xl shadow-[0_4px_30px_rgba(57,255,20,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                Join Now
              </button>
              
              <button
                onClick={() => handleScrollTo('#contact')}
                className="px-8 py-4.5 bg-white/5 border border-white/10 text-white font-display font-black uppercase tracking-widest text-xs rounded-xl hover:bg-white/10 hover:border-neon-orange/50 hover:text-neon-orange transition-all duration-300 flex items-center space-x-2 group cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-neon-orange group-hover:rotate-12 transition-transform" />
                <span>Book Free Trial</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-20 md:mt-28 reveal-element active delay-200">
          {statsData.map((stat, index) => (
            <StatCounter 
              key={index}
              end={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
