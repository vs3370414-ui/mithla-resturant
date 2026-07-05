import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import VegNonVegSplit from "./components/VegNonVegSplit";
import ChefSection from "./components/ChefSection";
import WhyChooseUs from "./components/WhyChooseUs";
import GallerySection from "./components/GallerySection";
import TestimonialsSection from "./components/TestimonialsSection";
import ReservationSection from "./components/ReservationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  return (
    <div className="relative min-h-screen bg-luxury-black text-white selection:bg-gold selection:text-luxury-black">
      {/* 1. Preloader Screen on Entry */}
      <LoadingScreen />

      {/* 2. Primary Layout Elements */}
      <Navbar />

      <main className="pb-16 md:pb-0">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <AboutSection />

        {/* Dynamic Menu Section */}
        <MenuSection />

        {/* Dual Kitchen Split Section */}
        <VegNonVegSplit />

        {/* Chef Section */}
        <ChefSection />

        {/* Wholesome Commitment Checklist */}
        <WhyChooseUs />

        {/* Masonry Image Gallery */}
        <GallerySection />

        {/* Guest Reviews Carousel */}
        <TestimonialsSection />

        {/* Luxury Booking Ticketing */}
        <ReservationSection />

        {/* Google Maps & Phone Contact Panel */}
        <ContactSection />
      </main>

      {/* Footer Block */}
      <Footer />

      {/* Responsive Floating Dial Panel & Mobile Action Bar */}
      <FloatingActions />
    </div>
  );
}
