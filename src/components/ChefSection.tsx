import { motion } from "motion/react";
import { Sparkles, Quote, Utensils, ShieldAlert, Check } from "lucide-react";
import { CHEF_INFO } from "../data";

export default function ChefSection() {
  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background glowing halo */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-burnt-orange/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-sm p-8 md:p-12 lg:p-16 border border-gold/20 relative overflow-hidden">
          
          {/* Subtle design elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Chef Photo Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative group">
                {/* Outer frame rotating glow */}
                <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-gold to-burnt-orange opacity-40 blur-sm group-hover:opacity-75 transition-opacity duration-500" />
                
                {/* Chef Photo */}
                <div className="relative rounded-sm overflow-hidden border border-gold/30 shadow-2xl bg-luxury-brown w-full max-w-[350px]">
                  <img
                    src={CHEF_INFO.image}
                    alt={CHEF_INFO.name}
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Glass Card Caption */}
                  <div className="absolute bottom-4 left-4 right-4 glass-card p-3 rounded-sm border border-gold/20 text-center">
                    <p className="font-serif text-gold font-bold text-sm tracking-wide">{CHEF_INFO.name}</p>
                    <p className="text-[10px] text-light-gray/80 uppercase tracking-widest mt-0.5">{CHEF_INFO.title}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Chef Info Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2">
                <span className="w-8 h-[1px] bg-gold" />
                <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
                  Culinary Artisan
                </span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Our Passion for Great Food
              </h2>

              <p className="text-light-gray text-sm sm:text-base leading-relaxed font-light">
                {CHEF_INFO.description}
              </p>

              {/* Quote Block */}
              <div className="relative p-6 bg-luxury-brown/40 border-l-2 border-gold rounded-r-sm my-6">
                <Quote className="absolute top-2 right-4 w-12 h-12 text-gold/10 pointer-events-none" />
                <p className="font-sans italic text-sm sm:text-base text-white/90 leading-relaxed">
                  "{CHEF_INFO.quote}"
                </p>
                <div className="mt-3 text-xs font-semibold text-gold tracking-widest">
                  — {CHEF_INFO.name}, {CHEF_INFO.title}
                </div>
              </div>

              {/* Grid checklist highlighting how quality is maintained */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-light-gray pt-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-sm bg-gold/15 flex items-center justify-center text-gold shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>100% Handcrafted Ground Spices</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-sm bg-gold/15 flex items-center justify-center text-gold shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Time-tested Traditional Recipes</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-sm bg-gold/15 flex items-center justify-center text-gold shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Pristine Hygiene Maintained Daily</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-sm bg-gold/15 flex items-center justify-center text-gold shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Separated Kitchen Cooking Stations</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
