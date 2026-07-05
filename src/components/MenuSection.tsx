import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Search, ShoppingBag, Sparkles, AlertCircle } from "lucide-react";
import { MENU_ITEMS, CATEGORIES, CONTACT_INFO } from "../data";
import { MenuItem } from "../types";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppLink = (item: MenuItem) => {
    const text = `Hi Mithila Test Restaurant, I would like to order "${
      item.name
    }" (Price: ₹${item.price}). Please confirm my order!`;
    return `https://wa.me/91${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="menu" className="py-24 bg-luxury-black relative">
      {/* Decorative background grid and flares */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(rgba(212,175,55,0.05)_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-burnt-orange/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Savor The Taste
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Our Handcrafted Menu
          </h2>
          <p className="text-sm text-light-gray font-light">
            Each recipe is composed using finest traditional Indian spices, hand-pounded herbs, and premium fresh ingredients to deliver stellar flavors.
          </p>
        </div>

        {/* Search & Filters Row */}
        <div className="space-y-6 mb-12">
          {/* Search bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-5 h-5" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Biryani, Paneer)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-luxury-brown/50 border border-gold/25 focus:border-gold rounded-sm py-3.5 pl-12 pr-6 text-sm text-white focus:outline-none transition-colors duration-300 backdrop-blur-sm"
            />
          </div>

          {/* Categories Selector with Horizontal Scrolling Indicator */}
          <div className="relative">
            <div className="flex overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-gold/30 hover:scrollbar-thumb-gold/50 justify-start md:justify-center items-center gap-2 px-2 mask-gradient-x">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-sm text-xs font-semibold tracking-widest uppercase whitespace-nowrap transition-all duration-300 border shrink-0 ${
                    activeCategory === category
                      ? "gold-gradient text-black border-transparent shadow-lg shadow-orange-950/20 font-bold"
                      : "bg-luxury-brown/40 hover:bg-gold/10 text-light-gray border-gold/15 hover:border-gold/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {/* Visual touch scrolling tip on small devices */}
            <p className="text-[10px] text-light-gray/40 text-center mt-1 block md:hidden">
              Swipe left or right to view more food categories
            </p>
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-sm overflow-hidden flex flex-col justify-between border border-gold/15 hover:border-gold/40 hover:shadow-gold/5 group relative"
              >
                {/* Popular / Chef Special badge */}
                {(item.isChefSpecial || item.isPopular) && (
                  <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5">
                    {item.isChefSpecial && (
                      <span className="flex items-center space-x-1.5 px-3 py-1 rounded-sm bg-burnt-orange text-[9px] font-bold text-white uppercase tracking-widest shadow-md">
                        <Sparkles className="w-3 h-3" />
                        <span>Chef Special</span>
                      </span>
                    )}
                    {item.isPopular && (
                      <span className="flex items-center space-x-1.5 px-3 py-1 rounded-sm bg-gold text-[9px] font-bold text-luxury-black uppercase tracking-widest shadow-md">
                        <span>Best Seller</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Pure Veg or Non-Veg Indicator */}
                <span
                  className={`absolute top-3 right-3 z-20 w-6 h-6 border flex items-center justify-center bg-luxury-black/90 p-1 rounded-sm ${
                    item.isVeg ? "border-green-600" : "border-red-600"
                  }`}
                  title={item.isVeg ? "Pure Vegetarian" : "Non-Vegetarian"}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-sm ${
                      item.isVeg ? "bg-green-600" : "bg-red-600"
                    }`}
                  />
                </span>

                {/* Card Top: Dish Image */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-luxury-brown/50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle vignette on card image bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
                </div>

                {/* Card Body: Info */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h3 className="font-serif text-lg font-bold text-white tracking-wide group-hover:text-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-light-gray font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gold/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-light-gray/60 block">Starting Price</span>
                      <span className="font-sans text-xl font-bold text-gold">₹{item.price}</span>
                    </div>
                    <a
                      href={getWhatsAppLink(item)}
                      target="_blank"
                      rel="noreferrer"
                      referrerPolicy="no-referrer"
                      className="flex items-center space-x-1.5 gold-gradient text-black px-4 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all duration-300"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Order on WA</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Result */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-luxury-brown/20 rounded-2xl border border-gold/10">
            <AlertCircle className="w-12 h-12 text-gold/60 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No dishes found</h3>
            <p className="text-xs text-light-gray">
              Try search keywords like "Thali", "Biryani", "Paneer", or change the filter category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
