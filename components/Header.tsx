"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccent, ACCENTS, ACCENT_HEX } from "./AccentContext";

type DropdownKey = "why" | "join" | null;

interface DropdownItem {
  title: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
}

const WHY_ITEMS: DropdownItem[] = [
  {
    title: "Blogs",
    subtitle: "Notes & deep dives from the lab",
    href: "/blog",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        <path d="m15 5 4 4" />
      </svg>
    ),
  },
  {
    title: "Case Studies",
    subtitle: "Real client work, measured",
    href: "/work#case-studies",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

const JOIN_ITEMS: DropdownItem[] = [
  {
    title: "Careers",
    subtitle: "Open roles & job posts",
    href: "/join#careers",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: "What we offer",
    subtitle: "Disciplines we work across",
    href: "/join#offer",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
];

const NAV = [
  { label: "Capabilities", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Why us", href: "/#engage", chevron: true },
  { label: "FAQ", href: "/faq" },
  { label: "Join us", href: "/join", chevron: true },
];

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-250 ease-out ${open ? "rotate-180" : ""}`}
    >
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mark({ scrolled }: { scrolled?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center overflow-hidden rounded-[12px] bg-[#032D42]/90 border border-[#2D9C57]/40 shadow-sm transition-all duration-300 ease-out group-hover:scale-105 ${
        scrolled ? "h-9 w-9 rounded-[10px]" : "h-11 w-11"
      }`}
      aria-hidden="true"
    >
      <img
        src="/icon.png"
        alt="Spiral Lab"
        width={28}
        height={28}
        className={`object-contain transition-all duration-300 ${scrolled ? "h-6 w-6" : "h-7 w-7"}`}
      />
    </span>
  );
}

export function Header() {
  const { accent, nextAccent } = useAccent();
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleDropdownEnter = (key: DropdownKey) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(key);
  };

  const handleDropdownLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-nav-dropdown]")) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 sm:px-6 transition-[padding] duration-300 ease-out ${
        isScrolled ? "pt-2.5 sm:pt-3" : "pt-4"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between rounded-[34px] border backdrop-blur-xl transition-all duration-300 ease-out ${
          isScrolled
            ? "h-[58px] max-w-[1040px] border-[rgba(253,253,248,0.22)] bg-[#071611]/95 pr-1.5 pl-2.5 shadow-[0_18px_40px_-16px_rgba(5,11,9,0.75)]"
            : "h-[68px] max-w-[1240px] border-[rgba(253,253,248,0.16)] bg-[#0A1D17]/90 pr-2 pl-3"
        }`}
      >
        <Link href="/" aria-label="Spiral Lab home" className="flex items-center gap-3 group">
          <Mark scrolled={isScrolled} />
          <span
            className={`font-head font-semibold tracking-normal text-[#FDFDF8] transition-all duration-300 group-hover:text-[var(--accent-loud)] ${
              isScrolled ? "text-[16px]" : "text-[17px]"
            }`}
          >
            Spiral Lab
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const isWhy = item.label === "Why us";
            const isJoin = item.label === "Join us";
            const hasDropdown = isWhy || isJoin;
            const dropdownKey: DropdownKey = isWhy ? "why" : isJoin ? "join" : null;
            const isOpen = openDropdown === dropdownKey;
            const items = isWhy ? WHY_ITEMS : isJoin ? JOIN_ITEMS : [];
            const isActive =
              (item.href === "/services" && pathname === "/services") ||
              (item.href === "/work" && pathname === "/work") ||
              (item.href === "/about" && pathname === "/about") ||
              (item.href === "/faq" && pathname === "/faq") ||
              (item.href === "/join" && pathname === "/join");

            if (!hasDropdown) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 ${
                    isScrolled ? "h-9 px-3.5 text-[14px]" : "h-10 px-4 text-[15px]"
                  } ${
                    isActive
                      ? "bg-[#143B2F] text-[var(--accent-loud)]"
                      : "text-[#A9B8B1] hover:text-[#FDFDF8] hover:bg-[#102B23]/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                data-nav-dropdown
                className="relative"
                onMouseEnter={() => handleDropdownEnter(dropdownKey)}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : dropdownKey)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200 cursor-pointer ${
                    isScrolled ? "h-9 px-3.5 text-[14px]" : "h-10 px-4 text-[15px]"
                  } ${
                    isOpen || isActive
                      ? "bg-[#143B2F] text-[#FDFDF8] shadow-sm"
                      : "text-[#A9B8B1] hover:text-[#FDFDF8] hover:bg-[#102B23]/60"
                  }`}
                >
                  {item.label}
                  <Chevron open={isOpen} />
                </button>

                {/* Animated Dropdown Menu Panel */}
                <div
                  className={`absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[304px] rounded-[22px] border border-[rgba(253,253,248,0.16)] bg-[#0A1D17]/95 p-2 backdrop-blur-2xl shadow-2xl shadow-[#050B09]/90 z-50 origin-top transition-all duration-250 ease-out ${
                    isOpen
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 -translate-y-2.5 scale-[0.97] pointer-events-none"
                  }`}
                  role="menu"
                  aria-label={item.label}
                  aria-hidden={!isOpen}
                >
                  {items.map((sub) => (
                    <Link
                      key={sub.title}
                      href={sub.href}
                      role="menuitem"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => setOpenDropdown(null)}
                      className="group/item flex items-center gap-3.5 rounded-[16px] p-2.5 transition-colors duration-150 hover:bg-[#12382B]/85 text-left"
                    >
                      {/* Tactile Mint-Green Grid Badge */}
                      <span
                        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-[#092B21] shadow-sm overflow-hidden"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(144, 238, 179, 0.9) 0%, rgba(74, 165, 124, 0.95) 100%)",
                        }}
                      >
                        <span
                          className="absolute inset-0 pointer-events-none opacity-25"
                          style={{
                            backgroundImage:
                              "linear-gradient(#050B09 1px, transparent 1px), linear-gradient(90deg, #050B09 1px, transparent 1px)",
                            backgroundSize: "6px 6px",
                          }}
                        />
                        <span className="relative z-10 transition-transform duration-200 group-hover/item:scale-110">
                          {sub.icon}
                        </span>
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="font-head text-[15px] font-semibold text-[#FDFDF8] transition-colors group-hover/item:text-[var(--accent-loud)]">
                          {sub.title}
                        </div>
                        <div className="text-[12px] text-[#94A39C] truncate">
                          {sub.subtitle}
                        </div>
                      </div>

                      <Arrow
                        size={15}
                        className="shrink-0 text-[var(--accent-loud)] opacity-0 -translate-x-1.5 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={nextAccent}
            aria-label={`Accent color: ${accent}. Click to switch.`}
            title="Switch accent color"
            className={`relative flex items-center rounded-full border border-[rgba(253,253,248,0.1)] bg-[#12302A] p-1 cursor-pointer transition-all duration-300 ${
              isScrolled ? "h-9 w-[66px]" : "h-10 w-[72px]"
            }`}
          >
            <span
              className={`flex items-center justify-center rounded-full text-[#050B09] transition-transform duration-300 ${
                isScrolled ? "h-7 w-7" : "h-8 w-8"
              }`}
              style={{
                backgroundColor: ACCENT_HEX[accent],
                transform: `translateX(${ACCENTS.indexOf(accent) * (isScrolled ? 11 : 12)}px)`,
                transitionTimingFunction: "var(--ease)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M11.5 8.6A5 5 0 0 1 5.4 2.5a5 5 0 1 0 6.1 6.1Z" />
              </svg>
            </span>
          </button>
          <Link
            href="/contact"
            className={`btn-interactive inline-flex items-center gap-2.5 rounded-full bg-[#EEF1EC] font-medium text-[#050B09] hover:bg-[var(--accent-loud)] ${
              isScrolled
                ? "h-10 px-4 sm:px-5 text-[14px] sm:text-[15px]"
                : "h-12 px-5 sm:px-6 text-[15px] sm:text-[16px]"
            }`}
          >
            Get in touch
            <Arrow />
          </Link>
        </div>
      </div>
    </header>
  );
}
