"use client";

import { useEffect, useState, useRef } from "react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  
  const navContainerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      // Smart navbar headroom (hide on scroll down, reveal on scroll up)
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Section Observer for active link tracking
  useEffect(() => {
    const sections = ["home", "services", "philosophy", "advisor", "lookbook"];
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0.1,
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Update sliding indicator line position
  useEffect(() => {
    if (!navContainerRef.current) return;
    
    // Find the active link element in DOM
    const activeLinkEl = navContainerRef.current.querySelector(
      `a[href="#${activeSection === "home" ? "" : activeSection}"]`
    ) as HTMLElement;

    if (activeLinkEl) {
      setIndicatorStyle({
        left: activeLinkEl.offsetLeft,
        width: activeLinkEl.offsetWidth,
      });
    } else {
      setIndicatorStyle({ left: 0, width: 0 });
    }
  }, [activeSection]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-surface/85 backdrop-blur-md border-b border-primary/10 ${
        isScrolled ? "py-3 shadow-md shadow-primary/5" : "py-5"
      } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="flex justify-between items-center w-full px-4 md:px-margin-desktop max-w-container-max mx-auto">
        <a href="#" className="font-serif text-lg sm:text-2xl tracking-[0.2em] text-primary font-light">
          ZIAULHAIRPORT
        </a>
        
        {/* Navigation Links container */}
        <div ref={navContainerRef} className="relative hidden md:flex items-center gap-12 py-1">
          <a
            className={`transition-colors duration-300 font-sans text-xs uppercase tracking-[0.2em] pb-1 ${
              activeSection === "home" ? "text-primary font-medium" : "text-secondary hover:text-primary"
            }`}
            href="#"
          >
            Home
          </a>
          <a
            className={`transition-colors duration-300 font-sans text-xs uppercase tracking-[0.2em] pb-1 ${
              activeSection === "services" ? "text-primary font-medium" : "text-secondary hover:text-primary"
            }`}
            href="#services"
          >
            Services
          </a>
          <a
            className={`transition-colors duration-300 font-sans text-xs uppercase tracking-[0.2em] pb-1 ${
              activeSection === "philosophy" ? "text-primary font-medium" : "text-secondary hover:text-primary"
            }`}
            href="#philosophy"
          >
            Philosophy
          </a>
          <a
            className={`transition-colors duration-300 font-sans text-xs uppercase tracking-[0.2em] pb-1 ${
              activeSection === "advisor" ? "text-primary font-medium" : "text-secondary hover:text-primary"
            }`}
            href="#advisor"
          >
            Style Advisor
          </a>
          <a
            className={`transition-colors duration-300 font-sans text-xs uppercase tracking-[0.2em] pb-1 ${
              activeSection === "lookbook" ? "text-primary font-medium" : "text-secondary hover:text-primary"
            }`}
            href="#lookbook"
          >
            Lookbook
          </a>

          {/* Sliding active border underline indicator */}
          <div
            className="absolute bottom-0 h-[1px] bg-primary transition-all duration-300 ease-out"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
            }}
          />
        </div>

        <button
          onClick={onOpenBooking}
          className="border border-primary/40 px-4 py-2 md:px-6 md:py-3 rounded-none font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary-container/10 transition-all duration-300 active:scale-95 cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </nav>
  );
}
