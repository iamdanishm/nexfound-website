"use client";

import ScrollReveal from "./scroll-reveal";

export default function Process() {
  const steps = [
    {
      number: "01",
      period: "WEEK 1 · 40% KICKOFF",
      title: "Clear Plan & Screen Designs",
      desc: "We strip away unnecessary features, map out your core customer flow, and agree on a fixed milestone schedule and price before writing code.",
      tag: "Locked Scope & Price",
    },
    {
      number: "02",
      period: "BUILD WEEKS · 30% PREVIEW",
      title: "Weekly Working Preview",
      desc: "Every week you get a private working link to click through real features like user sign-in, dashboards, and payments, so you never wonder what is happening.",
      tag: "Live Weekly Progress",
    },
    {
      number: "03",
      period: "LAUNCH · 30% HANDOVER",
      title: "Full Code & Account Handover",
      desc: "We launch on your custom domain, verify live customer payments into your bank account, and hand over 100% of the code and hosting accounts.",
      tag: "You Own Everything",
    },
  ];

  return (
    <section
      id="process"
      className="relative py-10 sm:py-14 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-14">
            <ScrollReveal variant="fade-lift">
              <div className="studio-badge mb-3.5">
                <span>How Milestone Protection Works</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-3">
              <span className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7]">
                Three clear steps. Zero blind payments.
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={80}>
              <p className="text-sm sm:text-base text-[#A1A1A6] max-w-xl mx-auto leading-relaxed">
                You never pay 100% upfront, and your code lives in your own account from Day 1.
              </p>
            </ScrollReveal>
          </div>

          {/* 3-Step Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {steps.map((step, idx) => (
              <ScrollReveal key={step.number} variant="fade-lift" delay={80 + idx * 80}>
                <div className="apple-card h-full p-6 sm:p-7 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-display font-semibold text-[#F5F5F7]">
                        {step.number}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[#A1A1A6]">
                        {step.period}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-semibold text-[#F5F5F7] mb-2.5">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#F5F5F7]">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#A1A1A6]">✓</span> {step.tag}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
