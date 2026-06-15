import React from 'react';
import { Dumbbell, Sparkles, Clock, Compass, BookOpen, Key, Users } from 'lucide-react';

const facilitiesList = [
  {
    icon: Dumbbell,
    title: 'Elite Modern Machines',
    description: 'Biometrically optimized plate-loaded machines and heavy lifting racks designed for smooth resistance profiles and safe loading vectors.',
    size: 'lg:col-span-2',
    accentColor: 'hover:border-neon-green/30 hover:shadow-[0_15px_30px_rgba(57,255,20,0.03)]',
    iconBg: 'group-hover:text-neon-green group-hover:border-neon-green/30 group-hover:bg-neon-green/5'
  },
  {
    icon: Compass,
    title: 'Cardio Zone',
    description: 'Equipped with self-powered curved treadmills, commercial stairmasters, and cross-trainers.',
    size: 'lg:col-span-1',
    accentColor: 'hover:border-neon-orange/30 hover:shadow-[0_15px_30px_rgba(255,95,31,0.03)]',
    iconBg: 'group-hover:text-neon-orange group-hover:border-neon-orange/30 group-hover:bg-neon-orange/5'
  },
  {
    icon: Key,
    title: 'Luxury Locker Facilities',
    description: 'RFID-enabled premium personal lockers, changing rooms, steam baths, and luxury toiletries.',
    size: 'lg:col-span-1',
    accentColor: 'hover:border-neon-orange/30 hover:shadow-[0_15px_30px_rgba(255,95,31,0.03)]',
    iconBg: 'group-hover:text-neon-orange group-hover:border-neon-orange/30 group-hover:bg-neon-orange/5'
  },
  {
    icon: Users,
    title: 'Always-On Floor Support',
    description: 'Certified coaches are always present on the floor. Get immediate posture correction, spotters, and form tips anytime you lift without paying extra.',
    size: 'lg:col-span-1',
    accentColor: 'hover:border-neon-green/30 hover:shadow-[0_20px_40px_rgba(57,255,20,0.03)]',
    iconBg: 'group-hover:text-neon-green group-hover:border-neon-green/30 group-hover:bg-neon-green/5'
  },
  {
    icon: Sparkles,
    title: 'Hypoallergenic Clean Space',
    description: 'Continuous fresh air HEPA filtration systems and hourly equipment sanitization routines.',
    size: 'lg:col-span-1',
    accentColor: 'hover:border-neon-green/30 hover:shadow-[0_15px_30px_rgba(57,255,20,0.03)]',
    iconBg: 'group-hover:text-neon-green group-hover:border-neon-green/30 group-hover:bg-neon-green/5'
  },
  {
    icon: Clock,
    title: 'Flexible Elite Timing',
    description: 'Open from 5:30 AM to 10:30 PM (Mon-Sat). Fits perfectly around late shifts or early morning routines.',
    size: 'lg:col-span-1',
    accentColor: 'hover:border-neon-orange/30 hover:shadow-[0_15px_30px_rgba(255,95,31,0.03)]',
    iconBg: 'group-hover:text-neon-orange group-hover:border-neon-orange/30 group-hover:bg-neon-orange/5'
  },
  {
    icon: BookOpen,
    title: 'Beginner-Friendly Onboarding',
    description: 'New to lifting? Get a complimentary 3-day basic routine walkthrough, machine tutorials, and gym safety guidelines to start your journey with absolute confidence.',
    size: 'lg:col-span-2',
    accentColor: 'hover:border-neon-green/30 hover:shadow-[0_15px_30px_rgba(57,255,20,0.03)]',
    iconBg: 'group-hover:text-neon-green group-hover:border-neon-green/30 group-hover:bg-neon-green/5'
  }
];

function Facilities() {
  return (
    <section id="facilities" className="py-32 relative overflow-hidden bg-luxury-dark">
      {/* Background ambient lighting */}
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-neon-green/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 reveal-element">
          <div className="space-y-5 max-w-2xl text-left">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
              <span>FACILITIES & AMENITIES</span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
              WORLD-CLASS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">INFRASTRUCTURE</span>
            </h2>
            
            <p className="text-gray-400 font-light text-sm sm:text-base">
              We provide an uncompromising training atmosphere. Every detail from the air we filter to the machines we import is optimized for high performance.
            </p>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr reveal-element delay-200">
          {facilitiesList.map((facility, index) => (
            <div
              key={index}
              className={`bg-glass/80 backdrop-blur-md border border-white/5 p-8 rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:bg-luxury-card/75 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between group ${facility.size} ${facility.accentColor}`}
            >
              <div className="space-y-8">
                {/* Icon box with glowing style */}
                <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-500 ${facility.iconBg}`}>
                  <facility.icon className="w-5.5 h-5.5 transition-transform duration-500 group-hover:scale-105" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-display font-black text-base sm:text-lg text-white tracking-wider">
                    {facility.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Facilities;
