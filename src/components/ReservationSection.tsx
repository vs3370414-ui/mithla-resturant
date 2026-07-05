import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, Clock, FileText, CheckCircle, Ticket, Phone, ArrowRight } from "lucide-react";
import { BRAND_NAME, CONTACT_INFO } from "../data";
import { BookingForm } from "../types";

export default function ReservationSection() {
  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    guests: 2,
    date: "",
    time: "19:00",
    specialRequest: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date) {
      alert("Please fill in all required fields.");
      return;
    }

    // Generate a unique booking reference code
    const randomCode = "MTR-" + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(randomCode);

    // Save booking to localStorage for local persistence
    const existingBookings = JSON.parse(localStorage.getItem("mithila_bookings") || "[]");
    existingBookings.push({ ...form, ref: randomCode, createdAt: new Date().toISOString() });
    localStorage.setItem("mithila_bookings", JSON.stringify(existingBookings));

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      guests: 2,
      date: "",
      time: "19:00",
      specialRequest: "",
    });
    setIsSubmitted(false);
  };

  return (
    <section id="reservation" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-burnt-orange/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-gold font-sans uppercase tracking-[0.2em] text-xs font-semibold">
              Reserve A Table
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Fine Dining Booking
          </h2>
          <p className="text-sm text-light-gray font-light">
            Secure your premium air-conditioned family table, traditional celebrations, or private dining events. Quick confirmation reference generated instantly.
          </p>
        </div>

        {/* Booking Card Container */}
        <div className="glass-card rounded-sm p-8 sm:p-12 border border-gold/20 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block">
                      Full Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Sweta Mishra"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3.5 px-4 text-sm text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 7004883262"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3.5 px-4 text-sm text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Guests Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block flex items-center space-x-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>Number of Guests *</span>
                    </label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3.5 px-4 text-sm text-white focus:outline-none transition-colors duration-300"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num} className="bg-luxury-black text-white">
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Reservation Date *</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3.5 px-4 text-sm text-white focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  {/* Time Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Dining Time *</span>
                    </label>
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3.5 px-4 text-sm text-white focus:outline-none transition-colors duration-300"
                    >
                      <option value="11:00" className="bg-luxury-black text-white">11:00 AM (Lunch)</option>
                      <option value="12:00" className="bg-luxury-black text-white">12:00 PM (Lunch)</option>
                      <option value="13:00" className="bg-luxury-black text-white">01:00 PM (Lunch)</option>
                      <option value="14:00" className="bg-luxury-black text-white">02:00 PM (Lunch)</option>
                      <option value="15:00" className="bg-luxury-black text-white">03:00 PM (Lunch)</option>
                      <option value="18:00" className="bg-luxury-black text-white">06:00 PM (Dinner)</option>
                      <option value="19:00" className="bg-luxury-black text-white">07:00 PM (Dinner)</option>
                      <option value="20:00" className="bg-luxury-black text-white">08:00 PM (Dinner)</option>
                      <option value="21:00" className="bg-luxury-black text-white">09:00 PM (Dinner)</option>
                      <option value="22:00" className="bg-luxury-black text-white">10:00 PM (Dinner)</option>
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-semibold text-gold uppercase tracking-widest block flex items-center space-x-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Special Requests (Optional)</span>
                    </label>
                    <textarea
                      name="specialRequest"
                      rows={3}
                      placeholder="e.g. Birthday celebration layout, pure vegetarian separation, less spicy food, extra high chair..."
                      value={form.specialRequest}
                      onChange={handleChange}
                      className="w-full bg-luxury-brown/50 border border-gold/15 focus:border-gold rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-colors duration-300 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 rounded-sm gold-gradient text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-lg shadow-orange-950/20 hover:opacity-90 cursor-pointer"
                  >
                    Reserve Table Now
                  </button>
                  <p className="text-[10px] text-light-gray/50 mt-3 font-sans font-light">
                    * Instant confirmation ticket is issued. No payment required online.
                  </p>
                </div>
              </motion.form>
            ) : (
              // Booking Ticket Confirmation
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center py-6 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-sm text-light-gray max-w-md">
                    Namaste, <span className="text-gold font-semibold">{form.name}</span>. Your fine dining experience at {BRAND_NAME} is locked.
                  </p>
                </div>

                {/* Simulated Digital Ticket */}
                <div className="w-full max-w-sm border border-gold/30 rounded-sm p-6 bg-luxury-brown/50 relative overflow-hidden backdrop-blur-sm">
                  {/* Decorative Ticket Cuts */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-luxury-black border border-gold/15" />
                  <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-luxury-black border border-gold/15" />

                  <div className="flex items-center justify-between pb-4 border-b border-gold/15">
                    <div className="flex items-center space-x-1.5 text-gold">
                      <Ticket className="w-4 h-4" />
                      <span className="text-xs uppercase font-bold tracking-widest">DINING TICKET</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-white bg-gold/10 border border-gold/25 px-2.5 py-0.5 rounded-sm">
                      {bookingRef}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 text-left text-xs">
                    <div>
                      <p className="text-light-gray/60 uppercase tracking-widest">Date</p>
                      <p className="text-white font-semibold mt-0.5">{form.date}</p>
                    </div>
                    <div>
                      <p className="text-light-gray/60 uppercase tracking-widest">Time</p>
                      <p className="text-white font-semibold mt-0.5">{form.time}</p>
                    </div>
                    <div>
                      <p className="text-light-gray/60 uppercase tracking-widest">Guests</p>
                      <p className="text-white font-semibold mt-0.5">{form.guests} {form.guests === 1 ? "Guest" : "Guests"}</p>
                    </div>
                    <div>
                      <p className="text-light-gray/60 uppercase tracking-widest">Location</p>
                      <p className="text-gold font-semibold mt-0.5">Jhanjharpur AC Section</p>
                    </div>
                  </div>

                  {form.specialRequest && (
                    <div className="pt-3 border-t border-gold/10 text-left text-xs">
                      <p className="text-light-gray/60 uppercase tracking-widest mb-0.5">Special Requests</p>
                      <p className="text-white/80 font-light leading-relaxed">{form.specialRequest}</p>
                    </div>
                  )}
                </div>

                {/* Next Steps CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md pt-4">
                  <button
                    onClick={resetForm}
                    className="w-full sm:w-auto px-6 py-3 rounded-sm border border-gold/30 hover:border-gold text-gold hover:text-white bg-luxury-brown/20 text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                  >
                    Book Another Table
                  </button>
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.whatsapp}?text=Hi%20Mithila%20Restaurant,%20I%20have%20confirmed%20booking%20reference%20${bookingRef}%20for%20${form.guests}%20guests%20on%20${form.date}%20at%20${form.time}.`}
                    target="_blank"
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-sm gold-gradient text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-lg shadow-orange-950/20"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Share on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
