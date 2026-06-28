"use client";

import { useState } from "react";

interface Hairstyle {
  name: string;
  faceShapes: string[];
  length: "short" | "medium" | "long";
  type: "straight" | "wavy" | "curly";
  description: string;
  stylingTip: string;
  image: string;
}

const HAIRSTYLES_DATA: Hairstyle[] = [
  {
    name: "Classic Layered Lob",
    faceShapes: ["oval", "round", "diamond"],
    length: "medium",
    type: "wavy",
    description: "A shoulder-length cut with soft layers that frame the face beautifully without adding bulk.",
    stylingTip: "Blow-dry with a round brush for soft, natural volume at the roots.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Textured Crop",
    faceShapes: ["round", "square"],
    length: "short",
    type: "wavy",
    description: "Adds vertical height at the top to elongate round faces and soften sharp, square jawlines.",
    stylingTip: "Apply a small amount of texturizing paste to dry hair to define ends.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sleek Straight Bob",
    faceShapes: ["oval", "heart"],
    length: "short",
    type: "straight",
    description: "A sharp, chin-length bob with clean lines that accentuates cheekbones and draws focus to lips.",
    stylingTip: "Use a flat iron and apply a shine spray for a glassy, high-fashion finish.",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Long Beachy Waves",
    faceShapes: ["square", "diamond", "heart"],
    length: "long",
    type: "wavy",
    description: "Soft, flowing waves that cascade downwards, softening angular jaws and framing cheekbones.",
    stylingTip: "Use a wide-barrel curling wand and shake waves out with your fingers.",
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Voluminous Curly Shag",
    faceShapes: ["oval", "diamond", "square"],
    length: "medium",
    type: "curly",
    description: "Retro layers with curtain-like bangs that celebrate natural curls and add width to diamond shapes.",
    stylingTip: "Diffuse curls upside down and apply curl cream on damp hair.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Pixie Cut",
    faceShapes: ["oval", "heart"],
    length: "short",
    type: "straight",
    description: "A daring, ultra-short cut that highlights clean necklines and makes eyes pop.",
    stylingTip: "Use a light styling wax on tips to prevent flatness.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop",
  },
];

const FACE_SHAPES = [
  { id: "oval", name: "Oval", desc: "Longer than wide with soft jawline" },
  { id: "round", name: "Round", desc: "Equal length and width with soft curves" },
  { id: "square", name: "Square", desc: "Strong jawline with straight sides" },
  { id: "heart", name: "Heart", desc: "Wide forehead with pointed chin" },
  { id: "diamond", name: "Diamond", desc: "Wide cheekbones with narrow chin and brow" },
];

export default function StyleAdvisor() {
  const [selectedShape, setSelectedShape] = useState("oval");
  const [selectedLength, setSelectedLength] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");

  const filteredStyles = HAIRSTYLES_DATA.filter((style) => {
    const matchesShape = style.faceShapes.includes(selectedShape);
    const matchesLength = selectedLength === "all" || style.length === selectedLength;
    const matchesType = selectedType === "all" || style.type === selectedType;
    return matchesShape && matchesLength && matchesType;
  });

  return (
    <section id="advisor" className="py-16 md:py-[120px] bg-secondary-container/10 border-t border-b border-primary/10">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 block">
            Face Shape Filter
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] text-on-background gold-line pb-4 font-light">
            Hairstyle Advisor
          </h2>
          <p className="font-sans text-sm text-secondary max-w-md mx-auto mt-4 leading-relaxed">
            Select your face shape and filter by hair length or type to find the perfect haircut for you.
          </p>
        </div>

        {/* Face Shape Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-12">
          {FACE_SHAPES.map((shape) => (
            <button
              key={shape.id}
              onClick={() => setSelectedShape(shape.id)}
              className={`p-6 border text-center transition-all duration-300 rounded-none cursor-pointer flex flex-col justify-between h-full ${
                selectedShape === shape.id
                  ? "border-primary bg-primary-container/10 shadow-lg shadow-primary/5"
                  : "border-primary/10 bg-surface hover:border-primary/40"
              }`}
            >
              <div>
                <span className="block font-serif text-lg text-on-background font-medium mb-2">
                  {shape.name}
                </span>
                <span className="block font-sans text-[10px] text-secondary leading-normal">
                  {shape.desc}
                </span>
              </div>
              <div
                className={`w-3 h-3 border rounded-full mx-auto mt-4 transition-all ${
                  selectedShape === shape.id ? "bg-primary border-primary" : "border-primary/30"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 bg-surface p-6 border border-primary/10">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-secondary">
              Length:
            </label>
            <select
              value={selectedLength}
              onChange={(e) => setSelectedLength(e.target.value)}
              className="bg-transparent border-0 border-b border-primary/20 text-on-background font-sans text-xs uppercase tracking-[0.1em] focus:ring-0 focus:border-primary pb-1 cursor-pointer w-full sm:w-32 focus:outline-none"
            >
              <option value="all">All Lengths</option>
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-secondary">
              Hair Type:
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-transparent border-0 border-b border-primary/20 text-on-background font-sans text-xs uppercase tracking-[0.1em] focus:ring-0 focus:border-primary pb-1 cursor-pointer w-full sm:w-32 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="straight">Straight</option>
              <option value="wavy">Wavy</option>
              <option value="curly">Curly</option>
            </select>
          </div>
        </div>

        {/* Hairstyles Grid */}
        {filteredStyles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStyles.map((style) => (
              <div
                key={style.name}
                className="group bg-surface border border-primary/10 hover:border-primary/40 transition-all duration-500 flex flex-col justify-between h-full hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-secondary-container/10 relative">
                  <img
                    src={style.image}
                    alt={style.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 text-[9px] uppercase tracking-[0.15em] font-sans font-semibold">
                    {style.length} • {style.type}
                  </div>
                </div>
                
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg md:text-xl text-on-background mb-3 font-medium">
                      {style.name}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-secondary leading-relaxed mb-4">
                      {style.description}
                    </p>
                  </div>
                  <div className="border-t border-primary/10 pt-4 mt-auto">
                    <span className="block font-sans text-[9px] uppercase tracking-[0.15em] text-primary font-semibold mb-1">
                      Styling Tip
                    </span>
                    <p className="font-sans text-[11px] md:text-xs text-secondary italic leading-relaxed">
                      {style.stylingTip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface border border-primary/5">
            <span className="material-symbols-outlined text-primary/40 text-5xl mb-4">
              search_off
            </span>
            <p className="font-sans text-sm text-secondary">
              No matching hairstyles found. Try changing your length or hair type filters!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
