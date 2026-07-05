import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, ShoppingBag, Calendar, Sparkles } from "lucide-react";
import { BRAND_NAME, CONTACT_INFO } from "../data";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Specials", href: "#specials" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? "bg-luxury-black/95 border-b border-gold/15 shadow-2xl backdrop-blur-md py-3"
            : "bg-gradient-to-b from-luxury-black/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center space-x-2 group"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center bg-luxury-brown/50 shadow-inner group-hover:border-gold transition-colors duration-300">
                <Sparkles className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-sm scale-0 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-hover to-burnt-orange">
                MITHILA
              </span>
              <span className="block text-[8px] tracking-[0.4em] uppercase text-light-gray">
                Test Restaurant
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative px-3 py-2 text-sm text-light-gray hover:text-gold transition-colors duration-300 font-sans tracking-wide font-medium group"
              >
                {item.label}
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </a>
            ))}
          </nav>

          {/* Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Call Now */}
            <a
              href={`tel:+91${CONTACT_INFO.primaryPhone}`}
              className="flex items-center space-x-1.5 border border-gold hover:bg-gold hover:text-black px-5 py-2.5 rounded-sm text-xs text-gold font-semibold uppercase tracking-widest transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </a>

            {/* Book Table Button */}
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#reservation");
              }}
              className="flex items-center space-x-1.5 gold-gradient shadow-lg shadow-orange-950/20 px-5 py-2.5 rounded-sm text-xs text-black font-bold uppercase tracking-widest transition-all duration-300 hover:opacity-90"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </a>
          </div>

          {/* Hamburger (Mobile) */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#reservation");
              }}
              className="p-2 rounded-full bg-gold/10 border border-gold/30 text-gold"
              title="Reserve a Table"
            >
              <Calendar className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-full bg-luxury-brown border border-gold/20 text-light-gray hover:text-gold"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-luxury-black/90 backdrop-blur-md lg:hidden"
            />

            {/* Menu container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
              className="fixed right-0 top-0 bottom-0 w-80 z-50 bg-luxury-black border-l border-gold/15 p-6 shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gold/10">
                  <div>
                    <span className="font-serif text-xl font-bold tracking-widest text-gold">MITHILA</span>
                    <span className="block text-[8px] tracking-[0.2em] uppercase text-light-gray mt-0.5">Test Restaurant</span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-1 rounded-full border border-gold/20 text-light-gray hover:text-gold"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-3 mt-8">
                  {navItems.map((item, idx) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="text-lg text-light-gray hover:text-gold py-2 border-b border-white/5 font-serif tracking-wider flex items-center justify-between group"
                    >
                      <span>{item.label}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-gold scale-0 group-hover:scale-100 transition-transform duration-300" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Mobile Drawer Footer CTA */}
              <div className="space-y-3 pt-6 border-t border-gold/10">
                <a
                  href={`tel:+91${CONTACT_INFO.primaryPhone}`}
                  className="flex items-center justify-center space-x-2 w-full py-3 border border-gold rounded-sm text-gold text-xs font-semibold uppercase tracking-widest transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now: {CONTACT_INFO.primaryPhone}</span>
                </a>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.whatsapp}?text=Hi%20Mithila%20Restaurant,%20I%20would%20like%20to%20order%20food!`}
                  target="_blank"
                  rel="noreferrer"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 gold-gradient rounded-sm text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:opacity-90"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
