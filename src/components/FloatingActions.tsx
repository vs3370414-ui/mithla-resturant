import { useState, useEffect } from "react";
import { Phone, MessageCircle, Navigation, ArrowUp, Calendar, Utensils } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 1. Desktop Floating Buttons (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-30 hidden md:flex flex-col space-y-3 items-center">
        {/* Scroll to Top */}
        {showScroll && (
          <button
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-gold/15 hover:bg-gold text-gold hover:text-luxury-black border border-gold/40 flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer hover:scale-110"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Google Maps Directions */}
        <a
          href={CONTACT_INFO.directionsUrl}
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="w-12 h-12 rounded-full bg-luxury-brown border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300 shadow-xl hover:scale-110"
          title="Get Directions"
        >
          <Navigation className="w-5 h-5" />
        </a>

        {/* Direct Call Now */}
        <a
          href={`tel:+91${CONTACT_INFO.primaryPhone}`}
          className="w-12 h-12 rounded-full bg-luxury-brown border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300 shadow-xl hover:scale-110 animate-pulse-glow"
          title="Call Restaurant"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* WhatsApp Chat */}
        <a
          href={`https://wa.me/91${CONTACT_INFO.whatsapp}?text=Hi%20Mithila%20Restaurant,%20I%20would%20like%20to%20reserve%20a%20table%20or%20order%20food!`}
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110"
          title="Order on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* 2. Mobile Sticky Bottom Navigation (Native App style) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-luxury-black/95 border-t border-gold/15 backdrop-blur-md px-4 py-2.5 shadow-[0_-5px_20px_rgba(0,0,0,0.8)] flex items-center justify-between">
        {/* Menu shortcut */}
        <button
          onClick={() => scrollToSection("#menu")}
          className="flex flex-col items-center justify-center space-y-1 text-light-gray hover:text-gold transition-colors"
        >
          <Utensils className="w-4 h-4" />
          <span className="text-[9px] uppercase font-bold tracking-wider">Menu</span>
        </button>

        {/* Call Now */}
        <a
          href={`tel:+91${CONTACT_INFO.primaryPhone}`}
          className="flex flex-col items-center justify-center space-y-1 text-light-gray hover:text-gold transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span className="text-[9px] uppercase font-bold tracking-wider">Call Now</span>
        </a>

        {/* Sticky booking tab */}
        <button
          onClick={() => scrollToSection("#reservation")}
          className="bg-gradient-to-r from-gold to-burnt-orange text-luxury-black font-bold uppercase tracking-wider text-[10px] px-5 py-2.5 rounded-full flex items-center space-x-1.5 shadow-md shadow-gold/20"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Table</span>
        </button>

        {/* Google Maps directions */}
        <a
          href={CONTACT_INFO.directionsUrl}
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="flex flex-col items-center justify-center space-y-1 text-light-gray hover:text-gold transition-colors"
        >
          <Navigation className="w-4 h-4" />
          <span className="text-[9px] uppercase font-bold tracking-wider">Map</span>
        </a>

        {/* WhatsApp ordering */}
        <a
          href={`https://wa.me/91${CONTACT_INFO.whatsapp}?text=Hi%20Mithila%20Restaurant,%20I%20would%20like%20to%20reserve%20a%20table%20or%20order%20food!`}
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="flex flex-col items-center justify-center space-y-1 text-green-400"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span className="text-[9px] uppercase font-bold tracking-wider">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
