import { motion } from "motion/react";
import { MapPin, Phone, MessageCircle, Navigation, Compass, Mail, Clock } from "lucide-react";
import { BRAND_NAME, CONTACT_INFO } from "../data";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Find Our Location
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Visit & Contact Us
          </h2>
          <p className="text-sm text-light-gray font-light">
            Located in the historical heart of Jhanjharpur, Bihar. Reach out via call, text, or tap for direct navigation directions.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-luxury-brown/30 border border-gold/20 p-8 sm:p-10 rounded-sm"
          >
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white tracking-wide border-b border-gold/15 pb-4">
                Mithila Test Restaurant
              </h3>

              {/* Physical Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Our Address</h4>
                  <p className="text-sm text-white/95 font-medium mt-1 leading-relaxed">
                    Bazaar Samiti Road, Purani Bazaar, <br />
                    Jhanjharpur, Bihar - 847404
                  </p>
                </div>
              </div>

              {/* Phones List */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Phone Contacts</h4>
                  <div className="space-y-1 mt-1">
                    {CONTACT_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="block text-sm text-white hover:text-gold transition-colors font-semibold"
                      >
                        +91 {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-sm bg-gold/10 border border-gold/25 flex items-center justify-center text-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Opening Hours</h4>
                  <p className="text-sm text-white/90 mt-1">
                    Monday to Sunday <br />
                    <span className="text-gold font-semibold">10:00 AM — 11:00 PM</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gold/15">
              <a
                href={`tel:+91${CONTACT_INFO.primaryPhone}`}
                className="flex items-center justify-center space-x-2 w-full py-3.5 gold-gradient rounded-sm text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-lg shadow-orange-950/20 hover:opacity-90"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

              <a
                href={`https://wa.me/91${CONTACT_INFO.whatsapp}?text=Hi%20Mithila%20Restaurant,%20I%20would%20like%20to%20reserve%20a%20table%20or%20order%20food!`}
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center space-x-2 w-full py-3.5 border border-gold/40 hover:border-gold hover:bg-gold/10 text-gold font-bold uppercase tracking-widest text-xs rounded-sm transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CONTACT_INFO.directionsUrl}
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="col-span-2 flex items-center justify-center space-x-2 w-full py-3.5 border border-white/20 hover:border-white/40 hover:bg-white/5 text-light-gray hover:text-white font-bold uppercase tracking-widest text-xs rounded-sm transition-all duration-300"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions On Maps</span>
              </a>
            </div>
          </motion.div>

          {/* Right Map Embed Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 h-[450px] lg:h-auto rounded-sm overflow-hidden border border-gold/20 shadow-2xl relative"
          >
            {/* Google Map Iframe */}
            <iframe
              src={CONTACT_INFO.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${BRAND_NAME} Location Map`}
              className="grayscale-[30%] contrast-[110%] invert-[90%] hue-rotate-[180deg]"
            />
            {/* Ambient Map frame glow overlay */}
            <div className="absolute inset-0 border-2 border-gold/10 rounded-sm pointer-events-none" />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
