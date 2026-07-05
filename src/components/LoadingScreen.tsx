import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-luxury-black"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          {/* Ambient Glows */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-gold/10 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-burnt-orange/10 blur-[100px]" />

          <div className="relative flex flex-col items-center">
            {/* Elegant Mandala-like animated background ring */}
            <motion.div
              className="w-24 h-24 rounded-full border border-gold/30 border-t-gold border-r-gold flex items-center justify-center mb-6"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            >
              <div className="w-20 h-20 rounded-full border border-dashed border-burnt-orange/30 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-gold animate-pulse" />
              </div>
            </motion.div>

            {/* Restaurant Brand Title */}
            <motion.h1
              className="font-serif text-3xl md:text-4xl text-gold tracking-widest text-center px-4 font-bold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              MITHILA
            </motion.h1>

            <motion.p
              className="text-xs uppercase tracking-[0.3em] text-light-gray mt-2 font-sans font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Test Restaurant
            </motion.p>

            <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mt-4 opacity-50" />

            <motion.p
              className="text-[10px] text-burnt-orange/80 mt-4 font-hindi font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              अतिथि देवो भव
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
