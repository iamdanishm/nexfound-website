"use client";

import ScrollReveal from "./scroll-reveal";

const TEXTS = {
  BADGE_TEXT: "Scope Discipline & Risk Reversal",
  TITLE_FIRST_LINE: "How We Cut Bloat ",
  TITLE_SECOND_LINE: "To Ship In 30 Days.",
  DESCRIPTION:
    "Most startups stall because they try to build 12 features at once. Here is how we strip a bloated roadmap down to a revenue-ready launch.",
  DEFAULT_STATS: [
    { value: "30 Days", label: "Idea to Live Launch" },
    { value: "₹1,49,000", label: "MVP Sprint Starting Price" },
    { value: "100%", label: "Code & Cloud Ownership" },
    { value: "Zero", label: "Agency Retainer Lock-in" },
  ],
} as const;

type ScopeTeardown = {
  id: string;
  category: string;
  timeline: string;
  cutScope: string[];
  shippedCore: string;
  outcome: string;
};

const SCOPE_TEARDOWNS: ScopeTeardown[] = [
  {
    id: "teardown-1",
    category: "B2B Service Marketplace",
    timeline: "6 Months Quoted → Shipped in 24 Days",
    cutScope: [
      "Custom native mobile apps on Day 1",
      "Multi-currency wallet & complex analytics",
      "Automated multi-tier referral engine",
    ],
    shippedCore:
      "Web-first directory with verified listings, direct inquiry chat, and instant Razorpay checkout.",
    outcome: "Launched 5 months earlier at 1/4th the agency quote.",
  },
  {
    id: "teardown-2",
    category: "Clinic & Appointment SaaS",
    timeline: "Stalled Freelancer Build → Live in 28 Days",
    cutScope: [
      "Unused AI symptom-checker widget",
      "Custom video-streaming infrastructure",
      "14-role enterprise permission matrix",
    ],
    shippedCore:
      "Clean booking calendar, OTP patient login, automated WhatsApp/email reminders, and UPI payments.",
    outcome: "Replaced broken prototype with a payment-ready web app.",
  },
  {
    id: "teardown-3",
    category: "B2B Operations Portal",
    timeline: "₹8L Agency Proposal → ₹1.49L Sprint",
    cutScope: [
      "Custom drag-and-drop report builder",
      "Dark/light theme customizer",
      "Premature microservices architecture",
    ],
    shippedCore:
      "Single PostgreSQL-backed dashboard for order intake, automated invoicing, and Stripe billing.",
    outcome: "100% source code & cloud accounts handed over on Day 30.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-14 sm:py-20 overflow-hidden bg-transparent scroll-mt-24">
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-14">
            <ScrollReveal variant="fade-lift">
              <div className="studio-badge mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFCA9F]" />
                <span>{TEXTS.BADGE_TEXT}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-2.5">
              <span className="text-2xl sm:text-4xl md:text-5xl font-display font-bold tracking-normal text-white">
                {TEXTS.TITLE_FIRST_LINE}
              </span>
              <span className="text-2xl sm:text-4xl md:text-5xl font-display font-bold tracking-normal text-gold-gradient block sm:inline">
                {TEXTS.TITLE_SECOND_LINE}
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={100}>
              <p className="text-xs sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
                {TEXTS.DESCRIPTION}
              </p>
            </ScrollReveal>
          </div>

          {/* Scope Teardown Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {SCOPE_TEARDOWNS.map((item, idx) => (
              <ScrollReveal key={item.id} variant="fade-lift" delay={80 + idx * 80}>
                <div className="liquid-glass h-full p-5 sm:p-6 rounded-2xl sm:rounded-3xl flex flex-col justify-between">
                  <div>
                    {/* Category & Timeline Pill */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-xs font-display font-bold text-white">
                        {item.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-[#DFCA9F]/10 border border-[#DFCA9F]/25 text-[#DFCA9F] shrink-0">
                        SCOPE TEARDOWN
                      </span>
                    </div>

                    <div className="mb-4 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[11px] font-mono text-[#DFCA9F] font-medium">
                      {item.timeline}
                    </div>

                    {/* What We Cut */}
                    <div className="mb-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                        Cut from V1
                      </div>
                      <ul className="space-y-1">
                        {item.cutScope.map((cut) => (
                          <li key={cut} className="text-xs text-zinc-400 flex items-start gap-1.5">
                            <span className="text-red-400/80 shrink-0">×</span>
                            <span>{cut}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What Shipped */}
                    <div className="mb-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#DFCA9F] mb-1">
                        Shipped Core
                      </div>
                      <p className="text-xs text-zinc-200 leading-relaxed">
                        {item.shippedCore}
                      </p>
                    </div>
                  </div>

                  {/* Outcome Footer */}
                  <div className="pt-3 border-t border-white/[0.06] text-[11px] font-mono text-zinc-300 flex items-start gap-1.5">
                    <span className="text-[#DFCA9F] font-bold shrink-0">✓</span>
                    <span>{item.outcome}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 sm:p-5 rounded-3xl liquid-glass">
            {TEXTS.DEFAULT_STATS.map((stat, sIdx) => (
              <div key={sIdx} className="text-center p-2">
                <div className="text-xl sm:text-2xl font-bold font-display text-white">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
