"use client";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-primary/10 w-full py-16">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="font-serif text-2xl tracking-[0.2em] text-primary">
            ZIAULHAIRPORT
          </div>
          <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed max-w-xs">
            Luxury Hair Artistry & Grooming Studio. We design haircuts and colors that match your unique face shape, hair type, and lifestyle.
          </p>
        </div>

        {/* Location & Contact */}
        <div className="space-y-4">
          <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The Studio
          </h4>
          <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed">
            Sector 4, Bokaro Steel City,<br />
            Jharkhand, India
          </p>
          <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed">
            Phone: <a href="tel:+916205763434" className="hover:text-primary transition-colors font-medium">+91 6205763434</a>
          </p>
        </div>

        {/* Hours & Socials */}
        <div className="space-y-4">
          <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Hours & Socials
          </h4>
          <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed">
            Monday — Sunday: 9:00 AM — 8:00 PM
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="https://www.instagram.com/ziaulhairport/"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-sm">camera</span>
            </a>
            <a
              href="#"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
            <a
              href="mailto:appointments@ziaulhairport.com"
              className="h-10 w-10 flex items-center justify-center rounded-full border border-primary/20 text-primary hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              <span className="material-symbols-outlined text-sm">mail</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop border-t border-primary/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-secondary opacity-60">
          © 2026 ZIAULHAIRPORT. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6">
          <a href="#" className="font-sans text-[10px] uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors opacity-60">
            Privacy Policy
          </a>
          <a href="#" className="font-sans text-[10px] uppercase tracking-[0.15em] text-secondary hover:text-primary transition-colors opacity-60">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
