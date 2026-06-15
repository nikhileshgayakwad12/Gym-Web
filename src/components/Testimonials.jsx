import React from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';

const testimonialsList = [
  {
    name: 'Aditya Vardhan',
    role: 'Strength Training Member',
    initials: 'AV',
    gradient: 'from-neon-green to-emerald-500',
    stars: 5,
    quote: "Iron Pulse completely changed my perspective on fitness. The equipment is absolute world-class, and having coaches like Rahul check my posture has saved me from injury. The luxury atmosphere keeps me motivated every day!"
  },
  {
    name: 'Sneha Gupta',
    role: 'Weight Loss Member',
    initials: 'SG',
    gradient: 'from-neon-orange to-red-500',
    stars: 5,
    quote: "I joined the 3-month weight loss program under Priya's guidance. The results are unbelievable. The meal plans are scientific, custom-tailored to my daily work hours, and very easy to sustain."
  },
  {
    name: 'Rajesh Patel',
    role: 'Premium Member',
    initials: 'RP',
    gradient: 'from-amber-400 to-neon-orange',
    stars: 5,
    quote: "The standard membership plan is the best fitness decision I have ever made. The facilities are extremely clean, trainers are highly supportive, and the member circle here is very professional."
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden bg-luxury-dark">
      {/* Background decoration orb */}
      <div className="absolute top-[25%] right-[-10%] w-[400px] h-[400px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <MessageSquare className="w-4.5 h-4.5 text-neon-green" />
            <span>MEMBER REVIEWS</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            TRUSTED BY ELITE <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">ATHLETES</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Read direct coaching feedbacks from our fitness community in Bhopal.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto reveal-element delay-200">
          {testimonialsList.map((test, index) => (
            <div
              key={index}
              className="bg-glass/85 border border-white/5 p-8 rounded-[32px] relative hover:border-white/12 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 pointer-events-none transition-colors duration-500 group-hover:text-white/10" />

              <div>
                {/* Star rating alignment */}
                <div className="flex items-center space-x-1.5 mb-6">
                  {[...Array(test.stars)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-neon-orange text-neon-orange" />
                  ))}
                </div>

                {/* Quote details */}
                <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed italic mb-8 relative z-10">
                  "{test.quote}"
                </p>
              </div>

              {/* Member profile details */}
              <div className="flex items-center space-x-4 border-t border-white/10 pt-6 mt-auto">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${test.gradient} p-0.5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500`}>
                  <div className="w-full h-full bg-luxury-dark rounded-full flex items-center justify-center">
                    <span className="font-display font-black text-xs text-white tracking-widest">{test.initials}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-black text-sm sm:text-base text-white tracking-wide">{test.name}</h4>
                  <p className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest mt-1">{test.role}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
