import React from 'react';
import { UserCheck, Award, Flame, Zap, ShieldCheck } from 'lucide-react';

const coreValues = [
  {
    icon: UserCheck,
    title: 'Certified Elite Coaches',
    description: 'Work with the best. Our trainers hold international certifications in biomechanics and athletic nutrition.',
    color: 'text-neon-green border-neon-green/20 group-hover:bg-neon-green/10 group-hover:border-neon-green/40'
  },
  {
    icon: Award,
    title: 'Premium High-End Equipment',
    description: 'Train with biometrically optimized plate-loaded machines designed for smooth force vectors.',
    color: 'text-neon-orange border-neon-orange/20 group-hover:bg-neon-orange/10 group-hover:border-neon-orange/40'
  },
  {
    icon: Zap,
    title: 'Customized Workout Designs',
    description: 'Get dynamic programming aligned with your posture, past joint histories, and active targets.',
    color: 'text-neon-green border-neon-green/20 group-hover:bg-neon-green/10 group-hover:border-neon-green/40'
  },
  {
    icon: Flame,
    title: 'Weight Loss & Muscle Gain',
    description: 'Specialized functional sets engineered to drive lipolysis or accelerate myofibrillar hypertrophy.',
    color: 'text-neon-orange border-neon-orange/20 group-hover:bg-neon-orange/10 group-hover:border-neon-orange/40'
  }
];

function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-luxury-dark">
      {/* Background ambient lighting */}
      <div className="absolute top-[35%] left-[-15%] w-[450px] h-[450px] bg-neon-green/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Side: Premium Image Layout */}
          <div className="lg:col-span-5 relative group reveal-element">
            {/* Glowing borders behind image */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-neon-green to-neon-orange rounded-[28px] blur-md opacity-20 group-hover:opacity-35 transition duration-500" />
            
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[24px] bg-luxury-charcoal border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80" 
                alt="Personal training session at Iron Pulse Fitness Club" 
                className="w-full object-cover aspect-[4/5] object-center scale-100 group-hover:scale-[1.03] transition-transform duration-700"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
                }}
              />
              {/* Image Gradient Shade */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-70" />
              
              {/* Luxury Badge overlay on Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-luxury-card/90 backdrop-blur-md border border-white/10 rounded-2xl p-4.5 flex items-center space-x-3.5 shadow-2xl">
                <div className="p-2.5 bg-gradient-to-br from-neon-green to-neon-orange rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-widest text-white">Bhopal's Premium Gym</h4>
                  <p className="text-gray-400 text-[10px] uppercase font-bold tracking-wider mt-1">MP Nagar, Bhopal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Text & Value Propositions */}
          <div className="lg:col-span-7 space-y-10 reveal-element delay-200">
            <div className="space-y-5">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
                <span>WHO WE ARE</span>
              </div>
              
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-[1.05]">
                UPGRADE YOUR TRAINING.<br />
                REDEFINE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">LIMITS</span>.
              </h2>
              
              <p className="text-gray-300 font-light leading-relaxed text-sm sm:text-base">
                At **Iron Pulse Fitness Club**, we believe fitness is a premium lifestyle. We reject generic fitness templates and provide a scientific, highly-personalized approach to help you smash personal records, burn stubborn fat, and build core power in a luxury environment.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {coreValues.map((value, idx) => (
                <div 
                  key={idx} 
                  className="bg-glass/80 backdrop-blur-md border border-white/5 p-6 rounded-2xl hover:border-white/12 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-500 group"
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 transition-all duration-500 ${value.color}`}>
                    <value.icon className="w-5.5 h-5.5 transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h3 className="font-display font-black text-base uppercase text-white mb-2 tracking-wider">{value.title}</h3>
                  <p className="text-gray-400 text-xs font-light leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
