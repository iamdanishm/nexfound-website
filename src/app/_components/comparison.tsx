"use client";

import ScrollReveal from "./scroll-reveal";

const COMPARISON_ROWS = [
  {
    factor: "Who holds the code & accounts?",
    agency: "Held on agency servers until final bill is paid",
    freelancer: "Often on their personal laptop or account",
    nexfound: "In your own accounts from Day 1",
  },
  {
    factor: "How do you pay?",
    agency: "Large upfront deposit or monthly retainers",
    freelancer: "Unpredictable hourly billing",
    nexfound: "Fixed milestones (40% · 30% · 30%)",
  },
  {
    factor: "How do you track progress?",
    agency: "Status calls & slide decks for months",
    freelancer: "Disappears for weeks at a time",
    nexfound: "Weekly working link you can click & test",
  },
  {
    factor: "Who scopes & builds it?",
    agency: "Salesperson sells it, junior devs build it",
    freelancer: "Builds whatever you ask without pushback",
    nexfound: "Direct engineering team that cuts bloat",
  },
] as const;

export default function Comparison() {
  return (
    <section
      id="approach"
      className="relative py-10 sm:py-14 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <ScrollReveal variant="fade-lift">
              <div className="studio-badge mb-3">
                <span>How We Compare</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-3">
              <span className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7]">
                How we protect your money and your code.
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={80}>
              <p className="text-sm sm:text-base text-[#A1A1A6] max-w-xl mx-auto leading-relaxed">
                See how Nexfound differs from traditional agencies and unverified freelancers.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fade-lift" delay={100}>
            <div className="apple-card rounded-2xl sm:rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#111114]">
                      <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#8E8E93] font-medium">
                        What Matters
                      </th>
                      <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#8E8E93] font-medium">
                        Typical Agency
                      </th>
                      <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#8E8E93] font-medium">
                        Random Freelancer
                      </th>
                      <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#F5F5F7] font-semibold">
                        Nexfound.
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.factor} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 px-5 font-medium text-[#F5F5F7]">
                          {row.factor}
                        </td>
                        <td className="py-4 px-5 text-[#8E8E93]">{row.agency}</td>
                        <td className="py-4 px-5 text-[#8E8E93]">{row.freelancer}</td>
                        <td className="py-4 px-5 text-[#F5F5F7] font-medium">
                          <span className="inline-flex items-center gap-2">
                            <span className="text-[#A1A1A6]">✓</span>
                            <span>{row.nexfound}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
