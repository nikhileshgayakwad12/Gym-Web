import React, { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1637666062717-1c6bcab4a4ed?auto=format&fit=crop&w=600&q=80',
    alt: 'Premium metal dumbbell sets at Iron Pulse',
    category: 'Free Weights Area',
    title: 'Precision Dumbbell Rack'
  },
  {
    src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    alt: 'Indoor turf zone at Iron Pulse',
    category: 'Functional Zone',
    title: 'Conditioning Sled Turf'
  },
  {
    src: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80',
    alt: 'Squat rack and barbell platform',
    category: 'Strength Platforms',
    title: 'Heavy Olympic Platform'
  },
  {
    src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80',
    alt: 'Row of modern treadmills',
    category: 'Cardio Area',
    title: 'Advanced Running Track'
  }
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-32 relative overflow-hidden bg-luxury-black">
      {/* Background ambient lighting */}
      <div className="absolute top-[35%] left-[-10%] w-[400px] h-[400px] bg-neon-orange/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-5 reveal-element">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-neon-green">
            <ImageIcon className="w-4 h-4 text-neon-green" />
            <span>GYM SHOTS</span>
          </div>
          
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tighter leading-tight">
            OUR TRAINING <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-orange">GROUNDS</span>
          </h2>
          
          <p className="text-gray-400 font-light max-w-xl mx-auto text-sm sm:text-base">
            Take a visual tour of Bhopal's highest-spec lifting environment.
          </p>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-element delay-200">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square bg-luxury-charcoal rounded-[24px] overflow-hidden border border-white/5 cursor-pointer hover:border-white/12 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all duration-500"
              onClick={() => setSelectedImage(item)}
            >
              {/* Image with zoom filter */}
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-[800ms]"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
                }}
              />

              {/* Hover overlay design */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/95 via-luxury-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 z-10">
                <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-neon-orange text-[9px] font-extrabold uppercase tracking-widest mb-1.5 block">
                    {item.category}
                  </span>
                  <h3 className="font-display font-black text-base sm:text-lg text-white mb-2.5">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-1.5 text-[10px] text-neon-green font-bold uppercase tracking-widest">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Large</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 bg-white/5 border border-white/10 text-white hover:text-neon-orange rounded-full hover:border-neon-orange/40 transition-colors cursor-pointer z-50"
            aria-label="Close image showcase"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center select-none relative z-10">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80";
              }}
            />
            <div className="text-center mt-6 space-y-1.5">
              <span className="text-neon-orange text-[9px] font-extrabold uppercase tracking-widest">
                {selectedImage.category}
              </span>
              <h4 className="font-display font-black text-xl uppercase tracking-wide text-white">
                {selectedImage.title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
