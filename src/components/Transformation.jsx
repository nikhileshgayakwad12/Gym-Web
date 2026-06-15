import React, { useState, useRef, useEffect } from 'react';
import { Award, Zap, TrendingUp, Sparkles, MoveLeft, MoveRight } from 'lucide-react';

const achievementCards = [
  {
    icon: TrendingUp,
    value: '2,500+ kg',
    label: 'Total Fat Burned',
    desc: 'Cumulative body fat shed by our members through targeted cardio and nutrition designs.'
  },
  {
    icon: Zap,
    value: '1,200+ kg',
    label: 'Lean Muscle Built',
    desc: 'Active muscle mass gained by our strength training and hypertrophy members.'
  },
  {
    icon: Award,
    value: '94%',
    label: 'Retention Rate',
    desc: 'Members who continue training with us beyond their initial 3-month schedule.'
  }
];

function Transformation() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section id="transformations" className="py-32 relative overflow-hidden bg-luxury-dark">
      {/* Background decoration orbs */}
      <div className="absolute top-[35%] right-[-10%] w-[400px] h-[400px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <Sparkles className="w-4 h-4 text-neon-green" />
            <span>REAL RESULTS</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            TRANSFORMATION SHOWCASE
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Witness the physical proof of consistency and expert coaching. Drag the center slider to reveal the progress.
          </p>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Before/After Slider */}
          <div className="lg:col-span-6 space-y-6 reveal-element">
            <div className="text-center md:text-left space-y-2">
              <h3 className="font-display font-black text-xl sm:text-2xl uppercase text-white tracking-wider">
                Drag to Compare
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                Vikram's 6-month body recomposition transformation (Lost 18kg fat, built dense lean muscle).
              </p>
            </div>

            {/* Slider Container with absolute overlays and clipPath */}
            <div
              ref={containerRef}
              className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden select-none cursor-ew-resize border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] bg-luxury-charcoal"
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* Before Image (Shows in full width at bottom) */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80"
                  alt="Before Transformation"
                  className="w-full h-full object-cover filter grayscale contrast-75 brightness-75 blur-[2px] scale-95"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
                <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/5 text-[9px] font-extrabold uppercase tracking-widest text-red-500">
                  Before (Body Fat 28%)
                </div>
              </div>

              {/* After Image (Clipped overlay on top) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80"
                  alt="After Transformation"
                  className="w-full h-full object-cover"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
                  }}
                />
                <div className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-neon-green/30 text-[9px] font-extrabold uppercase tracking-widest text-neon-green shadow-neon-green-glow">
                  After (Body Fat 12%)
                </div>
              </div>

              {/* Slider Handle Line */}
              <div
                className="absolute inset-y-0 w-[2px] bg-gradient-to-b from-neon-green via-white to-neon-orange transition-colors pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag Circle Handle with glowing icon */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-luxury-dark/90 border border-white/15 rounded-full flex items-center justify-center shadow-2xl text-neon-green shadow-[0_0_20px_rgba(57,255,20,0.2)]">
                  <div className="flex items-center space-x-0.5 text-xs font-bold">
                    <MoveLeft className="w-3.5 h-3.5 animate-pulse text-neon-green" />
                    <MoveRight className="w-3.5 h-3.5 animate-pulse text-neon-orange" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Metrics Grid */}
          <div className="lg:col-span-6 space-y-8 reveal-element delay-200">
            <div className="space-y-4">
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-white tracking-tight">
                WE DELIVER WHAT WE PROMISE
              </h3>
              <p className="text-gray-300 font-light leading-relaxed text-sm sm:text-base">
                Behind every number is a dedicated member who pushed through early mornings and demanding sets. Our results speak louder than any slogan.
              </p>
            </div>

            {/* Metrics cards */}
            <div className="space-y-5">
              {achievementCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-glass/80 backdrop-blur-md border border-white/5 p-6 rounded-2xl flex items-center space-x-5 hover:border-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-neon-green/10 flex items-center justify-center text-neon-green shrink-0">
                    <card.icon className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <div className="flex items-baseline space-x-2.5">
                      <span className="font-display font-black text-xl text-white tracking-wider">{card.value}</span>
                      <span className="text-[10px] font-extrabold text-neon-green uppercase tracking-widest">{card.label}</span>
                    </div>
                    <p className="text-gray-400 text-xs font-light mt-1.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Transformation;
