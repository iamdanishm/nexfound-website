"use client";

import ScrollReveal from "./scroll-reveal";
import { CURRENCY_CONFIG } from "@/lib/scope-pricing";

interface ComplexityAnchor {
  id: string;
  name: string;
  range: string;
  timeline: string;
  summary: string;
  examples: string[];
}

const COMPLEXITY_ANCHORS: ComplexityAnchor[] = [
  {
    id: "focused",
    name: "Focused Business Tool",
    range: `From ${CURRENCY_CONFIG.INR.startingFloor}`,
    timeline: "2–3 Weeks",
    summary:
      "Best for validating one clear business workflow without paying for features you do not need yet.",
    examples: [
      "Client intake portal or booking tool",
      "Simple paid directory or calculator",
      "User sign-in + single payment flow",
    ],
  },
  {
    id: "customer-app",
    name: "Customer Web App / Subscription",
    range: "₹75,000 – ₹1,25,000+",
    timeline: "3–5 Weeks",
    summary:
      "For products where customers sign up, manage data, and pay one-time or recurring fees.",
    examples: [
      "Customer dashboard + admin view",
      "Recurring subscriptions & invoices",
      "Automated email or WhatsApp alerts",
    ],
  },
  {
    id: "multi-role",
    name: "Mobile App (iOS & Android) / Marketplace",
    range: "From ₹95,000 / ₹1,25,000+",
    timeline: "4–8 Weeks",
    summary:
      "Priced fairly based on how many screens, user types, and external tools (like WhatsApp or UPI) you need.",
    examples: [
      "iOS & Android phone apps or buyer/seller views",
      "Multi-vendor payouts & order tracking",
      "Custom workflows & external connections",
    ],
  },
];

export default function SprintPricing() {
  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      const offset = 85;
      const pos = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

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
                <span>Fair Scope-Based Pricing</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-3">
              <span className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7]">
                Projects start from ₹45,000.
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={80}>
              <p className="text-sm sm:text-base text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed">
                A simple tool should not cost the same as a complex marketplace. Your final fixed quote depends strictly on what your product actually needs.
              </p>
            </ScrollReveal>
          </div>

          {/* Complexity Reference Anchors */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {COMPLEXITY_ANCHORS.map((tier, idx) => (
              <ScrollReveal key={tier.id} variant="fade-lift" delay={80 + idx * 80}>
                <div className="apple-card h-full rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono text-[#A1A1A6] uppercase tracking-wider">
                        {tier.timeline}
                      </span>
                    </div>

                    <h3 className="text-lg font-display font-semibold text-[#F5F5F7] mb-2">
                      {tier.name}
                    </h3>

                    <div className="text-2xl sm:text-3xl font-display font-semibold text-[#F5F5F7] mb-3 tabular-nums">
                      {tier.range}
                    </div>

                    <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed mb-5">
                      {tier.summary}
                    </p>

                    <div className="space-y-2 pt-4 border-t border-white/10">
                      {tier.examples.map((ex) => (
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
            <button
              type="button"
              onClick={() => scrollToTarget("#estimator")}
              className="btn-primary py-3 px-7 text-xs sm:text-sm"
            >
              Calculate Your Exact Range →
            </button>
            <button
              type="button"
              onClick={() => scrollToTarget("#contact")}
              className="btn-secondary py-3 px-7 text-xs sm:text-sm"
            >
              Request Custom Quote
            </button>
          </div>

          <p className="text-center text-xs text-[#86868B] mt-5">
            Paid in 3 milestones (40% kickoff · 30% working preview · 30% final handover). Domain and third-party hosting fees are paid directly to your own accounts.
          </p>
        </div>
      </div>
    </section>
  );
}
