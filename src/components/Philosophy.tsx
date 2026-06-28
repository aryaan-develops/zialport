"use client";

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-16 md:py-[120px] bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="relative">
          <div className="aspect-[4/5] bg-secondary-container/20 overflow-hidden border border-primary/10">
            <img
              className="w-full h-full object-cover transition-transform duration-[6000ms] hover:scale-105"
              alt="Meticulous haircut styling session"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYLbkoF6-3uIxYXiiUxkRiB8AGGkiWjHejUzD64bHRE-OIsFVZgXOndqkSqC-85Ic_7iszLs_Cc1S0qeblw0NjVwXphSapSvP4UOugeEW-XCKR3DfY6dBFwKPOtktCQF4K-YsnZ3GzNlllvmRU6mymEDqc4zFsAcOptouI_wHcBSksbJrp9-DZcEOvjqTe0luUd4BJsgkn0XhrT9wBLnkHjaoFPS7PtkaLLtGBHXs_jFEDR9ELhni9aFnpulTlG1Z-JBIfSvrJ2nM"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-64 border border-primary/20 bg-surface hidden lg:block -z-10" />
        </div>
        
        <div className="space-y-6 md:space-y-8">
          <h2 className="font-serif text-3xl md:text-[40px] text-on-background leading-tight font-light">
            The Art of a <br />
            <span className="text-primary italic font-normal">Precision Cut</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
            We believe a great haircut starts with understanding you—your face shape, your hair's natural wave, and how much time you want to spend styling it every day.
          </p>
          <p className="font-sans text-sm sm:text-base text-secondary leading-relaxed">
            Our master stylists check all these details before using any scissors. We design simple, modern cuts that look beautiful, are easy to style at home, and grow out naturally.
          </p>
          <div className="pt-2">
            <a
              href="#services"
              className="inline-block border-b border-primary text-primary font-sans text-xs uppercase tracking-[0.2em] py-2 hover:opacity-75 transition-all"
            >
              See Our Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
