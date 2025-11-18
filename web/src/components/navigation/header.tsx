"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MagnifyingGlassIcon, BellIcon } from "@heroicons/react/24/outline";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Box Office", href: "#box-office" },
  { label: "New & Popular", href: "#new-popular" },
  { label: "Series", href: "#series" },
  { label: "Originals", href: "#originals" },
];

export function Header() {
  const { scrollY } = useScroll();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const backgroundColor = useTransform(scrollY, [0, 200], [
    "rgba(0, 0, 0, 0)",
    "rgba(0, 0, 0, 0.92)",
  ]);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      style={{ backgroundColor }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-lg transition-all duration-500"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
          <span className="font-black text-netflix-red drop-shadow-[0_0_12px_rgba(229,9,20,0.75)]">
            NOVA
          </span>
          <span className="text-white/80">FLIX</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-white/80">
          <div
            className={`hidden items-center gap-3 rounded-full border border-white/10 px-4 py-1.5 transition-all duration-300 hover:border-white/40 hover:bg-white/5 sm:flex ${
              hasScrolled ? "opacity-100" : "opacity-0 md:opacity-100"
            }`}
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
            <input
              placeholder="Search films & people"
              className="w-40 bg-transparent text-sm outline-none placeholder:text-white/40"
            />
          </div>
          <button
            type="button"
            className="rounded-full border border-white/10 p-2 transition hover:border-white/40 hover:bg-white/10"
            aria-label="Notifications"
          >
            <BellIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-sm font-semibold uppercase tracking-wide transition hover:border-white/40 hover:bg-white/20"
          >
            JL
          </button>
          <button
            type="button"
            className="flex lg:hidden"
            onClick={() => setMobileMenuOpen((state) => !state)}
            aria-label="Toggle menu"
          >
            <span className="relative h-5 w-6">
              <span
                className={`absolute inset-x-0 top-0 h-0.5 rounded-full bg-white transition-transform duration-300 ${
                  isMobileMenuOpen ? "translate-y-[10px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-white transition-opacity duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-white transition-transform duration-300 ${
                  isMobileMenuOpen ? "-translate-y-[10px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="border-t border-white/10 bg-black/95 px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-4 text-base text-white/80">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-lg border border-white/5 px-4 py-2 transition hover:border-white/30 hover:bg-white/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
}
