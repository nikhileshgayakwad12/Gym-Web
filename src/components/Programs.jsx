import React from 'react';
import { Dumbbell, Flame, Users, Heart, Zap, Apple, ArrowRight } from 'lucide-react';

const programsList = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build robust muscle mass and elevate your physical ceiling using heavy compound moves and progressive overload.',
    badge: 'Power',
    accentColor: 'hover:border-neon-green/30 group-hover:text-neon-green',
    iconBg: 'bg-neon-green/10 text-neon-green border-neon-green/10',
    glowColor: 'bg-neon-green/5'
  },
  {
    icon: Flame,
    title: 'Weight Loss',
    description: 'Fat melting regimes tailored to burn calories, elevate metabolic rates, and shape lean muscle aesthetics.',
    badge: 'Burn',
    accentColor: 'hover:border-neon-orange/30 group-hover:text-neon-orange',
    iconBg: 'bg-neon-orange/10 text-neon-orange border-neon-orange/10',
    glowColor: 'bg-neon-orange/5'
  },
  {
    icon: Users,
    title: 'Personal Training',
    description: 'Get undivided attention from elite certified coaches. Tailored execution checks, and weekly goal audits.',
    badge: '1-on-1',
    accentColor: 'hover:border-neon-green/30 group-hover:text-neon-green',
    iconBg: 'bg-neon-green/10 text-neon-green border-neon-green/10',
    glowColor: 'bg-neon-green/5'
  },
  {
    icon: Heart,
    title: 'Cardio HIIT',
    description: 'Condition your lungs and heart with athletic circuits, high-intensity intervals, and running metrics.',
    badge: 'Endure',
    accentColor: 'hover:border-neon-orange/30 group-hover:text-neon-orange',
    iconBg: 'bg-neon-orange/10 text-neon-orange border-neon-orange/10',
    glowColor: 'bg-neon-orange/5'
  },
  {
    icon: Zap,
    title: 'Functional Training',
    description: 'Develop dynamic, real-world utility strength, agility, speed, and overall structural flexibility.',
    badge: 'Agility',
    accentColor: 'hover:border-neon-green/30 group-hover:text-neon-green',
    iconBg: 'bg-neon-green/10 text-neon-green border-neon-green/10',
    glowColor: 'bg-neon-green/5'
  },
  {
    icon: Apple,
    title: 'Diet & Nutrition',
    description: 'Custom meal charts created by in-house nutrition specialists aligned directly with your active calorie goals.',
    badge: 'Nutrition',
    accentColor: 'hover:border-neon-orange/30 group-hover:text-neon-orange',
    iconBg: 'bg-neon-orange/10 text-neon-orange border-neon-orange/10',
    glowColor: 'bg-neon-orange/5'
  }
];

function Programs() {
  const handleScrollToContact = () => {
    const target = document.querySelector('#contact');
    if (target) {
      const navHeight = 90;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="programs" className="py-32 relative overflow-hidden bg-luxury-black">
      {/* Background radial lighting */}
      <div className="absolute top-[40%] right-[-15%] w-[450px] h-[450px] bg-neon-orange/5 rounded-full blur-[130px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-orange animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-orange" />
            <span>ELITE PROGRAMS</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            Coaching Aligned for <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">Elite Results</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Choose a path that matches your ambition. Our targeted workout configurations deliver visible, athletic results.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-element delay-200">
          {programsList.map((program, index) => (
            <div
              key={index}
              className={`group bg-glass/85 border border-white/5 p-8 rounded-[24px] transition-all duration-500 hover:-translate-y-3 hover:bg-luxury-card/90 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden min-h-[350px] ${program.accentColor}`}
            >
              {/* Internal glow spot */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl transition-all duration-500 group-hover:scale-150 ${program.glowColor}`} />

              <div>
                {/* Header elements inside card */}
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-500 group-hover:scale-105 ${program.iconBg}`}>
                    <program.icon className="w-5.5 h-5.5" />
                  </div>
                  <span className="text-[9px] font-extrabold uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 text-gray-400 group-hover:border-white/10 transition-colors">
                    {program.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display font-black text-lg sm:text-xl text-white mb-3 tracking-wider relative z-10">
                  {program.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-6 relative z-10">
                  {program.description}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleScrollToContact}
                className="inline-flex items-center space-x-2 text-xs font-black tracking-widest uppercase text-white hover:text-neon-green transition-colors duration-300 group/btn mt-auto relative z-10 cursor-pointer"
              >
                <span>Book Free Session</span>
                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Programs;
