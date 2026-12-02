"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "Why don't you show client logos or past portfolios?",
    answer:
      "We do not pad our site with fake mockups or break client confidentiality. Instead of asking you to trust old screenshots, we give you the 60-Second Scope Estimator to test upfront, put all code in your own accounts from Day 1, and split payments into milestones so you only pay as you see working software.",
  },
  {
    question: "What happens if I want to switch developers later?",
    answer:
      "You can switch anytime with zero friction. Because your code, domain, and cloud accounts live under your own name from Day 1, any qualified engineer can pick up the project immediately.",
  },
  {
    question: "Can you build both web apps and iOS/Android mobile apps?",
    answer:
      "Yes. Focused web apps start from ₹45,000, and native iOS & Android mobile apps start from ₹95,000. If a mobile-friendly web app can validate your idea faster and cheaper first, we will tell you honestly before you spend extra.",
  },
  {
    question: "What happens if my project needs changes mid-build?",
    answer:
      "Before we start, we lock the version-one scope and fixed milestone price. Small tweaks within the agreed screens are included. If you want to add major new features mid-way, we quote them transparently as a separate add-on rather than surprising you later.",
  },
] as const;

export default function Testimonials() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="guarantees"
      className="relative py-10 sm:py-14 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="studio-badge mb-3">
              <span>Common Questions</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-semibold tracking-tight text-[#F5F5F7]">
              Straight answers before you reach out.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="apple-card rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#F5F5F7]">
                      {faq.question}
                    </span>
                    <span className="text-lg text-[#A1A1A6] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#A1A1A6] leading-relaxed border-t border-white/10 pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
