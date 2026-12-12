"use client";

import { business, whatsappUrl } from "../business";
import { services } from "../services";
import Image from "next/image";
import Link from "next/link";

const TEXTS = {
  DESCRIPTION_DEFAULT:
    "Custom apps and software for non-technical founders, built in your own accounts from Day 1.",
  FOOTER_LINKS_DEFAULT: [
    {
      category: "Navigation",
      links: [
        { label: "Plan Your Build", href: "/#estimator" },
        { label: "How It Works", href: "/#process" },
        { label: "How We Quote", href: "/#pricing" },
        { label: "Guarantees", href: "/#approach" },
        { label: "Start Project", href: "#contact" },
      ],
    },
    {
      category: "Services",
      links: [
        ...services.map(({ slug, label }) => ({ label, href: `/${slug}` })),
        { label: "Fix Broken Builds", href: "#contact" },
      ],
    },
    {
      category: "Contact",
      links: [
        { label: "Send Project Brief", href: "#contact" },
        { label: "WhatsApp Chat", href: whatsappUrl() },
        { label: business.email, href: `mailto:${business.email}` },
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
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="xl:col-span-2 space-y-4">
            <Link href="/" className="flex h-10 w-fit items-center">
              <Image
                src="/nexfound-wordmark.svg"
                alt="Nexfound"
                width={1512}
                height={265}
                className="h-auto w-32 sm:w-36"
                unoptimized
              />
            </Link>

            <p className="text-sm text-[#A1A1A6] leading-relaxed max-w-sm">
              {description}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="xl:col-span-7 grid grid-cols-2 md:grid-cols-[1fr_3fr_1.25fr] gap-6 break-words">
            {footerLinks.map((group) => (
              <div key={group.category} className={group.category === "Services" ? "col-span-2 md:col-span-1 order-last md:order-none space-y-3.5" : "space-y-3.5"}>
                <h3 className="text-xs font-mono font-semibold tracking-wider text-[#F5F5F7] uppercase">
                  {group.category}
                </h3>
                <ul className={group.category === "Services" ? "grid grid-cols-2 gap-x-4 gap-y-2.5" : "space-y-2.5"}>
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
          <div className="xl:col-span-3 space-y-3.5">
            <h3 className="text-xs font-mono font-semibold tracking-wider text-[#F5F5F7] uppercase">
              Plan Your First Release
            </h3>
            <p className="text-xs text-[#A1A1A6] leading-relaxed">
              Answer four questions to outline your first release.
            </p>
            <Link
              href="/#estimator"
              className="btn-secondary py-2.5 px-4 text-xs inline-flex"
            >
              <span>Open Scope Planner</span>
              <span>→</span>
            </Link>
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
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F5F7] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${business.email}`}
              className="hover:text-[#F5F5F7] transition-colors"
            >
              {business.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
