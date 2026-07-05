import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="reviews" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-burnt-orange/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Guest Impressions
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          
          {/* Main Card */}
          <div className="glass-card rounded-sm p-8 sm:p-12 border border-gold/20 relative overflow-hidden">
            <Quote className="absolute top-6 right-8 w-24 h-24 text-gold/5 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 flex flex-col items-center text-center"
              >
                {/* Star Rating */}
                <div className="flex items-center space-x-1 text-gold">
                  {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Feedback Text */}
                <p className="font-sans text-sm sm:text-lg text-white/90 leading-relaxed font-light italic max-w-2xl">
                  "{TESTIMONIALS[activeIndex].text}"
                </p>

                {/* Customer Details Row */}
                <div className="flex items-center space-x-4 pt-4">
                  <div className="w-12 h-12 rounded-sm border-2 border-gold/40 overflow-hidden shrink-0">
                    <img
                      src={TESTIMONIALS[activeIndex].image}
                      alt={TESTIMONIALS[activeIndex].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-gold font-medium uppercase tracking-widest">
                      {TESTIMONIALS[activeIndex].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Arrow Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-0 lg:-left-16 top-1/2 -translate-y-1/2 p-2 rounded-sm border border-gold/30 hover:border-gold text-gold hover:text-white bg-luxury-black/60 backdrop-blur-sm z-20 hover:scale-105 transition-all duration-300"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Controls */}
          <button
            onClick={handleNext}
            className="absolute right-0 lg:-right-16 top-1/2 -translate-y-1/2 p-2 rounded-sm border border-gold/30 hover:border-gold text-gold hover:text-white bg-luxury-black/60 backdrop-blur-sm z-20 hover:scale-105 transition-all duration-300"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Slide Navigation Dots */}
        <div className="flex items-center justify-center space-x-2 mt-8">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-gold" : "w-2 bg-gold/30"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
