import React from 'react';
import { MessageCircle, Calendar, Sparkles } from 'lucide-react';

function CTA() {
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
    <section className="py-20 relative overflow-hidden bg-luxury-black">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-neon-green to-neon-orange opacity-10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="bg-glass-heavy border border-white/10 rounded-[32px] p-8 md:p-20 text-center space-y-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)] relative">
          
          {/* Subtle neon gradient bar at top */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-green via-neon-orange to-neon-green rounded-t-[32px]" />

          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <Sparkles className="w-4 h-4 text-neon-green animate-pulse" />
            <span>JOIN IRON PULSE TODAY</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter max-w-2xl mx-auto leading-[1.05]">
            READY TO START YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green via-white to-neon-orange">FITNESS JOURNEY?</span>
          </h2>

          <p className="text-gray-300 font-light text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Don't delay your training goals any longer. Claim your complimentary trial workout pass or chat with us on WhatsApp for any questions about timings, amenities, or customized training plans.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
            {/* Scroll Button */}
            <button
              onClick={handleScrollToContact}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-neon-green to-lime-500 hover:shadow-neon-green-glow text-black font-display font-black uppercase tracking-widest text-[11px] rounded-xl transition-all duration-300 btn-sweep cursor-pointer flex items-center justify-center space-x-2 shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free Trial</span>
            </button>

            {/* WhatsApp Link */}
            <a
              href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20booking%20a%20free%20trial%20at%20Iron%20Pulse%20Fitness%20Club."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20ba56] hover:shadow-[0_4px_20px_rgba(37,211,102,0.3)] text-white font-display font-black uppercase tracking-widest text-[11px] rounded-xl transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CTA;
