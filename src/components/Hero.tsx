"use client";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-85"
        >
          <source src="/hero-vi.mp4" type="video/mp4" />
        </video>
        {/* Semi-translucent overlay to ensure maximum readability */}
        <div className="absolute inset-0 bg-surface/50 backdrop-blur-[1px] luxury-gradient" />
      </div>

      <div className="relative z-10 w-full px-4 md:px-margin-desktop max-w-container-max mx-auto text-center md:text-left mt-16">
        <div className="max-w-2xl mx-auto md:mx-0">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-6 block">
            ZIAULHAIRPORT STUDIO
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[64px] text-[#1c1b1b] mb-8 leading-[1.2] font-light">
            The Best Haircut <br />
            <span className="italic font-normal text-primary">For Your Face Shape</span>
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#313030] mb-10 max-w-lg leading-relaxed font-medium">
            We design haircuts and colors that match your unique face shape, hair type, and personal style. Simple, modern, and clean.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start items-center">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-primary px-10 py-5 rounded-none font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 transition-all duration-300 shadow-xl shadow-primary/10 active:scale-95 cursor-pointer"
            >
              Book an Appointment
            </button>
            <a
              href="#advisor"
              className="group flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-primary hover:gap-5 transition-all cursor-pointer font-semibold"
            >
              Find Your Style
              <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
                east
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
