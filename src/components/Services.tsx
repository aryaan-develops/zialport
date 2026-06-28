"use client";

import { useState } from "react";

interface ServiceItem {
  name: string;
  description: string;
  price: string;
}

interface ServiceCategory {
  title: string;
  icon: string;
  items: ServiceItem[];
}

const SERVICES_DATA: ServiceCategory[] = [
  {
    title: "Haircuts & Styling",
    icon: "content_cut",
    items: [
      {
        name: "Signature Haircut",
        description: "A personalized haircut designed to match your face shape, including wash, head massage, and styling.",
        price: "₹1,200",
      },
      {
        name: "Premium Blow-Dry",
        description: "Wash, conditioning, and blow-out styling using premium hair care products.",
        price: "₹750",
      },
      {
        name: "Beard Shaping & Trim",
        description: "Precision beard grooming, razor lining, and hot towel shave treatment.",
        price: "₹600",
      },
      {
        name: "Children's Haircut",
        description: "Gentle wash and haircut for children up to 12 years old.",
        price: "₹450",
      },
    ],
  },
  {
    title: "Colors & Highlights",
    icon: "palette",
    items: [
      {
        name: "Balayage Highlights",
        description: "Hand-painted highlights that blend naturally to create depth and warmth.",
        price: "₹2,800",
      },
      {
        name: "Signature Full Highlights",
        description: "Complete foil highlights to brighten and illuminate your entire hair color.",
        price: "₹2,200",
      },
      {
        name: "Root Tint Retouch",
        description: "Nourishing root color touch-up to cover greys or match existing global color.",
        price: "₹1,400",
      },
      {
        name: "Gloss & Tone Treatment",
        description: "Shine-enhancing glaze to refresh and balance your hair color.",
        price: "₹950",
      },
    ],
  },
  {
    title: "Hair Treatments",
    icon: "spa",
    items: [
      {
        name: "Keratin Smoothing Ritual",
        description: "Premium keratin treatment to eliminate frizz, add shine, and soften curls.",
        price: "₹3,500",
      },
      {
        name: "Moisture & Shine Therapy",
        description: "Deep conditioning treatment using plant extracts to repair dry or damaged hair.",
        price: "₹1,100",
      },
      {
        name: "Scalp Detox Massage",
        description: "Exfoliating scrub and massage to clean the scalp and promote healthy hair growth.",
        price: "₹850",
      },
      {
        name: "Olaplex Bond Repair",
        description: "Strengthening treatment to rebuild and protect hair during color services.",
        price: "₹650",
      },
    ],
  },
];

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="services" className="py-16 md:py-[120px] bg-secondary-container/20 overflow-hidden">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12 md:mb-24">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 block">
            Exquisite Offerings
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] text-on-background gold-line pb-4 font-light">
            Our Services
          </h2>
        </div>

        {/* Tab Headers - horizontally scrollable on mobile */}
        <div className="flex overflow-x-auto flex-nowrap md:justify-center gap-4 md:gap-8 pb-4 mb-12 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
          {SERVICES_DATA.map((category, idx) => (
            <button
              key={category.title}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-3 px-6 py-4 rounded-none font-sans text-xs uppercase tracking-[0.2em] border transition-all duration-300 cursor-pointer whitespace-nowrap ${
                activeTab === idx
                  ? "border-primary bg-primary text-on-primary shadow-lg shadow-primary/10"
                  : "border-primary/20 bg-surface text-secondary hover:border-primary/60 hover:text-primary"
              }`}
            >
              <span className="material-symbols-outlined text-lg">{category.icon}</span>
              {category.title}
            </button>
          ))}
        </div>

        {/* Service List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          {SERVICES_DATA[activeTab].items.map((item, index) => (
            <div
              key={item.name}
              className="group bg-surface p-6 md:p-10 border border-primary/10 hover:border-primary/40 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2 mb-4">
                <h3 className="font-serif text-base md:text-xl text-on-background font-medium">
                  {item.name}
                </h3>
                <div className="dotted-connector hidden sm:block" />
                <span className="font-serif text-base md:text-lg text-primary font-light whitespace-nowrap">
                  {item.price}
                </span>
              </div>
              <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed max-w-[95%]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 text-center">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto border border-primary px-10 py-5 rounded-none font-sans text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-on-primary transition-all duration-500 cursor-pointer active:scale-95"
          >
            Book An Appointment
          </button>
        </div>
      </div>
    </section>
  );
}
