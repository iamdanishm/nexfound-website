"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "./scroll-reveal";

const HANDOVER_MODULES = [
  {
    id: "auth",
    code: "01",
    title: "Auth, Sessions & User Roles",
    status: "PRODUCTION READY",
    summary:
      "Email/OTP login, protected routes, and role-based access control configured out of the box—so only paying or authorized users access your product.",
    artifacts: ["Protected API middleware", "Session & token handling", "Admin + Customer roles"],
  },
  {
    id: "payments",
    code: "02",
    title: "Razorpay / Stripe Payment Rails",
    status: "WEBHOOK VERIFIED",
    summary:
      "End-to-end checkout, subscription or one-time billing, and verified webhook handlers wired directly into your own merchant account.",
    artifacts: ["Live checkout flow", "Idempotent webhook sync", "Automated invoice/receipts"],
  },
  {
    id: "database",
    code: "03",
    title: "PostgreSQL Schema & Core APIs",
    status: "ZERO LOCK-IN",
    summary:
      "Clean relational data models, input validation, and fast server endpoints hosted on your own cloud infrastructure.",
    artifacts: ["Typed API endpoints", "Indexed PostgreSQL tables", "Automated error handling"],
  },
  {
    id: "handover",
    code: "04",
    title: "100% GitHub & Cloud Handover",
    status: "DAY 30 TRANSFER",
    summary:
      "Full source code pushed to your organization's GitHub, custom domain live with SSL, and zero proprietary agency dependencies.",
    artifacts: ["Full Git commit history", "Env & deployment docs", "14-day bug-fix warranty"],
  },
];

export default function Showcase() {
  const [activeTab, setActiveTab] = useState<"dalalfree" | "blueprint">("dalalfree");
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const activeModule = HANDOVER_MODULES[activeModuleIdx];

  return (
    <section id="work" className="relative py-16 sm:py-24 overflow-hidden bg-transparent scroll-mt-24">
      {/* Background Accent Halo */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(223,202,159,0.03)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12">
            <ScrollReveal variant="fade-lift">
              <div className="studio-badge mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFCA9F]" />
                <span>Shipped Work &amp; Deliverable Proof</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="clip" as="h2" className="mb-3">
              <span className="text-3xl sm:text-5xl font-display font-bold tracking-normal text-white">
                Built for real revenue,{" "}
              </span>
              <span className="text-3xl sm:text-5xl font-display font-bold tracking-normal text-gold-gradient block sm:inline">
                not pitch decks.
              </span>
            </ScrollReveal>

            <ScrollReveal variant="fade-lift" delay={100}>
              <p className="text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                Inspect a live production platform alongside the exact Day-30 engineering deliverables you own when your sprint ships.
              </p>
            </ScrollReveal>

            {/* Tab Selector */}
            <div className="flex justify-center mt-7 px-2">
              <div className="p-1 rounded-xl liquid-glass flex items-center gap-1 relative max-w-full">
                <button
                  type="button"
                  onClick={() => setActiveTab("dalalfree")}
                  className={`relative px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    activeTab === "dalalfree"
                      ? "bg-gradient-to-r from-[#F5ECDA] via-[#DFCA9F] to-[#CBB58A] text-black font-bold shadow-[0_4px_15px_rgba(223,202,159,0.3)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="text-[10px]">[LIVE]</span>
                  <span>DalalFree</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("blueprint")}
                  className={`relative px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    activeTab === "blueprint"
                      ? "bg-gradient-to-r from-[#F5ECDA] via-[#DFCA9F] to-[#CBB58A] text-black font-bold shadow-[0_4px_15px_rgba(223,202,159,0.3)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="text-[10px]">[KIT]</span>
                  <span>Day-30 Handover Anatomy</span>
                </button>
              </div>
            </div>
          </div>

          {/* MAIN SHOWCASE FRAME */}
          <div className="spotlight-card rounded-2xl sm:rounded-3xl liquid-glass liquid-lens p-5 sm:p-8 lg:p-10 shadow-2xl overflow-hidden">
            {activeTab === "dalalfree" ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Column: Project Brief */}
                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider border bg-[#DFCA9F]/10 border-[#DFCA9F]/30 text-[#DFCA9F]">
                      PRODUCTION PLATFORM
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      Full-Stack Web Application
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-normal text-white mb-1">
                      DalalFree
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#DFCA9F]">
                      Direct Buyer-to-Seller Real Estate Platform
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    A complete property marketplace engineered to eliminate broker commission fees. Includes verified owner listings, real-time messaging, fast property search, and direct checkout workflows.
                  </p>

                  {/* Fact Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                        Platform
                      </div>
                      <div className="font-semibold text-white mt-0.5 text-xs">
                        Web-First (Next.js)
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                        Core Workflow
                      </div>
                      <div className="font-semibold text-white mt-0.5 text-xs">
                        Direct Owner Chat &amp; Listings
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs sm:col-span-2">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                        Business Model
                      </div>
                      <div className="font-semibold text-white mt-0.5 text-xs">
                        Zero Brokerage Direct Marketplace
                      </div>
                    </div>
                  </div>

                  {/* Result Banner */}
                  <div className="p-3 rounded-xl bg-[#DFCA9F]/[0.06] border border-[#DFCA9F]/25 text-xs text-[#F5ECDA] flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#DFCA9F] shrink-0" />
                      <span>Shipped to live production with full source-code ownership.</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Browser Mockup */}
                <div className="lg:col-span-7">
                  <div className="w-full rounded-2xl bg-[#0B0B14] border border-white/[0.12] overflow-hidden shadow-2xl group hover:border-[#DFCA9F]/30 transition-colors">
                    {/* Browser Header Bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#0E0E18] border-b border-white/[0.08]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/10" />
                        <span className="w-2 h-2 rounded-full bg-white/10" />
                        <a
                          href="https://dalalfree.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-mono text-zinc-300 hover:text-[#DFCA9F] transition-colors ml-2 underline underline-offset-2 decoration-white/20"
                        >
                          dalalfree.com ↗
                        </a>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#DFCA9F]/15 text-[#DFCA9F] font-bold border border-[#DFCA9F]/20">
                        LIVE IN PRODUCTION
                      </span>
                    </div>

                    {/* Image Preview */}
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <Image
                        src="/images/dalalfree_real_platform.jpg"
                        alt="DalalFree Real Estate Web Platform"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 620px"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        priority
                      />
                      <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#0B0B14] via-[#0B0B14]/40 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Column: Day-30 Handover Overview */}
                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider border bg-[#DFCA9F]/10 border-[#DFCA9F]/30 text-[#DFCA9F]">
                      STUDIO REFERENCE ARCHITECTURE
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      Included in Every MVP Sprint
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-normal text-white mb-1">
                      What You Own on Day 30
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#DFCA9F]">
                      Inspect the exact production stack we hand over
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    You are never paying for throwaway prototypes or locked agency templates. Click each module on the right to inspect the production infrastructure transferred to your accounts.
                  </p>

                  {/* Selector Buttons on Left for Mobile/Desktop */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {HANDOVER_MODULES.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveModuleIdx(idx)}
                        className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                          activeModuleIdx === idx
                            ? "bg-[#DFCA9F]/15 border-[#DFCA9F]/45 text-white"
                            : "bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <div className="text-[10px] font-mono text-[#DFCA9F] font-bold">
                          {mod.code}
                        </div>
                        <div className="text-xs font-semibold truncate mt-0.5">
                          {mod.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Column: Interactive Module Inspector */}
                <div className="lg:col-span-7">
                  <div className="w-full rounded-2xl bg-[#0B0B14] border border-white/[0.12] overflow-hidden shadow-2xl p-5 sm:p-7 space-y-5">
                    <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#DFCA9F]" />
                        <span className="text-[11px] font-mono text-zinc-300 font-bold">
                          MODULE {activeModule.code} &middot; {activeModule.title.toUpperCase()}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#DFCA9F]/15 text-[#DFCA9F] font-bold border border-[#DFCA9F]/20">
                        {activeModule.status}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {activeModule.summary}
                    </p>

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                        Delivered Artifacts
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {activeModule.artifacts.map((artifact) => (
                          <div
                            key={artifact}
                            className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-200 flex items-center gap-2"
                          >
                            <span className="text-[#DFCA9F] font-bold">✓</span>
                            <span>{artifact}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>Repository: Your GitHub Org</span>
                      <span className="text-[#DFCA9F]">100% IP Ownership</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
