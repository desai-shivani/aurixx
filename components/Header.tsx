// components/Header.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Orbital Tiers", href: "#" },
  { name: "System Architecture", href: "#" },
  { name: "Telemetry", href: "#" },
  { name: "Partner Nodes", href: "#" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-orange-500/20 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        
        {/* Logo Area - Full text fallback if image missing */}
        <div className="flex items-center">
          <img 
            src="/aurixx-logo.webp" 
            alt="Amazon AURIXx Logo" 
            className="h-16 w-auto md:h-20 object-contain"
            onError={(e) => {
              // Hide broken image and show text fallback
              (e.target as HTMLImageElement).style.display = 'none';
              const parent = (e.target as HTMLImageElement).parentElement;
              if (parent) {
                const fallback = document.createElement('span');
                fallback.className = 'text-2xl font-black uppercase tracking-tighter bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent';
                fallback.innerText = 'AURIXx';
                parent.appendChild(fallback);
              }
            }}
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium uppercase tracking-[0.1em] text-neutral-400 transition-colors hover:text-orange-400 hover:border-b hover:border-orange-500"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button className="group relative overflow-hidden rounded-lg bg-orange-500/10 px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-orange-400 border border-orange-500/30 transition-all hover:bg-orange-500 hover:text-white hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]">
            <span className="relative z-10">Access Terminal</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-orange-600 to-amber-500 transition-transform duration-300 group-hover:translate-x-0" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="text-neutral-400 hover:text-orange-500 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-orange-500/20 bg-black/95 px-6 py-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium uppercase tracking-[0.1em] text-neutral-400 hover:text-orange-400"
                >
                  {link.name}
                </a>
              ))}
              <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                Access Terminal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}