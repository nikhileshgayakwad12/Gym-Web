import React from 'react';
import { Check, X, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Basic Plan',
    price: '1,499',
    duration: 'Month',
    badge: 'Starter',
    tagline: 'Perfect for independent lifters looking for quality equipment.',
    features: [
      { text: 'Full Access to Strength Floor', included: true },
      { text: 'Standard Cardio Zone Access', included: true },
      { text: 'Basic Locker & Shower Access', included: true },
      { text: 'General Trainer Support', included: true },
      { text: 'Customized Workout Designs', included: false },
      { text: 'Diet & Nutrition Guidance', included: false },
      { text: 'Personal Coaching Sessions', included: false },
      { text: 'VIP Locker & Steam Room', included: false }
    ],
    popular: false,
    btnText: 'Start Basic Train',
    accent: 'border-white/5 hover:border-neon-green/30 hover:scale-[1.02] hover:bg-luxury-card/50'
  },
  {
    name: 'Standard Plan',
    price: '3,999',
    duration: '3 Months',
    badge: 'Most Popular',
    tagline: 'Our best-value plan for solid lifestyle transformation.',
    features: [
      { text: 'Full Access to Strength Floor', included: true },
      { text: 'Standard Cardio Zone Access', included: true },
      { text: 'Basic Locker & Shower Access', included: true },
      { text: 'General Trainer Support', included: true },
      { text: 'Customized Workout Designs', included: true },
      { text: 'Diet & Nutrition Guidance', included: true },
      { text: '2 Personal Coaching Sessions', included: true },
      { text: 'VIP Locker & Steam Room', included: false }
    ],
    popular: true,
    btnText: 'Claim Standard Pass',
    accent: 'border-neon-orange bg-luxury-card/90 shadow-[0_20px_50px_rgba(255,95,31,0.15)] relative lg:-translate-y-6 lg:scale-[1.03] z-10'
  },
  {
    name: 'Premium Plan',
    price: '9,999',
    duration: '6 Months',
    badge: 'VIP Elite',
    tagline: 'Unrestricted access, personal coaching, and VIP treatment.',
    features: [
      { text: 'Full Access to Strength Floor', included: true },
      { text: 'Standard Cardio Zone Access', included: true },
      { text: 'Basic Locker & Shower Access', included: true },
      { text: 'General Trainer Support', included: true },
      { text: 'Customized Workout Designs', included: true },
      { text: 'Diet & Nutrition Guidance', included: true },
      { text: '6 Personal Coaching Sessions', included: true },
      { text: 'VIP Locker & Steam Room Access', included: true }
    ],
    popular: false,
    btnText: 'Join VIP Tier',
    accent: 'border-white/5 hover:border-neon-green/30 hover:scale-[1.02] hover:bg-luxury-card/50'
  }
];

function Pricing() {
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
    <section id="plans" className="py-32 relative overflow-hidden bg-luxury-black">
      {/* Background radial glows */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] bg-neon-green/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[450px] h-[450px] bg-neon-orange/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <Sparkles className="w-4 h-4 text-neon-green" />
            <span>MEMBERSHIP RATES</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            CHOOSE YOUR LEVEL OF <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">POWER</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Transparent pricing, zero hidden fees, and flexible tiers structured to match your long-term athletic goals.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto reveal-element delay-200">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-glass/80 backdrop-blur-md border rounded-[32px] p-8 md:p-10 flex flex-col justify-between transition-all duration-500 ${plan.accent}`}
            >
              {/* Most Popular Tag */}
              {plan.popular && (
                <div className="absolute -top-4.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-neon-orange to-amber-500 text-black font-display font-black text-[9px] tracking-widest uppercase px-5 py-2 rounded-full shadow-[0_5px_15px_rgba(255,95,31,0.25)] animate-pulse border border-neon-orange/20">
                  Most Popular
                </div>
              )}

              {/* Card Header & Content */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className={`text-[9px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-lg border ${
                    plan.popular 
                      ? 'bg-neon-orange/10 text-neon-orange border-neon-orange/25' 
                      : 'bg-white/5 text-gray-400 border-white/5'
                  }`}>
                    {plan.badge}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl text-white tracking-wide">{plan.name}</h3>
                <p className="text-gray-400 text-xs mt-3 font-light leading-relaxed min-h-[40px]">{plan.tagline}</p>
                
                {/* Pricing display */}
                <div className="my-8 flex items-baseline">
                  <span className="font-display text-gray-500 font-bold text-2xl">₹</span>
                  <span className="font-display text-5xl sm:text-6xl font-black tracking-tighter text-white">{plan.price}</span>
                  <span className="text-gray-400 text-xs sm:text-sm ml-2.5 font-light">/ {plan.duration}</span>
                </div>

                {/* Divider Line */}
                <div className="h-[1px] bg-white/10 my-8" />

                {/* Feature checklist */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs sm:text-sm">
                      {feature.included ? (
                        <Check className={`w-5 h-5 shrink-0 mr-3.5 ${
                          plan.popular ? 'text-neon-orange' : 'text-neon-green'
                        }`} />
                      ) : (
                        <X className="w-5 h-5 text-gray-600 shrink-0 mr-3.5" />
                      )}
                      <span className={`${feature.included ? 'text-gray-200' : 'text-gray-600 line-through font-light'}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button with sweep and scaling */}
              <button
                onClick={handleScrollToContact}
                className={`w-full py-4.5 rounded-xl font-display font-black text-[10px] tracking-widest uppercase transition-all duration-300 btn-sweep cursor-pointer ${
                  plan.popular
                    ? 'bg-gradient-to-r from-neon-orange to-amber-500 text-black shadow-lg shadow-neon-orange/20 hover:scale-105 active:scale-95'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-neon-green hover:text-black hover:border-neon-green hover:shadow-neon-green-glow hover:scale-105 active:scale-95'
                }`}
              >
                {plan.btnText}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Pricing;
