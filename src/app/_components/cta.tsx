"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ScrollReveal from "./scroll-reveal";

type CTAProps = {
  contactEmail?: string;
  contactPhone?: string;
};

const PLATFORMS = ["Web App", "Mobile App", "Internal Business Tool"];

export default function CTA({
  contactEmail = "hello@nexfound.in",
  contactPhone = "+91 9321456661",
}: CTAProps) {
  const [idea, setIdea] = useState("");
  const [platform, setPlatform] = useState("Web App");
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [estimateSummary, setEstimateSummary] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleEstimate = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          softwareType: string;
          complexityLabel: string;
          budgetLabel: string;
          timelineLabel: string;
        }>
      ).detail;
      if (!detail) return;

      setEstimateSummary(
        `${detail.complexityLabel} (${detail.budgetLabel}, ${detail.timelineLabel})`
      );
      if (detail.softwareType === "mobile-app") {
        setPlatform("Mobile App");
      } else if (detail.softwareType === "focused-tool") {
        setPlatform("Internal Business Tool");
      } else {
        setPlatform("Web App");
      }
    };

    window.addEventListener("nexfound:estimate-updated", handleEstimate);
    return () => window.removeEventListener("nexfound:estimate-updated", handleEstimate);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, "");
    const isPhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;

    if (!isEmail && !isPhone) {
      toast.error("Please enter a valid email address or 10-digit WhatsApp number.");
      return;
    }

    setIsSubmitting(true);

    const formattedMessage = `
[PROJECT TYPE]: ${platform}
[ESTIMATOR SELECTION]: ${estimateSummary || "Not specified"}
[CONTACT INFO]: ${trimmedContact}
[PRODUCT IDEA]:
${idea}
    `.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || "Founder",
          email: trimmedContact.includes("@")
            ? trimmedContact
            : `phone-${digitsOnly}@nexfound.in`,
          message: formattedMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to send idea");
      }

      setIdea("");
      setContact("");
      setName("");
      toast.success(
        "Brief received! We will review your scope and reply within 24 hours.",
        { duration: 6000 }
      );
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to send message. Please message us on WhatsApp directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    "Hi Nexfound! I have a custom app idea and want to get a scope and estimate."
  );

  return (
    <section
      id="contact"
      className="relative py-10 sm:py-16 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div>
                <ScrollReveal variant="fade-lift">
                  <div className="studio-badge mb-3.5">
                    <span>Start Your Project</span>
                  </div>
                </ScrollReveal>

                <ScrollReveal variant="clip" as="h2" className="mb-4">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7] leading-tight">
                    Ready to scope your app?
                  </span>
                </ScrollReveal>

                <ScrollReveal variant="fade-lift" delay={80}>
                  <p className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed">
                    Share what you are trying to build below or message us on WhatsApp. We reply within 24 hours with a plain-English scope plan and fixed milestone quote.
                  </p>
                </ScrollReveal>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="apple-card p-5 rounded-2xl space-y-3">
                <div className="text-xs font-mono text-[#A1A1A6] uppercase tracking-wider">
                  Direct WhatsApp Access
                </div>
                <a
                  href={`https://wa.me/919321456661?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full py-3 px-4 text-xs sm:text-sm"
                >
                  <span>Chat on WhatsApp</span>
                  <span>→</span>
                </a>
                <div className="text-[11px] text-[#8E8E93] text-center font-mono">
                  {contactPhone} · {contactEmail}
                </div>
              </div>

              {/* Plain-English Guarantees */}
              <div className="space-y-2.5 text-xs text-[#A1A1A6] pt-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-[#F5F5F7]">✓</span>
                  <span>Free scope &amp; feasibility check before you spend a rupee</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#F5F5F7]">✓</span>
                  <span>Projects start from ₹45,000, paid in milestones</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#F5F5F7]">✓</span>
                  <span>100% of code and hosting accounts in your name</span>
                </div>
              </div>
            </div>

            {/* Right Column: Brief Form */}
            <div className="lg:col-span-7">
              <div className="apple-card-elevated p-6 sm:p-8 rounded-2xl sm:rounded-3xl">
                <div className="flex items-center justify-between pb-3.5 border-b border-white/10 mb-5">
                  <span className="text-xs font-mono font-semibold text-[#F5F5F7] uppercase tracking-wider">
                    60-Second Project Brief
                  </span>
                  <span className="text-[11px] font-mono text-[#A1A1A6]">
                    24h Reply
                  </span>
                </div>

                {estimateSummary && (
                  <div className="mb-4 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-[#D1D1D6]">
                    <span className="text-[#8E8E93]">Estimator selection: </span>
                    <span className="text-[#F5F5F7] font-medium">{estimateSummary}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="brief-idea"
                      className="block text-xs font-medium text-[#A1A1A6] mb-1.5"
                    >
                      1. What do you want to build? *
                    </label>
                    <textarea
                      id="brief-idea"
                      name="idea"
                      required
                      rows={3}
                      placeholder="e.g. An online booking and invoice app for my clinic where patients can pick a slot and pay via UPI..."
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#000000] border border-white/15 text-[#F5F5F7] placeholder:text-[#8E8E93] text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                    />
                  </div>

                  <div role="group" aria-labelledby="brief-platform-label">
                    <div
                      id="brief-platform-label"
                      className="block text-xs font-medium text-[#A1A1A6] mb-1.5"
                    >
                      2. Type of Software
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {PLATFORMS.map((p) => {
                        const active = platform === p;
                        return (
                          <button
                            type="button"
                            key={p}
                            aria-pressed={active}
                            onClick={() => setPlatform(p)}
                            className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? "bg-white text-black border-white font-semibold"
                                : "bg-[#0A0A0C] text-[#A1A1A6] border-white/10 hover:text-white hover:border-white/25"
                            }`}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block text-xs font-medium text-[#A1A1A6] mb-1.5"
                      >
                        3. Your Name
                      </label>
                      <input
                        id="brief-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#000000] border border-white/15 text-[#F5F5F7] placeholder:text-[#8E8E93] text-sm focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-contact"
                        className="block text-xs font-medium text-[#A1A1A6] mb-1.5"
                      >
                        4. WhatsApp or Email *
                      </label>
                      <input
                        id="brief-contact"
                        name="contact"
                        type="text"
                        autoComplete="email"
                        required
                        placeholder="Phone or email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#000000] border border-white/15 text-[#F5F5F7] placeholder:text-[#8E8E93] text-sm focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#A1A1A6]">
                    We use your details to respond to your project enquiry.{" "}
                    <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
                      Privacy Policy
                    </Link>
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-3.5 text-sm mt-2"
                  >
                    <span>
                      {isSubmitting ? "Sending Brief..." : "Get My Scope & Quote"}
                    </span>
                    <span>→</span>
                  </button>

                  <div className="pt-1 text-center text-[11px] text-[#8E8E93]">
                    Zero obligation. We reply within 24 hours with a clear scope and milestone plan.
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
