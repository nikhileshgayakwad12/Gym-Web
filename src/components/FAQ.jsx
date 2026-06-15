import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqItems = [
  {
    question: 'What are the gym operating hours?',
    answer: 'Iron Pulse is open Monday to Saturday from 5:30 AM – 10:30 PM, and on Sundays from 7:00 AM – 12:00 PM.'
  },
  {
    question: 'Where is the gym located in Bhopal?',
    answer: 'We are situated in MP Nagar, Bhopal, Madhya Pradesh. The club features a prominent storefront and designated parking space for our members.'
  },
  {
    question: 'How do I book a free trial session?',
    answer: 'Local residents can book a complimentary 1-day experience session. You can click on the "Book Free Trial" buttons on this page to fill out the registration form, or send a quick request via our floating WhatsApp button.'
  },
  {
    question: 'What features are included in the Standard Plan?',
    answer: 'The Standard Plan (₹3,999/3 months) includes full floor access, customized workout charts, personalized diet recommendations, and 2 dedicated personal coaching sessions to audit your lifting posture and establish metrics.'
  },
  {
    question: 'Are lockers and showers available?',
    answer: 'Yes, all members have access to our secure RFID locker facilities, changing zones, and hygienic hot/cold showers.'
  },
  {
    question: 'Can I pause or freeze my membership if I travel?',
    answer: 'Membership freezing is supported on our 3-month (up to 7 days freeze) and 6-month (up to 15 days freeze) plans. Simply inform our reception desk at least 24 hours prior to travel.'
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section id="faq" className="py-32 relative overflow-hidden bg-luxury-dark">
      {/* Background ambient lighting */}
      <div className="absolute top-[40%] left-[-10%] w-[400px] h-[400px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <HelpCircle className="w-4.5 h-4.5 text-neon-green" />
            <span>COMMON QUESTIONS</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            FREQUENTLY ASKED <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">ANSWERS</span>
          </h2>
          
          <p className="text-gray-400 font-light text-sm sm:text-base">
            Everything you need to know about starting your fitness journey at Iron Pulse.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-5 reveal-element delay-200">
          {faqItems.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-glass/80 backdrop-blur-md border rounded-[20px] overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-neon-green/30 bg-luxury-card/65' : 'border-white/5 hover:border-white/10'
                }`}
              >
                {/* Accordion header */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5.5 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className={`font-display font-black text-base md:text-lg transition-colors duration-300 ${
                    isOpen ? 'text-neon-green text-glow-green' : 'text-white group-hover:text-neon-green'
                  }`}>
                    {item.question}
                  </span>
                  <div className={`p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 group-hover:text-white group-hover:border-white/10 transition-all duration-500 shrink-0 ml-4 ${
                    isOpen ? 'rotate-180 bg-neon-green/10 text-neon-green border-neon-green/20' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4 transition-transform duration-500" />
                  </div>
                </button>

                {/* Accordion answer content */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-[220px] border-t border-white/5 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="px-6 py-5.5 text-gray-300 text-sm md:text-base font-light leading-relaxed bg-white/[0.005]">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
