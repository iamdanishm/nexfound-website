"use client";

import Image from "next/image";
import Link from "next/link";
import nexfoundMark from "../../../public/nexfound-mark.webp";

const TEXTS = {
  DESCRIPTION_DEFAULT:
    "Custom apps and software for non-technical founders, built in your own accounts from Day 1, starting from ₹45,000.",
  FOOTER_LINKS_DEFAULT: [
    {
      category: "Navigation",
      links: [
        { label: "Estimate Scope", href: "#estimator" },
        { label: "How It Works", href: "#process" },
        { label: "Pricing", href: "#pricing" },
        { label: "Guarantees", href: "#approach" },
        { label: "Start Project", href: "#contact" },
      ],
    },
    {
      category: "Services",
      links: [
        { label: "Custom Web Apps", href: "#estimator" },
        { label: "Fix Broken Builds", href: "#contact" },
      ],
    },
    {
      category: "Contact",
      links: [
        { label: "Send Project Brief", href: "#contact" },
        { label: "WhatsApp Chat", href: "https://wa.me/919321456661" },
        { label: "hello@nexfound.in", href: "mailto:hello@nexfound.in" },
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

export default function Footer({ footer }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const description = footer?.description ?? TEXTS.DESCRIPTION_DEFAULT;
  const footerLinks: FooterLinkGroup[] =
    footer?.footerLinks && footer.footerLinks.length > 0
      ? footer.footerLinks
      : (TEXTS.FOOTER_LINKS_DEFAULT as unknown as FooterLinkGroup[]);

  return (
    <footer className="relative pt-12 pb-10 border-t border-white/10 bg-[#000000] overflow-hidden">
      <div className="container-custom relative z-10 px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column (Keeps Golden Logo Mark) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src={nexfoundMark}
                  alt="Nexfound."
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </div>
              <span className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#F5F5F7]">
                Nexfound.
              </span>
            </Link>

            <p className="text-sm text-[#A1A1A6] leading-relaxed max-w-sm">
              {description}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {footerLinks.map((group) => (
              <div key={group.category} className="space-y-3.5">
                <h3 className="text-xs font-mono font-semibold tracking-wider text-[#F5F5F7] uppercase">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick Action Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-mono font-semibold tracking-wider text-[#F5F5F7] uppercase">
              Estimate Your Build
            </h3>
            <p className="text-xs text-[#A1A1A6] leading-relaxed">
              Get an instant budget range and version-one scope plan in 60 seconds.
            </p>
            <a
              href="#estimator"
              className="btn-secondary py-2.5 px-4 text-xs inline-flex"
            >
              <span>Open Scope Estimator</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868B]">
          <div>
            {TEXTS.COPYRIGHT_TEXT.replace("{year}", currentYear.toString())}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[#A1A1A6]">
            <Link href="/privacy" className="hover:text-[#F5F5F7] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F5F5F7] transition-colors">
              Terms &amp; Conditions
            </Link>
            <a
              href="https://wa.me/919321456661"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F5F7] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="mailto:hello@nexfound.in"
              className="hover:text-[#F5F5F7] transition-colors"
            >
              hello@nexfound.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
