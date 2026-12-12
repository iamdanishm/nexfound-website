"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "../services";

export default function ServiceMenu({ onSelect }: { onSelect?: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const isMobileMenu = Boolean(onSelect);
  const pathname = usePathname();

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const el = menu.current;
      if (el?.open && !el.contains(event.target as Node)) el.open = false;
    };
    const close = () => {
      if (menu.current) menu.current.open = false;
    };
    const dismissHover = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isMobileMenu) close();
    };
    document.addEventListener("keydown", dismissHover);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close);
    return () => {
      window.clearTimeout(closeTimer.current);
      document.removeEventListener("keydown", dismissHover);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close);
    };
  }, [isMobileMenu]);

  return (
    <details
      ref={menu}
      className="relative group"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse" || isMobileMenu) return;
        window.clearTimeout(closeTimer.current);
        event.currentTarget.open = true;
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse" || isMobileMenu) return;
        const el = event.currentTarget;
        closeTimer.current = window.setTimeout(() => {
          if (!el.querySelector(":focus-visible")) el.open = false;
        }, 160);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary
        onClick={(event) => {
          // A mouse click following hover must not toggle the open panel shut.
          if (!isMobileMenu && event.detail && menu.current?.open &&
              (event.nativeEvent as PointerEvent).pointerType === "mouse") {
            event.preventDefault();
          }
        }}
        className="flex cursor-pointer items-center justify-between gap-2 p-3 text-sm font-medium text-white lg:py-2 [&::-webkit-details-marker]:hidden">
        Services
        <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" className="group-open:rotate-180">
          <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </summary>
      <div className="lg:absolute lg:top-full lg:-left-24 lg:w-[600px] lg:pt-3">
        <div className="grid rounded-2xl border border-white/10 bg-[#101012] p-1.5 shadow-2xl lg:max-h-[calc(100dvh-110px)] lg:grid-cols-2 lg:overflow-y-auto">
          {services.map(({ slug, label }) => (
            <Link
              key={slug}
              href={`/${slug}`}
              aria-current={pathname === `/${slug}` ? "page" : undefined}
              onClick={() => {
                if (menu.current) menu.current.open = false;
                onSelect?.();
              }}
              className="flex items-center justify-between gap-2 rounded-xl p-3 text-sm text-zinc-300 hover:bg-white/10 aria-current:bg-white/10"
            >
              {label}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" className="shrink-0 text-zinc-400">
                <path d="M3 8h10m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}
