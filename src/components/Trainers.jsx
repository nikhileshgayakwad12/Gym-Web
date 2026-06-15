import React from 'react';
import { Instagram, Twitter, Linkedin, Award } from 'lucide-react';

const trainersList = [
  {
    name: 'Rahul Sharma',
    role: 'Strength & Hypertrophy Coach',
    experience: '6+ Years Experience',
    specialty: 'Strength Training',
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?auto=format&fit=crop&w=600&q=80',
    instagram: '#',
    twitter: '#',
    linkedin: '#'
  },
  {
    name: 'Priya Verma',
    role: 'Fat Loss & Conditioning Specialist',
    experience: '5+ Years Experience',
    specialty: 'Weight Loss & Cardio',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80',
    instagram: '#',
    twitter: '#',
    linkedin: '#'
  },
  {
    name: 'Aman Patel',
    role: 'Elite Athletic Programmer',
    experience: '7+ Years Experience',
    specialty: 'Personal Training',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
    instagram: '#',
    twitter: '#',
    linkedin: '#'
  }
];

function Trainers() {
  return (
    <section id="trainers" className="py-32 relative overflow-hidden bg-luxury-black">
      {/* Background ambient lighting */}
      <div className="absolute top-[30%] left-[-15%] w-[450px] h-[450px] bg-neon-orange/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-orange animate-pulse">
            <Award className="w-4 h-4 text-neon-orange" />
            <span>ELITE COACHES</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            MEET OUR CERTIFIED <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">LEADERS</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Our coaches are certified specialists committed to mapping your physical progression with biological precision.
          </p>
        </div>

        {/* Trainers Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto reveal-element delay-200">
          {trainersList.map((trainer, index) => (
            <div
              key={index}
              className="group bg-glass/85 border border-white/5 rounded-[32px] overflow-hidden hover:border-white/15 hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)] hover:-translate-y-2.5 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Showcase Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-luxury-charcoal">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top scale-100 group-hover:scale-[1.03] transition-transform duration-700"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
                
                {/* Dark Vignette Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/35 to-transparent opacity-95" />

                {/* Specialty Badge with gradient */}
                <span className="absolute top-4 left-4 text-[9px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-neon-green to-neon-orange text-black px-3.5 py-1.5 rounded-full shadow-[0_5px_15px_rgba(57,255,20,0.2)]">
                  {trainer.specialty}
                </span>

                {/* Social icons revealed on hover */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out z-20">
                  <a
                    href={trainer.instagram}
                    className="w-10 h-10 bg-luxury-dark/95 border border-white/10 hover:border-neon-green hover:text-neon-green rounded-full flex items-center justify-center text-white transition-all duration-300"
                    aria-label={`${trainer.name} Instagram`}
                  >
                    <Instagram className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={trainer.twitter}
                    className="w-10 h-10 bg-luxury-dark/95 border border-white/10 hover:border-neon-orange hover:text-neon-orange rounded-full flex items-center justify-center text-white transition-all duration-300"
                    aria-label={`${trainer.name} Twitter`}
                  >
                    <Twitter className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={trainer.linkedin}
                    className="w-10 h-10 bg-luxury-dark/95 border border-white/10 hover:border-neon-green hover:text-neon-green rounded-full flex items-center justify-center text-white transition-all duration-300"
                    aria-label={`${trainer.name} LinkedIn`}
                  >
                    <Linkedin className="w-4.5 h-4.5" />
                  </a>
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 text-center space-y-2.5 bg-luxury-card/30 border-t border-white/5">
                <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-wide group-hover:text-neon-green transition-colors duration-300">
                  {trainer.name}
                </h3>
                <p className="text-neon-orange text-[11px] font-extrabold uppercase tracking-widest">
                  {trainer.role}
                </p>
                <div className="h-[1px] bg-white/10 w-12 mx-auto my-3" />
                <p className="text-gray-400 text-xs font-light tracking-wide">
                  {trainer.experience}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Trainers;
