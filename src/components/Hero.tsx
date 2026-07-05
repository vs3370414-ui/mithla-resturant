import { motion } from "motion/react";
import { ArrowDown, Star, Leaf, Users, Clock, ShieldCheck } from "lucide-react";
import { BRAND_NAME, TAGLINE, HERO_BG, CONTACT_INFO } from "../data";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt={`${BRAND_NAME} Hero`}
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        {/* Deep Black Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-luxury-black/90" />
        <div className="absolute inset-0 bg-radial-gradient" />
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-1/3 left-5 w-40 h-[1px] bg-gradient-to-r from-gold/40 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-5 w-40 h-[1px] bg-gradient-to-l from-gold/40 to-transparent hidden lg:block" />

      {/* Hero Content container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Subtle Welcome Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-6"
        >
          <div className="ornament"></div>
          <span className="uppercase tracking-[0.3em] text-burnt-orange font-semibold text-xs sm:text-sm">
            Pure Veg & Non-Veg Delights
          </span>
          <div className="ornament"></div>
        </motion.div>

        {/* Large Main Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-6 text-white"
        >
          Experience the Authentic <br />
          <span className="gold-text italic text-3xl sm:text-5xl md:text-6xl font-normal">
            Taste of Mithila
          </span>
        </motion.h1>

        {/* Tagline / Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-2xl font-sans text-sm sm:text-lg md:text-xl text-light-gray max-w-2xl mb-10 font-light leading-relaxed tracking-wide"
        >
          A journey through the royal kitchens of North India. Traditional recipes meet modern fine dining in a family-friendly atmosphere.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none mb-16"
        >
          {/* Explore Menu */}
          <button
            onClick={() => scrollToSection("#menu")}
            className="w-full sm:w-auto px-10 py-4 rounded-sm gold-gradient text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-lg shadow-orange-900/20 hover:opacity-90"
          >
            Explore Our Menu
          </button>

          {/* Reserve Table */}
          <button
            onClick={() => scrollToSection("#reservation")}
            className="w-full sm:w-auto px-10 py-4 rounded-sm bg-transparent border border-white/30 hover:border-gold text-white hover:text-gold font-bold uppercase tracking-widest text-xs transition-all duration-300 backdrop-blur-sm"
          >
            Reserve Table
          </button>

          {/* Call Now */}
          <a
            href={`tel:+91${CONTACT_INFO.primaryPhone}`}
            className="w-full sm:w-auto px-10 py-4 rounded-sm border border-gold/30 text-gold hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-all duration-300"
          >
            Call: {CONTACT_INFO.primaryPhone}
          </a>
        </motion.div>

        {/* Trust/Benefits Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-t border-b border-gold/15 w-full bg-luxury-brown/20 backdrop-blur-[2px] rounded-2xl px-4"
        >
          {/* Google Rating */}
          <div className="flex flex-col items-center justify-center text-center px-2">
            <div className="flex items-center text-gold mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current text-gold" />
              ))}
            </div>
            <p className="text-xs font-semibold text-white">4.8/5 Rated on Google</p>
            <span className="text-[10px] text-light-gray/60">500+ Local Reviews</span>
          </div>

          {/* Fresh Ingredients */}
          <div className="flex flex-col items-center justify-center text-center px-2 border-l border-white/5 md:border-l">
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-1.5">
              <Leaf className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-white">100% Fresh Ingredients</p>
            <span className="text-[10px] text-light-gray/60">Sourced & Cooked Daily</span>
          </div>

          {/* Family Dining */}
          <div className="flex flex-col items-center justify-center text-center px-2 border-l border-white/5 md:border-l">
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-1.5">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-white">Spacious Family Seating</p>
            <span className="text-[10px] text-light-gray/60">Air Conditioned Ambiance</span>
          </div>

          {/* Quick Service */}
          <div className="flex flex-col items-center justify-center text-center px-2 border-l border-white/5 md:border-l">
            <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-1.5">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-xs font-semibold text-white">Super Fast Takeaway</p>
            <span className="text-[10px] text-light-gray/60">Packed Hot & Sealed</span>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer" onClick={() => scrollToSection("#about")}>
        <span className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2 font-sans font-medium">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-gold/40 flex items-start justify-center p-1.5">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-gold"
          />
        </div>
      </div>
    </section>
  );
}
