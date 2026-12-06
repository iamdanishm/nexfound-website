"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  calculateScopeEstimate,
  type LoginAccess,
  type PaymentType,
  type ProjectStage,
  type SoftwareType,
} from "@/lib/scope-pricing";

const SOFTWARE_OPTIONS: { value: SoftwareType; label: string; hint: string }[] = [
  {
    value: "focused-tool",
    label: "Focused Business Tool",
    hint: "Booking portals, intake forms, calculators, or internal dashboards",
  },
  {
    value: "customer-app",
    label: "Customer Web App",
    hint: "Subscription software, directories, or paid customer portals",
  },
  {
    value: "mobile-app",
    label: "Mobile App (iOS & Android)",
    hint: "Native phone app for Apple App Store and Google Play Store",
  },
  {
    value: "marketplace",
    label: "Two-Sided Marketplace",
    hint: "Buyers + sellers, vendor dashboards, and payouts",
  },
];

const LOGIN_OPTIONS: { value: LoginAccess; label: string }[] = [
  { value: "none", label: "No Login Needed" },
  { value: "user-accounts", label: "Customer Accounts" },
  { value: "multi-role", label: "Admin + Team + Users" },
];

const PAYMENT_OPTIONS: { value: PaymentType; label: string }[] = [
  { value: "none", label: "No Payments Yet" },
  { value: "one-time", label: "One-Time Checkout" },
  { value: "subscriptions", label: "Recurring Subscriptions" },
];

const STAGE_OPTIONS: { value: ProjectStage; label: string }[] = [
  { value: "idea", label: "Just an Idea" },
  { value: "designs", label: "Have Final Figma Designs" },
  { value: "rescue", label: "Fixing Existing Build" },
];

export default function ScopeEstimator() {
  const [softwareType, setSoftwareType] = useState<SoftwareType>("focused-tool");
  const [loginAccess, setLoginAccess] = useState<LoginAccess>("user-accounts");
  const [payments, setPayments] = useState<PaymentType>("one-time");
  const [stage, setStage] = useState<ProjectStage>("idea");

  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const estimate = useMemo(
    () =>
      calculateScopeEstimate({
        softwareType,
        loginAccess,
        payments,
        stage,
      }),
    [softwareType, loginAccess, payments, stage]
  );

  // Sync latest estimate to Contact Brief whenever the user clicks "Request Custom Quote"
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("nexfound:estimate-updated", {
        detail: {
          softwareType,
          complexityLabel: estimate.complexityLabel,
          budgetLabel: estimate.budgetLabel,
          timelineLabel: estimate.timelineLabel,
        },
      })
    );
  }, [softwareType, estimate]);

  const handleSendBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSending(true);
    const summaryMessage = `
[SCOPE ESTIMATOR LEAD MAGNET]
Category: ${estimate.complexityLabel}
Estimated Budget: ${estimate.budgetLabel}
Estimated Timeline: ${estimate.timelineLabel}
Inputs: Type=${softwareType}, Login=${loginAccess}, Payments=${payments}, Stage=${stage}

Included in V1:
${estimate.v1Included.map((item) => `- ${item}`).join("\n")}

Skipped in V1:
${estimate.v1Skipped.map((item) => `- ${item}`).join("\n")}
    `.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Scope Estimator Lead",
          email: trimmed,
          message: summaryMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send");
      }

      setEmailSent(true);
      setEmail("");
      toast.success("Request received! We will email your tailored plan within 24 hours.");
    } catch {
      toast.error("Could not send right now. Please message us on WhatsApp.");
    } finally {
      setIsSending(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi Nexfound! I used the Scope Estimator (${estimate.complexityLabel}, est. ${estimate.budgetLabel}, ${estimate.timelineLabel}) and want to discuss my project.`
  );

  const marketplaceWarning =
    softwareType === "marketplace" && (loginAccess === "none" || payments === "none");

  return (
    <section
      id="estimator"
      className="relative py-10 sm:py-14 overflow-hidden bg-transparent scroll-mt-24"
    >
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="studio-badge mb-3">
              <span>Free 60-Second Scope &amp; Cost Estimator</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#F5F5F7] mb-3">
              See what your app should actually cost.
            </h2>

            <p className="text-sm sm:text-base text-[#A1A1A6] max-w-2xl mx-auto leading-relaxed">
              Answer four plain-English questions to get a realistic budget range, launch timeline, and what to skip in version one, instantly on screen.
            </p>
          </div>

          {/* Interactive Estimator Grid */}
          <div className="apple-card-elevated rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: 4 Plain-English Inputs */}
              <div className="lg:col-span-6 space-y-5">
                {/* 1. Software Type */}
                <div role="group" aria-labelledby="est-label-type">
                  <div
                    id="est-label-type"
                    className="block text-xs font-medium text-[#A1A1A6] uppercase tracking-wider mb-2"
                  >
                    1. What are you building?
                  </div>
                  <div className="space-y-2">
                    {SOFTWARE_OPTIONS.map((opt) => {
                      const active = softwareType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSoftwareType(opt.value)}
                          className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-black border-white"
                              : "bg-[#0A0A0C] text-[#F5F5F7] border-white/10 hover:border-white/25"
                          }`}
                        >
                          <div className="text-sm font-semibold">{opt.label}</div>
                          <div
                            className={`text-xs mt-0.5 ${
                              active ? "text-zinc-700" : "text-[#A1A1A6]"
                            }`}
                          >
                            {opt.hint}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Login & Access */}
                <div role="group" aria-labelledby="est-label-login">
                  <div
                    id="est-label-login"
                    className="block text-xs font-medium text-[#A1A1A6] uppercase tracking-wider mb-2"
                  >
                    2. Who needs to sign in?
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {LOGIN_OPTIONS.map((opt) => {
                      const active = loginAccess === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setLoginAccess(opt.value)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-black border-white font-semibold"
                              : "bg-[#0A0A0C] text-[#A1A1A6] border-white/10 hover:text-white hover:border-white/25"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Payments */}
                <div role="group" aria-labelledby="est-label-payments">
                  <div
                    id="est-label-payments"
                    className="block text-xs font-medium text-[#A1A1A6] uppercase tracking-wider mb-2"
                  >
                    3. How will customers pay you?
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {PAYMENT_OPTIONS.map((opt) => {
                      const active = payments === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setPayments(opt.value)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-black border-white font-semibold"
                              : "bg-[#0A0A0C] text-[#A1A1A6] border-white/10 hover:text-white hover:border-white/25"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Current Stage */}
                <div role="group" aria-labelledby="est-label-stage">
                  <div
                    id="est-label-stage"
                    className="block text-xs font-medium text-[#A1A1A6] uppercase tracking-wider mb-2"
                  >
                    4. Where are you today?
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {STAGE_OPTIONS.map((opt) => {
                      const active = stage === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setStage(opt.value)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-black border-white font-semibold"
                              : "bg-[#0A0A0C] text-[#A1A1A6] border-white/10 hover:text-white hover:border-white/25"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Instant Ungated Estimate + Optional Email Delivery */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#000000] border border-white/15 p-5 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A1A6]">
                        Your Instant Estimate
                      </div>
                      <div className="text-sm font-semibold text-[#F5F5F7] mt-0.5">
                        {estimate.complexityLabel}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/10 text-[#F5F5F7]">
                      {estimate.timelineLabel}
                    </span>
                  </div>

                  {/* Budget Range */}
                  <div className="p-4 rounded-xl bg-[#111114] border border-white/10">
                    <div className="text-xs text-[#A1A1A6]">Estimated Build Range</div>
                    <div className="text-2xl sm:text-3xl font-display font-semibold text-[#F5F5F7] mt-1 tabular-nums">
                      {estimate.budgetLabel}
                    </div>
                    <div className="text-xs text-[#8E8E93] mt-1">
                      Paid in 3 milestones: 40% kickoff · 30% working preview · 30% final handover
                    </div>
                    <div className="text-[11px] text-[#8E8E93] mt-2 pt-2 border-t border-white/10">
                      Ballpark estimate only. Your final fixed quote is confirmed after reviewing your exact screens and features.
                    </div>
                    {estimate.stageNote && (
                      <div className="text-xs text-[#D1D1D6] mt-2 pt-2 border-t border-white/10">
                        Note: {estimate.stageNote}
                      </div>
                    )}
                    {marketplaceWarning && (
                      <div className="text-xs text-[#D1D1D6] mt-2 pt-2 border-t border-white/10">
                        Tip: Most two-sided marketplaces also require user accounts and payments.
                      </div>
                    )}
                  </div>

                  {/* Included in V1 */}
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#A1A1A6] mb-2">
                      Included in Version 1
                    </div>
                    <ul className="space-y-1.5">
                      {estimate.v1Included.map((item) => (
                        <li key={item} className="text-xs text-[#F5F5F7] flex items-start gap-2">
                          <span className="text-[#A1A1A6] shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skipped to Save Budget */}
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#8E8E93] mb-2">
                      What We Recommend Skipping For Now
                    </div>
                    <ul className="space-y-1.5">
                      {estimate.v1Skipped.map((item) => (
                        <li key={item} className="text-xs text-[#A1A1A6] flex items-start gap-2">
                          <span className="text-[#8E8E93] shrink-0">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Optional Email Delivery + Always-Available WhatsApp */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    {emailSent && (
                      <div className="p-3 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F5F7]">
                        Request received! We will email your tailored scope plan within 24 hours.
                      </div>
                    )}

                    {!emailSent && showEmailForm ? (
                      <form onSubmit={handleSendBlueprint} className="space-y-2">
                        <p className="text-xs leading-relaxed text-[#A1A1A6]">
                          We use your email and estimator answers to respond to your request.{" "}
                          <Link href="/privacy" className="underline underline-offset-4 hover:text-white">
                            Privacy Policy
                          </Link>
                        </p>
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <label htmlFor="estimator-email" className="sr-only">
                            Email address
                          </label>
                          <input
                            id="estimator-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="min-w-0 flex-1 px-3.5 py-2.5 rounded-xl bg-[#111114] border border-white/15 text-sm text-white placeholder:text-[#8E8E93] focus:outline-none focus:border-white/40"
                          />
                          <button
                            type="submit"
                            disabled={isSending}
                            className="btn-primary py-2.5 px-5 text-xs whitespace-nowrap"
                          >
                            {isSending ? "Sending..." : "Email My Plan"}
                          </button>
                        </div>
                      </form>
                    ) : null}

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      {!emailSent && !showEmailForm && (
                        <button
                          type="button"
                          onClick={() => setShowEmailForm(true)}
                          className="btn-primary flex-1 py-3 px-4 text-xs"
                        >
                          Email Me This Scope Plan
                        </button>
                      )}
                      <a
                        href={`https://wa.me/919321456661?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex-1 py-3 px-4 text-xs text-center"
                      >
                        Discuss on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
