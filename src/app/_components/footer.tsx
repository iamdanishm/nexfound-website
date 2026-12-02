"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./scroll-reveal";

const TEXTS = {
  DESCRIPTION_DEFAULT:
    "Nexfound turns raw product concepts into live, payment-ready web and mobile MVPs in 30 days.",
  FOOTER_LINKS_DEFAULT: [
    {
      category: "Navigation",
      links: [
        { label: "Live Work", href: "#work" },
        { label: "30-Day Sprint", href: "#process" },
        { label: "Sprint Pricing", href: "#pricing" },
        { label: "Why Nexfound", href: "#approach" },
        { label: "Start Sprint", href: "#contact" },
      ],
    },
    {
      category: "Specialized",
      links: [
        { label: "Codebase Rescues", href: "#contact" },
        { label: "Technical Advisory", href: "#contact" },
      ],
    },
    {
      category: "Direct Contact",
      links: [
        { label: "Discuss Your Idea", href: "#contact" },
        { label: "WhatsApp Studio Chat", href: "https://wa.me/919321456661" },
        { label: "Email: hello@nexfound.in", href: "mailto:hello@nexfound.in" },
      ],
    },
  ],
  COPYRIGHT_TEXT: "© {year} Nexfound. All rights reserved.",
} as const;

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkGroup = {
  category: string;
  links: FooterLink[];
};

type SocialLinks = {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
};

type FooterData = {
  description?: string;
  footerLinks?: FooterLinkGroup[];
};

type FooterProps = {
  footer?: FooterData;
  socialLinks?: SocialLinks;
};

export default function Footer({ footer, socialLinks }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const description = footer?.description ?? TEXTS.DESCRIPTION_DEFAULT;
  const footerLinks: FooterLinkGroup[] =
    footer?.footerLinks && footer.footerLinks.length > 0
      ? footer.footerLinks
      : (TEXTS.FOOTER_LINKS_DEFAULT as unknown as FooterLinkGroup[]);

  return (
    <footer className="relative pt-20 pb-12 border-t border-white/[0.08] bg-[#050507] overflow-hidden">
      {/* Background Watermark Monogram */}
      <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] opacity-[0.02] pointer-events-none select-none" aria-hidden="true">
        <Image
          src="/logo-transparent.png"
          alt=""
          width={250}
          height={250}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/[0.08]">
          {/* Brand & Mission Column */}
          <ScrollReveal delay={0} className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 flex items-center justify-center">
                <Image
                  src="/logo-transparent.png"
                  alt="Nexfound"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display italic font-bold text-2xl tracking-tight text-white transition-colors">
                Nexfound<span className="text-[#DFCA9F]">.</span>
              </span>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {description}
            </p>

            {/* Live Studio Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-[#DFCA9F] animate-pulse" />
              <span>Available for New Sprints</span>
            </div>
          </ScrollReveal>

          {/* Navigation Links Columns */}
          <ScrollReveal delay={80} className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {footerLinks.map((group, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-xs font-mono font-bold tracking-widest text-zinc-200 uppercase">
                  {group.category}
                </h4>
                <ul className="space-y-2.5">
                  {group.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ScrollReveal>

          {/* Direct Sprint CTA Column (Replaces non-functional newsletter) */}
          <ScrollReveal delay={140} className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-zinc-200 uppercase">
              Start Your Build
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Have a product idea ready to scope? Send your brief or message us on WhatsApp for a 24-hour architecture reply.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono font-bold text-white transition-colors"
            >
              <span>Submit 60-Sec Brief</span>
              <span>→</span>
            </a>
          </ScrollReveal>
        </div>

        {/* Bottom Copyright & Contact Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            {TEXTS.COPYRIGHT_TEXT.replace("{year}", currentYear.toString())}
          </div>

          <div className="flex items-center gap-6 text-zinc-400">
            {socialLinks?.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X profile"
                className="hover:text-white transition-colors"
              >
                Twitter / X
              </a>
            )}
            {socialLinks?.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            )}
            <a
              href="https://wa.me/919321456661"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="mailto:hello@nexfound.in"
              aria-label="Send email to hello@nexfound.in"
              className="hover:text-white transition-colors"
            >
              hello@nexfound.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
