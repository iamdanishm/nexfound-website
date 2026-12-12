"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "../services";

export default function ServiceMenu({ onSelect }: { onSelect?: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const el = menu.current;
      if (el?.open && !el.contains(event.target as Node)) el.open = false;
    };
    const close = () => {
      if (menu.current) menu.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close);
    };
  }, []);

  return (
    <details
      ref={menu}
      className="relative group"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="flex cursor-pointer items-center justify-between gap-2 p-3 text-sm font-medium text-white lg:py-2 [&::-webkit-details-marker]:hidden">
        Services
        <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" className="group-open:rotate-180">
          <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </summary>
      <div className="rounded-2xl border border-white/10 bg-[#101012] p-1.5 shadow-2xl lg:absolute lg:top-full lg:mt-3 lg:w-80">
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
            {label} <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </details>
  );
}
