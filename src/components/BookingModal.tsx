"use client";

import { useEffect, useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

const AVAILABLE_SERVICES = [
  { name: "Signature Haircut", category: "Styling", price: "₹1,200" },
  { name: "Premium Blow-Dry", category: "Styling", price: "₹750" },
  { name: "Balayage Highlights", category: "Colors", price: "₹2,800" },
  { name: "Signature Full Highlights", category: "Colors", price: "₹2,200" },
  { name: "Keratin Smoothing Ritual", category: "Treatments", price: "₹3,500" },
  { name: "Moisture & Shine Therapy", category: "Treatments", price: "₹1,100" },
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
];

export default function BookingModal({ isOpen, onClose, initialService }: BookingModalProps) {
  const [modalMode, setModalMode] = useState<"book" | "check">("book");
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || "");
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);
  const [selectedTime, setSelectedTime] = useState("");
  const [minDate, setMinDate] = useState("");
  const [bookingRef, setBookingRef] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  // Search/Lookup state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<any[] | null>(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  if (!isOpen) return null;

  const handleNextStep = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && (!selectedDate || !selectedTime)) return;
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mock booking details
    const ref = `ZHP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: ref,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      ...formData,
      status: "Confirmed",
    };

    // Save in LocalStorage
    try {
      const stored = localStorage.getItem("ziaulhairport_bookings");
      const bookings = stored ? JSON.parse(stored) : [];
      localStorage.setItem("ziaulhairport_bookings", JSON.stringify([...bookings, newBooking]));
    } catch (err) {
      console.error("Failed to save booking:", err);
    }

    setBookingRef(ref);
    setStep(4); // Success screen
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    try {
      const stored = localStorage.getItem("ziaulhairport_bookings");
      const bookings = stored ? JSON.parse(stored) : [];
      const results = bookings.filter(
        (b: any) => b.id.toLowerCase() === query || b.email.toLowerCase() === query
      );
      setSearchResult(results);
    } catch (err) {
      console.error("Search failed:", err);
      setSearchResult([]);
    }
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedService("");
    setSelectedDate("");
    setSelectedTime("");
    setBookingRef("");
    setFormData({ name: "", email: "", phone: "", notes: "" });
    setSearchQuery("");
    setSearchResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-on-background/40 backdrop-blur-sm transition-opacity"
        onClick={resetBooking}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-surface border border-primary/20 p-6 md:p-10 shadow-2xl transition-all duration-300 z-10 max-h-[90vh] overflow-y-auto">
        <button
          onClick={resetBooking}
          className="absolute top-6 right-6 text-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Tab Headers (Toggle Book / Check) */}
        {step < 4 && (
          <div className="flex gap-6 border-b border-primary/10 pb-4 mb-6">
            <button
              onClick={() => {
                setModalMode("book");
                setSearchResult(null);
              }}
              className={`font-sans text-xs uppercase tracking-[0.2em] transition-all cursor-pointer pb-2 ${
                modalMode === "book"
                  ? "border-b border-primary text-primary font-semibold"
                  : "text-secondary hover:text-primary"
              }`}
            >
              Book Appointment
            </button>
            <button
              onClick={() => setModalMode("check")}
              className={`font-sans text-xs uppercase tracking-[0.2em] transition-all cursor-pointer pb-2 ${
                modalMode === "check"
                  ? "border-b border-primary text-primary font-semibold"
                  : "text-secondary hover:text-primary"
              }`}
            >
              Check Booking
            </button>
          </div>
        )}

        {/* --- BOOK MODE --- */}
        {modalMode === "book" && (
          <>
            {step < 4 && (
              <div className="mb-6">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Step {step} of 3
                </span>
                <div className="flex gap-2 mt-2">
                  <div className={`h-[2px] flex-1 transition-all ${step >= 1 ? "bg-primary" : "bg-primary/20"}`} />
                  <div className={`h-[2px] flex-1 transition-all ${step >= 2 ? "bg-primary" : "bg-primary/20"}`} />
                  <div className={`h-[2px] flex-1 transition-all ${step >= 3 ? "bg-primary" : "bg-primary/20"}`} />
                </div>
              </div>
            )}

            {/* Step 1: Service */}
            {step === 1 && (
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-on-background font-light mb-6">
                  Select a Service
                </h3>
                <div className="space-y-4 max-h-[250px] md:max-h-[300px] overflow-y-auto pr-2">
                  {AVAILABLE_SERVICES.map((service) => (
                    <label
                      key={service.name}
                      className={`flex items-center justify-between p-4 border transition-all cursor-pointer ${
                        selectedService === service.name
                          ? "border-primary bg-primary-container/10"
                          : "border-primary/15 hover:border-primary/40 bg-surface-container-lowest"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="service"
                          checked={selectedService === service.name}
                          onChange={() => setSelectedService(service.name)}
                          className="accent-primary h-4 w-4"
                        />
                        <div className="text-left">
                          <span className="block font-sans text-xs md:text-sm text-on-background font-medium">
                            {service.name}
                          </span>
                          <span className="block font-sans text-[10px] text-secondary uppercase tracking-[0.1em] mt-0.5">
                            {service.category}
                          </span>
                        </div>
                      </div>
                      <span className="font-serif text-xs md:text-sm text-primary">{service.price}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    disabled={!selectedService}
                    onClick={handleNextStep}
                    className="bg-primary px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-on-background font-light mb-6">
                  Select Date & Time
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      min={minDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-3">
                      Available Times
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {TIME_SLOTS.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`py-3 text-center border font-sans text-xs uppercase tracking-[0.1em] transition-all cursor-pointer ${
                            selectedTime === time
                              ? "border-primary bg-primary text-on-primary"
                              : "border-primary/20 hover:border-primary/60 text-secondary"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="border border-primary/20 px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-secondary hover:border-primary/60 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    disabled={!selectedDate || !selectedTime}
                    onClick={handleNextStep}
                    className="bg-primary px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Contact details */}
            {step === 3 && (
              <form onSubmit={handleSubmit}>
                <h3 className="font-serif text-xl md:text-2xl text-on-background font-light mb-6">
                  Your Details
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 6205763434"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                      Special Styling Preferences / Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Layers, natural trim, hair wave notes..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="border border-primary/20 px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-secondary hover:border-primary/60 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-primary px-8 py-4 font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 transition-all cursor-pointer"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="text-center py-6">
                <span className="material-symbols-outlined text-primary text-6xl mb-6">
                  check_circle
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-on-background font-light mb-4">
                  Appointment Booked
                </h3>
                <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed mb-6 max-w-sm mx-auto">
                  Thank you, <span className="font-semibold">{formData.name}</span>. Your appointment has been secured!
                </p>
                <div className="bg-secondary-container/20 p-6 border border-primary/10 text-left mb-8 max-w-sm mx-auto space-y-3 font-sans text-xs text-secondary">
                  <div>
                    <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Booking ID:</span>
                    <span className="text-[#1c1b1b] font-mono text-sm font-semibold">{bookingRef}</span>
                  </div>
                  <div>
                    <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Service:</span>
                    <span className="text-[#1c1b1b]">{selectedService}</span>
                  </div>
                  <div>
                    <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Scheduled Slot:</span>
                    <span className="text-[#1c1b1b]">{selectedDate} at {selectedTime}</span>
                  </div>
                </div>
                <button
                  onClick={resetBooking}
                  className="bg-primary px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </>
        )}

        {/* --- CHECK MODE --- */}
        {modalMode === "check" && (
          <div>
            <h3 className="font-serif text-xl md:text-2xl text-on-background font-light mb-6">
              Check Appointment Details
            </h3>
            
            <form onSubmit={handleSearch} className="space-y-6">
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-primary mb-2">
                  Enter Booking ID or Email
                </label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    required
                    placeholder="e.g. ZHP-1042 or email@example.com"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-0 border-b border-primary/25 focus:border-primary focus:ring-0 pb-2 text-on-background font-sans text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-primary px-6 py-3 font-sans text-[10px] uppercase tracking-[0.2em] text-on-primary hover:bg-primary/95 transition-all cursor-pointer"
                  >
                    Search
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-8">
              {searchResult !== null && (
                <>
                  {searchResult.length > 0 ? (
                    <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2">
                      <p className="font-sans text-xs text-primary font-semibold">
                        Found {searchResult.length} appointment(s):
                      </p>
                      {searchResult.map((b) => (
                        <div
                          key={b.id}
                          className="bg-secondary-container/20 p-6 border border-primary/15 space-y-3 font-sans text-xs text-secondary"
                        >
                          <div className="flex justify-between items-baseline border-b border-primary/10 pb-2 mb-2">
                            <span className="font-mono text-sm font-semibold text-[#1c1b1b]">{b.id}</span>
                            <span className="bg-primary/10 text-primary text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 font-bold">
                              {b.status}
                            </span>
                          </div>
                          <div>
                            <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Client:</span>
                            <span className="text-[#1c1b1b]">{b.name}</span>
                          </div>
                          <div>
                            <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Service:</span>
                            <span className="text-[#1c1b1b]">{b.service}</span>
                          </div>
                          <div>
                            <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Date & Time:</span>
                            <span className="text-[#1c1b1b]">{b.date} at {b.time}</span>
                          </div>
                          {b.notes && (
                            <div>
                              <span className="font-bold text-primary block uppercase tracking-[0.1em] text-[10px] mb-0.5">Notes:</span>
                              <span className="text-[#1c1b1b] italic">"{b.notes}"</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 border border-primary/10 bg-secondary-container/10">
                      <span className="material-symbols-outlined text-primary/40 text-4xl mb-2">
                        info
                      </span>
                      <p className="font-sans text-xs text-secondary">
                        No appointments found matching that ID or email.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
