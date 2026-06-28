"use client";

const LOOKBOOK_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop",
    title: "The Editorial Bob",
    category: "Precision Cut",
  },
  {
    url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop",
    title: "Platinum Balayage",
    category: "Artistic Color",
  },
  {
    url: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop",
    title: "Minimalist Sanctuary",
    category: "Studio Vibe",
  },
  {
    url: "https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?q=80&w=800&auto=format&fit=crop",
    title: "Modern Textures",
    category: "Mens Grooming",
  },
];

export default function Gallery() {
  return (
    <section id="lookbook" className="py-16 md:py-[120px] bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12 md:mb-24">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 block">
            Visual Inspiration
          </span>
          <h2 className="font-serif text-3xl md:text-[40px] text-on-background gold-line pb-4 font-light">
            The Studio Lookbook
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {LOOKBOOK_IMAGES.map((img, index) => (
            <div
              key={index}
              className="group relative overflow-hidden aspect-[3/4] border border-primary/10 bg-secondary-container/10"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-primary mb-1">
                  {img.category}
                </span>
                <h4 className="font-serif text-base md:text-lg text-white font-light mb-2">
                  {img.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
