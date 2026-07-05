import { motion } from "motion/react";
import {
  Leaf,
  UtensilsCrossed,
  Heart,
  Clock,
  Tag,
  Sparkles,
  Car,
  ShoppingBag,
} from "lucide-react";
import { WHY_CHOOSE_US } from "../data";

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-gold transition-colors duration-300" };
    switch (iconName) {
      case "Leaf":
        return <Leaf {...props} />;
      case "UtensilsCrossed":
        return <UtensilsCrossed {...props} />;
      case "Heart":
        return <Heart {...props} />;
      case "Clock":
        return <Clock {...props} />;
      case "Tag":
        return <Tag {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      case "Car":
        return <Car {...props} />;
      case "ShoppingBag":
        return <ShoppingBag {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-burnt-orange/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Our Commitments
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Why Choose Us
          </h2>
          <p className="text-sm text-light-gray font-light">
            We are dedicated to maintaining the finest dining ecosystem for your family, combining absolute safety, premium local taste, and stellar hospitality.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-sm border border-gold/15 hover:border-gold/40 hover:bg-luxury-brown/40 transition-all duration-300 group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-sm bg-gold/10 flex items-center justify-center border border-gold/25 mb-6 group-hover:bg-gold group-hover:text-luxury-black group-hover:scale-110 transition-all duration-300 shadow-[0_4px_10px_rgba(212,175,55,0.1)]">
                <div className="group-hover:text-luxury-black">
                  {getIcon(benefit.icon)}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-xs text-light-gray font-light leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
