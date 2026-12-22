"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, PROFILE, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 z-50 px-3 sm:px-6 md:px-10 pt-3 pointer-events-none">
      {/* Floating 3D Glass Bar */}
      <div className="pointer-events-auto relative w-full h-[64px] max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 rounded-2xl bg-gradient-to-b from-white/[0.13] via-white/[0.05] to-[#030014]/65 backdrop-blur-2xl backdrop-saturate-150 border border-t-white/30 border-x-white/[0.16] border-b-white/[0.07] shadow-[0_20px_44px_-10px_rgba(3,0,20,0.88),0_8px_24px_-6px_rgba(112,66,248,0.28),inset_0_1.5px_1px_rgba(255,255,255,0.34),inset_0_-2px_6px_rgba(112,66,248,0.22)]">
        {/* Top specular glass edge sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        {/* Logo + Name */}
        <Link href="#about-me" className="flex items-center group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-white/[0.14] to-white/[0.03] border border-t-white/30 border-white/15 shadow-[0_6px_14px_rgba(3,0,20,0.6),inset_0_1px_1px_rgba(255,255,255,0.3)] group-hover:-translate-y-0.5 transition-transform duration-200">
            <Image
              src="/logo.png"
              alt={`${PROFILE.name} Logo`}
              width={40}
              height={40}
              draggable={false}
              className="cursor-pointer h-8 w-8 object-contain"
            />
          </div>
          <span className="hidden md:flex font-bold ml-3 text-gray-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] group-hover:text-white transition">
            {PROFILE.name}
          </span>
        </Link>

        {/* Web Navbar 3D Glass Capsule */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex w-auto h-full flex-row items-center justify-between"
        >
          <div className="flex items-center justify-between gap-1 lg:gap-1.5 w-full h-auto rounded-full bg-gradient-to-b from-white/[0.11] via-white/[0.04] to-black/25 backdrop-blur-xl border border-t-white/30 border-x-white/[0.15] border-b-white/[0.06] px-2.5 py-1.5 text-sm lg:text-[15px] text-gray-200 shadow-[0_10px_24px_-6px_rgba(3,0,20,0.8),inset_0_1px_1px_rgba(255,255,255,0.28),inset_0_-2px_4px_rgba(0,0,0,0.35)]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer rounded-full px-3.5 py-1.5 border border-transparent hover:-translate-y-0.5 hover:border-t-white/30 hover:border-white/15 hover:bg-gradient-to-b hover:from-white/[0.18] hover:to-white/[0.04] hover:text-white hover:shadow-[0_6px_16px_rgba(112,66,248,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </nav>

        {/* 3D Glass Orb Social Icons (Web) */}
        <div className="hidden md:flex flex-row gap-2.5 items-center">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
              aria-label={name}
              title={name}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-white/[0.16] to-white/[0.03] border border-t-white/35 border-x-white/[0.15] border-b-white/[0.06] backdrop-blur-md text-gray-100 shadow-[0_8px_18px_rgba(3,0,20,0.7),inset_0_1.5px_1px_rgba(255,255,255,0.35),inset_0_-2px_4px_rgba(112,66,248,0.22)] hover:-translate-y-0.5 hover:scale-105 hover:border-purple-300/60 hover:text-white hover:shadow-[0_10px_22px_rgba(112,66,248,0.45),inset_0_1.5px_1px_rgba(255,255,255,0.45)] active:translate-y-0 transition-all duration-200"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </Link>
          ))}
        </div>

        {/* 3D Hamburger Button */}
        <button
          type="button"
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-white/[0.15] to-white/[0.03] border border-t-white/35 border-white/15 backdrop-blur-md text-white text-xl shadow-[0_8px_18px_rgba(3,0,20,0.7),inset_0_1px_1px_rgba(255,255,255,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile 3D Glass Drawer */}
      {isMobileMenuOpen && (
        <div className="pointer-events-auto mt-2.5 w-full max-w-7xl mx-auto rounded-2xl bg-gradient-to-b from-white/[0.12] via-[#070322]/85 to-[#030014]/90 backdrop-blur-2xl backdrop-saturate-150 border border-t-white/25 border-white/[0.14] shadow-[0_24px_48px_rgba(3,0,20,0.88),inset_0_1px_1px_rgba(255,255,255,0.28)] p-5 flex flex-col items-center text-gray-200 md:hidden">
          <div className="flex flex-col items-center gap-2 w-full max-w-xs">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="w-full rounded-full py-2 px-4 text-center border border-transparent hover:border-white/20 hover:bg-gradient-to-b hover:from-white/[0.14] hover:to-white/[0.03] hover:text-white transition"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-5">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-white/[0.16] to-white/[0.03] border border-t-white/30 border-white/15 backdrop-blur-md text-white shadow-[0_8px_16px_rgba(3,0,20,0.65),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:scale-105 transition"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
