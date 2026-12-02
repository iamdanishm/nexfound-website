"use client";

export default function Hero() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      const offset = 85;
      const pos = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-40 lg:pt-40 pb-16 sm:pb-24 overflow-hidden bg-transparent"
    >
      {/* Studio Ambient Center Warmth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(223,202,159,0.045)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="container-custom relative z-10 text-center">
        {/* 1. Technical Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#DFCA9F]/20 bg-[#DFCA9F]/[0.05] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DFCA9F] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#DFCA9F] font-semibold">
            Predictable 30-Day Production Sprints
          </span>
        </div>

        {/* 2. Grand Headline (Renders Immediately for Fast LCP) */}
        <div className="pb-2 mb-4 sm:mb-6">
          <h1 className="text-3xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-display font-bold tracking-normal text-white leading-[1.1] sm:leading-[1.08] max-w-5xl mx-auto text-balance">
            Turn your product idea into a{" "}
            <span className="relative inline-block italic text-gold-shimmer px-1.5 sm:px-2 font-bold pr-2.5 sm:pr-3.5">
              live, payment-ready
              <span className="absolute -bottom-1 left-1 right-2 h-[2px] bg-gradient-to-r from-transparent via-[#DFCA9F]/60 to-transparent pointer-events-none" />
            </span>{" "}
            MVP in 30 days.
          </h1>
        </div>

        {/* 3. Punchy Subhead */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-9 font-normal">
          We architect, design, and ship production-grade Web &amp; Mobile MVPs for ambitious founders. Fixed timeline. 100% source code &amp; IP ownership.
        </p>

        {/* 4. Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10 w-full max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="w-full sm:w-auto btn-primary py-4 px-8 text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 group cursor-pointer kinetic-btn shadow-[0_12px_40px_rgba(223,202,159,0.4)] hover:shadow-[0_18px_50px_rgba(223,202,159,0.55)] transition-shadow whitespace-nowrap"
          >
            <span>Start Your 30-Day Sprint</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 font-bold">
              →
            </span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("#work")}
            className="w-full sm:w-auto btn-secondary py-4 px-7 text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer kinetic-btn hover:border-white/30 transition-all whitespace-nowrap"
          >
            <span>See Shipped Work</span>
            <span className="text-zinc-500">↓</span>
          </button>
        </div>

        {/* 5. Quick Guarantees Pill Bar */}
        <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span className="text-[#DFCA9F]">✓</span> 30-Day Fixed-Timeline MVP
          </span>
          <span className="text-zinc-700 hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span className="text-[#DFCA9F]">✓</span> Fixed Fees From ₹1.49L
          </span>
          <span className="text-zinc-700 hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5 hover:text-white transition-colors">
            <span className="text-[#DFCA9F]">✓</span> 100% Code &amp; IP Ownership
          </span>
        </div>
      </div>
    </section>
  );
}
