import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    plan: 'Trial Session',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-()]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        plan: 'Trial Session',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-luxury-black">
      {/* Background radial glow */}
      <div className="absolute top-[35%] left-[-15%] w-[450px] h-[450px] bg-neon-green/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-orange">
            <Send className="w-4 h-4 text-neon-orange animate-pulse" />
            <span>GET IN TOUCH</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            START YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">JOURNEY</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Book a complimentary trial or visit our club to audit our equipment.
          </p>
        </div>

        {/* Contact Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start reveal-element delay-200">
          
          {/* Left Side: Info details + Hours + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                CONTACT DETAILS
              </h3>
              
              {/* Info Items */}
              <div className="space-y-5">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-green shrink-0 mt-0.5 shadow-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase text-gray-500 tracking-wider">Location</h4>
                    <p className="text-white text-sm sm:text-base mt-1 font-light">MP Nagar, Bhopal, Madhya Pradesh</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-orange shrink-0 mt-0.5 shadow-lg">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase text-gray-500 tracking-wider">Call / WhatsApp</h4>
                    <p className="text-white text-sm sm:text-base mt-1 font-light">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-green shrink-0 mt-0.5 shadow-lg">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase text-gray-500 tracking-wider">Email Support</h4>
                    <p className="text-white text-sm sm:text-base mt-1 font-light">ironpulsefitness@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-orange shrink-0 mt-0.5 shadow-lg">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase text-gray-500 tracking-wider">Opening Hours</h4>
                    <div className="text-white text-xs sm:text-sm mt-1 font-light space-y-1">
                      <p><span className="font-semibold">Mon - Sat:</span> 5:30 AM – 10:30 PM</p>
                      <p><span className="font-semibold">Sunday:</span> 7:00 AM – 12:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Styled Google Maps Iframe */}
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] bg-luxury-charcoal">
              <iframe
                title="Iron Pulse Gym Bhopal Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.2163901768874!2d77.42784867597193!3d23.235186508353326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42674e1d6d87%3A0xe54d861d8ee1c3e3!2sMP%20Nagar%2C%20Bhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Side: Form details */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-glass/85 border border-white/5 p-8 md:p-10 rounded-[32px] relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              
              {/* Form header */}
              <div className="mb-8">
                <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                  BOOK FREE SESSION
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm mt-1.5 font-light">
                  Submit details below. We will secure your slot and connect on call.
                </p>
              </div>

              {/* Form success screen */}
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-5 animate-fade-in">
                  <div className="w-16 h-16 bg-neon-green/10 border border-neon-green/20 rounded-full flex items-center justify-center text-neon-green mb-2 shadow-[0_0_25px_rgba(57,255,20,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h4 className="font-display font-black text-xl text-white uppercase tracking-wider">
                    SESSION SLOT RESERVED!
                  </h4>
                  
                  <p className="text-gray-300 text-sm max-w-md font-light leading-relaxed">
                    Thank you. We have saved your credentials. Our desk executive will reach out to you shortly to activate your pass.
                  </p>
                  
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 px-6 py-3 bg-white/5 border border-white/10 hover:border-white/20 text-xs font-black uppercase tracking-widest text-white rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="name" className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="e.g. Vikram Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3.5 focus:outline-none text-white text-sm transition-all duration-300 focus:shadow-[0_0_15px_rgba(57,255,20,0.08)] ${
                        errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-neon-green/50'
                      }`}
                    />
                    {errors.name && (
                      <div className="flex items-center space-x-1.5 text-red-500 text-xs mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="phone" className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full bg-white/5 border rounded-xl px-4 py-3.5 focus:outline-none text-white text-sm transition-all duration-300 focus:shadow-[0_0_15px_rgba(57,255,20,0.08)] ${
                        errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-neon-green/50'
                      }`}
                    />
                    {errors.phone && (
                      <div className="flex items-center space-x-1.5 text-red-500 text-xs mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </div>
                    )}
                  </div>

                  {/* Plan selector */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="plan" className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Select Plan</label>
                    <select
                      id="plan"
                      name="plan"
                      value={formData.plan}
                      onChange={handleChange}
                      className="w-full bg-luxury-dark border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:border-neon-green/50 text-white text-sm transition-all duration-300 cursor-pointer focus:shadow-[0_0_15px_rgba(57,255,20,0.08)]"
                    >
                      <option value="Trial Session">Book Free Trial Session (₹0)</option>
                      <option value="Basic Plan">Basic Monthly Plan (₹1,499)</option>
                      <option value="Standard Plan">Standard 3-Month Plan (₹3,999)</option>
                      <option value="Premium Plan">Premium 6-Month Plan (₹9,999)</option>
                    </select>
                  </div>

                  {/* Message field */}
                  <div className="space-y-2 text-left">
                    <label htmlFor="message" className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Additional Message (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      placeholder="e.g. Any specific bodybuilding or weight loss goals..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:border-neon-green/50 text-white text-sm transition-all duration-300 resize-none focus:shadow-[0_0_15px_rgba(57,255,20,0.08)]"
                    />
                  </div>

                  {/* Submit button with sweep and scale */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4.5 mt-2 bg-gradient-to-r from-neon-green to-lime-500 hover:shadow-neon-green-glow disabled:opacity-50 text-black font-display font-black text-xs uppercase tracking-widest rounded-xl transition-all duration-300 btn-sweep cursor-pointer flex items-center justify-center"
                  >
                    <span>{loading ? 'Reserving Slot...' : 'Reserve Trial slot'}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
