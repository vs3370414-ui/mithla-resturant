import { motion } from "motion/react";
import { Award, Users, Utensils, Leaf, CheckCircle2 } from "lucide-react";
import { BRAND_NAME, STATS } from "../data";

export default function AboutSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award className="w-6 h-6 text-gold" />;
      case "Users":
        return <Users className="w-6 h-6 text-gold" />;
      case "Utensils":
        return <Utensils className="w-6 h-6 text-gold" />;
      case "Leaf":
        return <Leaf className="w-6 h-6 text-gold" />;
      default:
        return <Award className="w-6 h-6 text-gold" />;
    }
  };

  return (
    <section id="about" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Photo Spread with Golden Border Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Image Frame */}
            <div className="relative rounded-sm overflow-hidden border border-gold/25 shadow-2xl z-10 group">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
                alt={`${BRAND_NAME} Interior`}
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Back Golden Frame Accent */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-sm border border-gold/35 z-0 pointer-events-none" />

            {/* Float Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 glass-card p-4 rounded-sm border border-gold/30 shadow-2xl z-20 max-w-[200px]"
            >
              <p className="font-serif text-lg font-bold text-gold">100% Pure</p>
              <p className="text-xs text-light-gray">Traditional Spices and Clarified Butter (Pure Ghee)</p>
            </motion.div>
          </motion.div>

          {/* Right Side: Introduction & Story */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <span className="w-8 h-[1px] bg-gold" />
                <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
                  Our Story & Heritage
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Welcome to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-burnt-orange">
                  Mithila Test Restaurant
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="space-y-4 text-light-gray text-sm sm:text-base leading-relaxed font-light"
            >
              <p>
                At <span className="text-gold font-medium">Mithila Test Restaurant</span>, we take great pride in delivering the absolute best traditional, heritage cooking of North India and regional Mithila culture. Inspired by rich family-passed recipes, our culinary artisans construct magnificent menus filled with authentic delights.
              </p>
              <p>
                Whether you desire a delicious, piping-hot <span className="text-gold">Sizzling Tandoori Chicken</span> freshly roasted in our clay tandoor, or our 100% wholesome <span className="text-gold">Royal Vegetarian Thali</span>, we guarantee standard ingredients sourced daily to seal in freshness.
              </p>
              
              {/* Highlight bullet points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-white">Traditional Mithila Flavours</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-white">Family-Friendly AC Ambiance</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-white">Strict Food Hygiene & WHO Protocols</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-white">Pure Veg & Non-Veg Kitchen Sections</span>
                </div>
              </div>
            </motion.div>

            {/* Statistics Cards Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
            >
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="glass-card p-4 rounded-sm text-center border border-gold/15 hover:border-gold/35 hover:bg-luxury-brown/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-sm bg-gold/5 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                    {getIcon(stat.icon)}
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gold">
                    {stat.number}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-light-gray mt-1 leading-tight font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
