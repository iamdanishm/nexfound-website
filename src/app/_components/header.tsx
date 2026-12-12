"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import nexfoundMark from "../../../public/nexfound-mark.webp";

const TEXTS = {
  NAV_LINKS: [
    { href: "#estimator", label: "Plan Your Build" },
    { href: "#process", label: "How It Works" },
    { href: "#pricing", label: "How We Quote" },
    { href: "#approach", label: "Guarantees" },
  ],
  CTA_BUTTON: "Start Project",
  ALT_TEXT: "Nexfound Monogram",
  BRAND_NAME: "Nexfound",
} as const;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;
    setIsScrolled(lastY > 50);

    const updateHeader = () => {
      frame = 0;
      const root = document.documentElement;
      // Ignore elastic scrolling beyond either end of the page.
      const currentY = Math.max(0, Math.min(window.scrollY, root.scrollHeight - root.clientHeight));
      setIsScrolled((prev) => currentY > (prev ? 20 : 50));

      if (currentY <= 80) {
        setIsHidden(false);
      } else if (Math.abs(currentY - lastY) >= 8) {
        setIsHidden(currentY > lastY);
      } else {
        return;
      }
      lastY = currentY;
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButton.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const smoothScrollTo = useCallback((target: string) => {
    const element = document.querySelector(target);
    if (!element) return;
    const navOffset = 90;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - navOffset;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: offsetPosition, behavior: reduceMotion ? "instant" : "smooth" });
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const target = e.currentTarget.getAttribute("href");
      if (!target) return;

      if (target.startsWith("#")) {
        e.preventDefault();
        if (window.location.pathname !== "/") {
          sessionStorage.setItem("scrollToSection", target);
          window.location.href = "/";
        } else {
          smoothScrollTo(target);
          setIsMobileMenuOpen(false);
        }
      }
    },
    [smoothScrollTo]
  );

  useEffect(() => {
    const scrollTarget = sessionStorage.getItem("scrollToSection");
    if (scrollTarget) {
      const timer = setTimeout(() => {
        smoothScrollTo(scrollTarget);
        sessionStorage.removeItem("scrollToSection");
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [smoothScrollTo]);

  return (
    <>
      {isMobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <header
        className={`fixed top-0 inset-x-0 z-50 py-3 sm:py-4 pointer-events-none w-full transition-transform duration-200 motion-reduce:transition-none has-[:focus-visible]:translate-y-0 ${
          isHidden && !isMobileMenuOpen ? "-translate-y-[calc(100%+2rem)]" : "translate-y-0"
        }`}
      >
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 pointer-events-auto">
          <div
            className={`flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl transition-shadow duration-300 liquid-glass w-full ${
              isScrolled ? "shadow-[0_16px_40px_rgba(0,0,0,0.85)]" : ""
            }`}
          >
            {/* Brand Logo & Name (Keeps Golden Logo Mark) */}
            <Link
              href="/"
              className="flex items-center gap-2.5 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src={nexfoundMark}
                  alt={TEXTS.ALT_TEXT}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  loading="eager"
                  unoptimized
                />
              </div>
              <span className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#F5F5F7]">
                {TEXTS.BRAND_NAME}.
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {TEXTS.NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="px-3.5 py-2 text-sm font-medium text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors rounded-lg"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="btn-primary text-xs font-semibold py-2 px-5"
              >
                {TEXTS.CTA_BUTTON}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={menuButton}
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? "mobile-navigation" : undefined}
            >
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                    isMobileMenuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Mobile Navigation Dropdown */}
          {isMobileMenuOpen && (
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="mt-2.5 md:hidden bg-[#0A0A0C] p-4 rounded-2xl shadow-2xl w-full border border-white/12">
              <div className="flex flex-col gap-1">
                {TEXTS.NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex items-center justify-between p-3 rounded-xl text-sm font-medium text-[#F5F5F7] hover:bg-white/[0.06] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-[#86868B]">→</span>
                  </a>
                ))}

                <div className="pt-3 mt-1 border-t border-white/10">
                  <a
                    href="#contact"
                    onClick={handleNavClick}
                    className="btn-primary w-full text-center py-3 text-xs block"
                  >
                    {TEXTS.CTA_BUTTON}
                  </a>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
