import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY } from "../data";

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY.length) % GALLERY.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Visual Journey
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Mithila Moments
          </h2>
          <p className="text-sm text-light-gray font-light">
            Take a visual tour through our premium dishes, sizzling live kitchens, modern family lounge interiors, and happy customer gatherings.
          </p>
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {GALLERY.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              onClick={() => openLightbox(idx)}
              className="break-inside-avoid relative rounded-sm overflow-hidden border border-gold/15 hover:border-gold/40 bg-luxury-brown cursor-pointer group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full object-cover rounded-sm group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[9px] uppercase tracking-widest text-gold font-bold bg-gold/10 border border-gold/25 px-2.5 py-0.5 rounded-sm self-start mb-2">
                  {item.category}
                </span>
                <h3 className="font-serif text-base font-bold text-white tracking-wide flex items-center justify-between">
                  <span>{item.title}</span>
                  <Maximize2 className="w-4 h-4 text-gold" />
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-sm border border-white/20 text-white hover:text-gold hover:border-gold transition-colors duration-300 bg-luxury-black/50 z-50"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Control */}
            <button
              onClick={prevImage}
              className="absolute left-4 p-2 rounded-sm border border-white/10 text-white hover:text-gold hover:border-gold transition-colors bg-luxury-black/50 z-40"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Lightbox Content */}
            <div className="max-w-4xl w-full flex flex-col items-center">
              <motion.div
                key={lightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-h-[70vh] rounded-sm overflow-hidden border border-gold/20 shadow-2xl bg-luxury-brown/50"
              >
                <img
                  src={GALLERY[lightboxIndex].image}
                  alt={GALLERY[lightboxIndex].title}
                  className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Caption details below image */}
              <div className="text-center mt-6 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold bg-gold/10 border border-gold/25 px-3.5 py-1 rounded-sm">
                  {GALLERY[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                  {GALLERY[lightboxIndex].title}
                </h3>
                <p className="text-xs text-light-gray">
                  Image {lightboxIndex + 1} of {GALLERY.length}
                </p>
              </div>
            </div>

            {/* Right Control */}
            <button
              onClick={nextImage}
              className="absolute right-4 p-2 rounded-sm border border-white/10 text-white hover:text-gold hover:border-gold transition-colors bg-luxury-black/50 z-40"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
