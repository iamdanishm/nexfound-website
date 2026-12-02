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
      className="relative pt-28 sm:pt-36 pb-10 sm:pb-14 overflow-hidden bg-transparent"
    >
      {/* Subtle Apple-style Monochrome Spotlight */}
      <div
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.075) 0%, rgba(255, 255, 255, 0.02) 45%, transparent 72%)",
        }}
      />

      <div className="container-custom relative z-10 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-[#D1D1D6] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
          <span>Custom Apps &amp; Software for Non-Technical Founders</span>
        </div>

        {/* Apple-Style Crisp Gradient Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-semibold tracking-tight leading-[1.06] max-w-4xl mx-auto text-balance mb-5">
          <span className="text-white">Turn your idea into a real app. </span>
          <span className="bg-gradient-to-b from-white via-[#F5F5F7] to-[#8E8E93] bg-clip-text text-transparent">
            Own everything from Day 1.
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-lg text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed mb-8 font-normal">
          Web apps, mobile apps, and internal business tools built directly in your own accounts. No full-time tech team needed, and no paying ₹5L+ upfront to an agency.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 w-full max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => scrollToSection("#estimator")}
            className="w-full sm:w-auto btn-primary py-3.5 px-7 text-sm whitespace-nowrap"
          >
            <span>Estimate Your Scope &amp; Cost</span>
            <span>→</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("#process")}
            className="w-full sm:w-auto btn-secondary py-3.5 px-7 text-sm whitespace-nowrap"
          >
            <span>How Milestone Protection Works</span>
          </button>
        </div>

        {/* Compact Apple-Style Key Protections Strip */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="p-4 rounded-2xl bg-[#0A0A0C] border border-white/10">
            <div className="text-xs font-mono text-[#8E8E93] uppercase tracking-wider">
              Fair Starting Floor
            </div>
            <div className="text-base font-display font-semibold text-white mt-1">
              From ₹45,000
            </div>
            <div className="text-xs text-[#A1A1A6] mt-0.5">
              Priced by what you need, never padded with extras.
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A0A0C] border border-white/10">
            <div className="text-xs font-mono text-[#8E8E93] uppercase tracking-wider">
              Milestone Protection
            </div>
            <div className="text-base font-display font-semibold text-white mt-1">
              40% · 30% · 30%
            </div>
            <div className="text-xs text-[#A1A1A6] mt-0.5">
              Pay only as you see real working progress.
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A0A0C] border border-white/10">
            <div className="text-xs font-mono text-[#8E8E93] uppercase tracking-wider">
              Zero Lock-In
            </div>
            <div className="text-base font-display font-semibold text-white mt-1">
              Day-1 Ownership
            </div>
            <div className="text-xs text-[#A1A1A6] mt-0.5">
              All code and accounts stay in your name.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
