import { motion } from "motion/react";
import { Leaf, Award, Compass, Sparkles, ChevronRight, UtensilsCrossed } from "lucide-react";

export default function VegNonVegSplit() {
  const scrollToMenuCategory = (category: string) => {
    const element = document.querySelector("#menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="specials" className="py-20 bg-luxury-black border-t border-b border-gold/15 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Dual Kitchen Perfection
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Pure Veg & Non-Veg Delights
          </h2>
          <p className="text-sm text-light-gray font-light">
            We operate fully separated kitchen sections, dedicated utensils, and customized preparation setups to preserve your religious beliefs, health diets, and dining preferences.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          
          {/* Pure Veg Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-sm p-8 sm:p-10 overflow-hidden border border-emerald-500/25 bg-emerald-950/10 hover:bg-emerald-950/20 backdrop-blur-sm transition-all duration-500 flex flex-col justify-between h-[400px]"
          >
            {/* Background glowing gradients */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-all duration-500" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/5 blur-[60px] rounded-full pointer-events-none" />

            <div>
              {/* Header Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-sm bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform duration-300 shadow-[0_4px_15px_rgba(16,185,129,0.2)]">
                  <Leaf className="w-6 h-6" />
                </div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest border border-emerald-500/30 px-3 py-1 rounded-sm bg-emerald-950/40">
                  100% Pure Vegetarian
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                The Sattvik Green <br />
                <span className="text-emerald-400">Pure Veg Selection</span>
              </h3>
              
              <p className="text-light-gray text-xs sm:text-sm font-light leading-relaxed mb-6">
                Indulge in organic preparations filled with nutrition, flavor, and tradition. From our world-famous local paneer curries and crisp family dosas to authentic Mithila regional seasonal greens, cooked with premium cold-pressed oils.
              </p>

              {/* Bullets */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-emerald-300">
                <span className="flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Fresh Vegetables</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Wholesome</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sattvik Cooking</span>
                </span>
              </div>
            </div>

            {/* Action Explore Button */}
            <button
              onClick={() => scrollToMenuCategory("Veg Thali")}
              className="mt-8 flex items-center space-x-2 text-xs font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors uppercase tracking-wider self-start"
            >
              <span>Explore Green Menu</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>

          {/* Non-Veg Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-sm p-8 sm:p-10 overflow-hidden border border-red-500/25 bg-red-950/10 hover:bg-red-950/20 backdrop-blur-sm transition-all duration-500 flex flex-col justify-between h-[400px]"
          >
            {/* Background glowing gradients */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-500/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-red-500/20 transition-all duration-500" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-500/5 blur-[60px] rounded-full pointer-events-none" />

            <div>
              {/* Header Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-sm bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform duration-300 shadow-[0_4px_15px_rgba(239,68,68,0.2)]">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest border border-red-500/30 px-3 py-1 rounded-sm bg-red-950/40">
                  Premium Non-Veg
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mb-4 group-hover:text-red-400 transition-colors">
                The Spicy Crimson <br />
                <span className="text-red-400">Non-Veg Feasts</span>
              </h3>
              
              <p className="text-light-gray text-xs sm:text-sm font-light leading-relaxed mb-6">
                Savor the deep aroma of authentic clay oven roasting and Mughal-heritage curries. Featuring our highly requested Sizzling Tandoori Chicken, buttery slow-simmered chicken gravy, and slow dum Hyderabadi biryani.
              </p>

              {/* Bullets */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-red-300">
                <span className="flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-red-400" />
                  <span>Slow clay tandoor</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Award className="w-3.5 h-3.5 text-red-400" />
                  <span>Rich Mughlai gravy</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-red-400" />
                  <span>Dum cooked Biryani</span>
                </span>
              </div>
            </div>

            {/* Action Explore Button */}
            <button
              onClick={() => scrollToMenuCategory("Tandoori Chicken")}
              className="mt-8 flex items-center space-x-2 text-xs font-bold text-red-400 group-hover:text-red-300 transition-colors uppercase tracking-wider self-start"
            >
              <span>Explore Non-Veg Menu</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
