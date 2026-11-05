"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer id="footer" className="overflow-hidden bg-[#050B09] pt-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-y-10 border-b border-[rgba(253,253,248,0.14)] pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-head text-[16px] font-semibold text-[#FDFDF8]">Pakistan</span>
              <span className="text-[13px] text-[#94A39C]">(Studio)</span>
              <svg className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,0.14)]" viewBox="0 0 30 20" role="img" aria-label="Pakistan flag">
                <rect width="30" height="20" fill="#01411C" />
                <rect width="7.5" height="20" fill="#fff" />
                <circle cx="18.4" cy="10" r="4.6" fill="#fff" />
                <circle cx="20" cy="9" r="4" fill="#01411C" />
                <path d="M22.3 7.1l.55 1.62 1.72.02-1.38 1.02.5 1.64-1.39-.98-1.39.98.5-1.64-1.38-1.02 1.72-.02z" fill="#fff" />
              </svg>
            </div>
            <p className="mt-2.5 text-[15px] leading-[1.5] text-[#CED5D0]">Lahore, Punjab, Pakistan</p>
            <a href="tel:+923045480586" className="font-mono-x mt-1.5 inline-block text-[14px] text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              +92 304 548 0586
            </a>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-head text-[16px] font-semibold text-[#FDFDF8]">USA</span>
              <span className="text-[13px] text-[#94A39C]">(Office)</span>
              <svg className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,0.14)]" viewBox="0 0 30 20" role="img" aria-label="USA flag">
                <rect width="30" height="20" fill="#fff" />
                <g fill="#B22234">
                  <rect y="0" width="30" height="1.54" />
                  <rect y="3.08" width="30" height="1.54" />
                  <rect y="6.15" width="30" height="1.54" />
                  <rect y="9.23" width="30" height="1.54" />
                  <rect y="12.31" width="30" height="1.54" />
                  <rect y="15.38" width="30" height="1.54" />
                  <rect y="18.46" width="30" height="1.54" />
                </g>
                <rect width="12" height="10.77" fill="#3C3B6E" />
                <g fill="#fff">
                  <circle cx="1.6" cy="1.5" r="0.55" /><circle cx="3.7" cy="1.5" r="0.55" /><circle cx="5.8" cy="1.5" r="0.55" /><circle cx="7.9" cy="1.5" r="0.55" /><circle cx="10" cy="1.5" r="0.55" />
                  <circle cx="1.6" cy="4.1" r="0.55" /><circle cx="3.7" cy="4.1" r="0.55" /><circle cx="5.8" cy="4.1" r="0.55" /><circle cx="7.9" cy="4.1" r="0.55" /><circle cx="10" cy="4.1" r="0.55" />
                  <circle cx="1.6" cy="6.7" r="0.55" /><circle cx="3.7" cy="6.7" r="0.55" /><circle cx="5.8" cy="6.7" r="0.55" /><circle cx="7.9" cy="6.7" r="0.55" /><circle cx="10" cy="6.7" r="0.55" />
                  <circle cx="1.6" cy="9.3" r="0.55" /><circle cx="3.7" cy="9.3" r="0.55" /><circle cx="5.8" cy="9.3" r="0.55" /><circle cx="7.9" cy="9.3" r="0.55" /><circle cx="10" cy="9.3" r="0.55" />
                </g>
              </svg>
            </div>
            <p className="mt-2.5 text-[15px] leading-[1.5] text-[#CED5D0]">30 N Gould St #34523, Sheridan, WY 82801</p>
            <a href="tel:+13070000000" className="font-mono-x mt-1.5 inline-block text-[14px] text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              +1 (307) 000-0000
            </a>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-[12px] font-mono-x uppercase tracking-wider text-[#94A39C]">Working hours</h3>
              <p className="mt-1.5 text-[15px] font-medium leading-[1.4] text-[#FDFDF8]">Mon – Fri · 10:00a – 7:00p PKT</p>
              <p className="mt-1 text-[13px] leading-[1.4] text-[#94A39C]">UTC+5 · overlaps EU mornings &amp; US evenings</p>
            </div>
            <div>
              <h3 className="text-[12px] font-mono-x uppercase tracking-wider text-[#94A39C]">Response time</h3>
              <p className="mt-1 text-[14px] text-[#CED5D0]">Within 24 hours · weekdays</p>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-mono-x uppercase tracking-wider text-[#94A39C]">Write to us</h3>
            <a
              href="mailto:work.jawwadhussain@gmail.com"
              className="mt-1.5 inline-block text-[16px] font-medium break-all underline decoration-[var(--accent-loud)] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[var(--accent-loud)]"
            >
              work.jawwadhussain@gmail.com
            </a>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="https://www.linkedin.com/company/spiral-lab1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-colors duration-150 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://x.com/spirallab1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-colors duration-150 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61579846557371"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-colors duration-150 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/spirallab.official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,253,248,0.14)] bg-[#091612] text-[#FDFDF8] transition-colors duration-150 hover:border-[var(--accent-loud)] hover:bg-[var(--accent-loud)] hover:text-[#050B09]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
            <Link href="/services" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              Capabilities
            </Link>
            <Link href="/work" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              Work
            </Link>
            <Link href="/about" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              About us
            </Link>
            <Link href="/faq" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              FAQ
            </Link>
            <Link href="/join" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              Careers &amp; Join
            </Link>
            <Link href="/blog" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              Insights
            </Link>
            <Link href="/contact" className="inline-flex h-8 items-center text-[#94A39C] transition-colors duration-150 hover:text-[var(--accent-loud)]">
              Contact
            </Link>
          </nav>
          <p className="max-w-[56ch] text-[13px] leading-[1.5] text-[#94A39C]">
            Every engagement is under mutual NDA. Code, weights, and model artifacts are work for hire, owned by you.
          </p>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="select-none" aria-hidden="true">
        <div className="font-head px-4 pt-4 pb-12 sm:pb-16 lg:pb-20 text-center text-[clamp(3.75rem,16.5vw,19.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] text-[var(--accent-loud)]">
          Spiral Lab
        </div>
      </div>
    </footer>
  );
}
