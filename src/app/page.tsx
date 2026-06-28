"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import StyleAdvisor from "@/components/StyleAdvisor";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import CameraModal from "@/components/CameraModal";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState("");

  const handleOpenBooking = (serviceName: string = "") => {
    setSelectedServiceForBooking(serviceName);
    setIsBookingOpen(true);
  };

  const handleBookFromCamera = (serviceName: string) => {
    setIsCameraOpen(false);
    handleOpenBooking(serviceName);
  };

  return (
    <>
      <Navbar onOpenBooking={() => handleOpenBooking("")} />
      <main className="min-h-screen bg-background">
        <div id="home">
          <Hero onOpenBooking={() => handleOpenBooking("")} />
        </div>
        
        <Philosophy />
        <Services onOpenBooking={() => handleOpenBooking("")} />
        <StyleAdvisor />
        <Gallery />
        
        {/* Call to Action Section */}
        <section className="relative py-24 md:py-32 overflow-hidden bg-secondary-container/10 border-t border-b border-primary/10">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop text-center relative z-10">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="font-serif text-3xl md:text-[40px] text-on-background font-light">
                Ready for your transformation?
              </h2>
              <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed max-w-md mx-auto">
                Book your appointment at ZIAULHAIRPORT and step into a world of curated beauty.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => handleOpenBooking("")}
                  className="bg-primary-container text-on-primary-container px-12 py-5 rounded-none font-sans text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary-container/20 hover:bg-primary hover:text-white transition-all duration-500 active:scale-95 cursor-pointer"
                >
                  Book an Appointment
                </button>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-24 h-24 border-t border-l border-primary/10 -translate-x-1/2 -translate-y-1/2 hidden md:block" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-primary/10 translate-x-1/2 translate-y-1/2 hidden md:block" />
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Floating Camera Button (Virtual Mirror) */}
        <button
          onClick={() => setIsCameraOpen(true)}
          className="bg-primary hover:bg-primary/95 text-on-primary p-3 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer"
          aria-label="Try Hair Styles (Virtual Mirror)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 fill-none text-white animate-pulse"
          >
            {/* Top bump */}
            <path d="M 9.5,8 L 11,5.5 H 13 L 14.5,8" />
            {/* Top-left corner bracket */}
            <path d="M 5,12.5 V 11.5 A 3,3 0 0 1 8,8.5 H 9.5" />
            {/* Top-right corner bracket */}
            <path d="M 14.5,8.5 H 16 A 3,3 0 0 1 19,11.5 V 12.5" />
            {/* Left side dash */}
            <path d="M 5,14.5 V 16.5" />
            {/* Right side dash */}
            <path d="M 19,14.5 V 16.5" />
            {/* Bottom-left corner bracket */}
            <path d="M 5,18.5 V 19.5 A 3,3 0 0 0 8,22.5 H 10" />
            {/* Bottom-right corner bracket */}
            <path d="M 14,22.5 H 16 A 3,3 0 0 0 19,19.5 V 18.5" />
            {/* Center lens circle */}
            <circle cx="12" cy="15.5" r="3" />
          </svg>
        </button>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/916205763434"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20BA5A] p-3 rounded-full shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer"
          aria-label="Contact on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            className="w-5 h-5 fill-white"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 496l133.9-35.1c32.7 17.9 69.4 27.3 107.1 27.3 122.4 0 222-99.6 222-222 0-59.3-23.2-115-65.1-156.9zM223.9 448c-33.2 0-65.7-8.9-94-25.7l-6.7-4-79.8 20.9 21.3-77.8-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 54 81.2 54 130.4 0 101.7-82.8 184.5-184.6 184.5zm100.9-138c-5.5-2.8-32.6-16.1-37.7-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.6-13.4 37.2-26.3 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
        </a>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={selectedServiceForBooking}
      />

      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onBookStyle={handleBookFromCamera}
      />
    </>
  );
}
