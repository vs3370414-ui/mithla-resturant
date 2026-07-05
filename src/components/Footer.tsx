import { Sparkles, Phone, MapPin, Clock, Facebook, Instagram, Twitter, MessageSquare } from "lucide-react";
import { BRAND_NAME, TAGLINE, CONTACT_INFO } from "../data";

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="footer" className="bg-luxury-black border-t border-gold/15 pt-16 pb-24 relative overflow-hidden">
      {/* Decorative background grids */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-sm border border-gold/40 flex items-center justify-center bg-luxury-brown/50">
                <Sparkles className="w-4 h-4 text-gold" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-widest text-gold">MITHILA</span>
                <span className="block text-[8px] tracking-[0.3em] uppercase text-light-gray">Test Restaurant</span>
              </div>
            </div>
            <p className="text-xs text-light-gray font-light leading-relaxed max-w-sm">
              Savor the magnificent, authentic flavors of Mithila and North India cooked daily with fresh ingredients, pristine hygiene, and family-friendly hospitality.
            </p>
            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-sm border border-gold/20 hover:border-gold flex items-center justify-center text-light-gray hover:text-gold hover:bg-gold/5 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-sm border border-gold/20 hover:border-gold flex items-center justify-center text-light-gray hover:text-gold hover:bg-gold/5 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-sm border border-gold/20 hover:border-gold flex items-center justify-center text-light-gray hover:text-gold hover:bg-gold/5 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-sm border border-gold/20 hover:border-gold flex items-center justify-center text-light-gray hover:text-gold hover:bg-gold/5 transition-all duration-300">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold border-b border-gold/10 pb-2">
              Quick Links
            </h4>
            <nav className="flex flex-col space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "About Our Story", href: "#about" },
                { label: "Interactive Menu", href: "#menu" },
                { label: "Our Specials", href: "#specials" },
                { label: "Photo Gallery", href: "#gallery" },
                { label: "Guest Reviews", href: "#reviews" },
                { label: "Table Reservation", href: "#reservation" },
                { label: "Contact Details", href: "#contact" }
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-xs text-light-gray hover:text-gold hover:translate-x-1.5 transition-all duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold border-b border-gold/10 pb-2">
              Opening Hours & Address
            </h4>
            
            <div className="space-y-3 text-xs text-light-gray">
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>Open Everyday: <strong className="text-white">10:00 AM - 11:00 PM</strong></span>
              </div>

              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Bazaar Samiti Road, Purani Bazaar, Jhanjharpur, Bihar - 847404</span>
              </div>

              <div className="flex items-start space-x-2.5 pt-1">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Call for reservations:</p>
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p} href={`tel:+91${p}`} className="block hover:text-gold mt-0.5 font-mono">
                      +91 {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-light-gray/60 font-light">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All Rights Reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
            <span className="text-burnt-orange/60 font-hindi font-medium">अतिथि देवो भव</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
