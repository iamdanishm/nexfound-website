"use client";

import ScrollReveal from "./scroll-reveal";
const QUOTE_FACTORS = [
  {
    id: "workflow",
    name: "What people need to do",
    summary: "A booking form can be simple. Adding staff schedules, approvals, and reminders changes the work involved.",
    examples: ["Screens and user journeys", "Customer and team access", "Reports and admin tools"],
  },
  {
    id: "platform",
    name: "Where it needs to work",
    summary: "We’ll help you decide whether a mobile-friendly web app covers your first release or you need a dedicated app.",
    examples: ["Web, iOS, and Android", "Offline access", "Device features like GPS"],
  },
  {
    id: "integrations",
    name: "What it connects to",
    summary: "We check which services you already use and how your software needs to exchange data with them.",
    examples: ["Payments and subscriptions", "WhatsApp and email reminders", "Existing software and data imports"],
  },
];

export default function SprintPricing() {
  return (
    <section
      id="pricing"
      className="relative py-10 sm:py-14 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12">
            <ScrollReveal variant="fade-lift">
              <div className="studio-badge mb-3.5">
                <span>How We Quote</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-3">
              <span className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7]">
                What goes into your quote?
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={80}>
              <p className="text-sm sm:text-base text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed">
                Tell us the main task your software should make easier. We’ll review these three areas with you and agree on a fixed price for the work before coding begins.
              </p>
            </ScrollReveal>
          </div>

          {/* Quote factors */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {QUOTE_FACTORS.map((factor, idx) => (
              <ScrollReveal key={factor.id} variant="fade-lift" delay={80 + idx * 80}>
                <div className="apple-card h-full rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-display font-semibold text-[#F5F5F7] mb-2">
                      {factor.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed mb-5">
                      {factor.summary}
                    </p>

                    <div className="space-y-2 pt-4 border-t border-white/10">
                      {factor.examples.map((ex) => (
                        <div
                          key={ex}
                          className="flex items-start gap-2 text-xs text-[#F5F5F7]"
                        >
                          <span className="text-[#A1A1A6] shrink-0">✓</span>
                          <span>{ex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Single Action Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#estimator"
              className="btn-primary py-3 px-7 text-xs sm:text-sm"
            >
              Plan Your First Release →
            </a>
            <a
              href="#contact"
              className="btn-secondary py-3 px-7 text-xs sm:text-sm"
            >
              Request Custom Quote
            </a>
          </div>

          <p className="text-center text-xs text-[#86868B] mt-5">
            Paid in 3 milestones (40% kickoff · 30% working preview · 30% final handover). Domain and third-party hosting fees are paid directly to your own accounts.
          </p>
        </div>
      </div>
    </section>
  );
}
