// components/Header.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Orbital Tiers", href: "#" },
  { name: "System Architecture", href: "#" },
  { name: "Telemetry", href: "#" },
  { name: "Partner Nodes", href: "#" },
];

// --- Inline SVG Icons ---
const GlobeIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
    />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
    />
  </svg>
);

const UserIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
    />
  </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const userButtonRef = useRef<HTMLButtonElement>(null);
  const profilePopupRef = useRef<HTMLDivElement>(null);

  // Close profile popup when clicking outside
  useEffect(() => {
    if (!isProfileOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        profilePopupRef.current &&
        !profilePopupRef.current.contains(event.target as Node) &&
        userButtonRef.current &&
        !userButtonRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileOpen]);

  // Handle escape key to close popup
  useEffect(() => {
    if (!isProfileOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isProfileOpen]);

  // Profile popup content
  const profilePopupContent = isProfileOpen ? (
    <motion.div
      key="profile-dropdown"
      ref={profilePopupRef}
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ duration: 0.2 }}
      className="fixed right-6 top-14 z-[99999] w-[320px] rounded-xl border border-orange-500/30 bg-black/95 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl"
    >
      <button
        onClick={() => setIsProfileOpen(false)}
        className="absolute right-4 top-4 text-white/50 transition-colors hover:text-orange-500"
        type="button"
        aria-label="Close profile"
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      <h3 className="pr-6 text-lg font-bold text-white">
        AURIXx Profile
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-white/80">
        Your profile helps improve your interactions with
        select AURIXx experiences.
      </p>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          className="flex-1 rounded-full border border-orange-500 bg-transparent py-2.5 text-sm font-bold text-orange-500 transition-all hover:bg-orange-500/10"
        >
          Log in
        </button>

        <button
          type="button"
          className="flex-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 py-2.5 text-sm font-bold text-white transition-all hover:shadow-[0_0_15px_rgba(249,115,22,0.4)]"
        >
          Create profile
        </button>
      </div>
    </motion.div>
  ) : null;

  return (
    <header className="fixed top-0 left-0 z-[9999] w-full">

      {/* Top Utility Bar */}
      <div className="relative flex h-12 w-full items-center justify-end overflow-visible border-b border-orange-500/10 bg-black px-6">

        <div className="flex items-center gap-6 text-sm font-medium text-white">

          <button className="flex items-center gap-1 transition-colors hover:text-orange-400">
            <GlobeIcon className="h-[18px] w-[18px]" />
            <span>English</span>
            <ChevronDownIcon className="h-3.5 w-3.5" />
          </button>

          <a
            href="#"
            className="transition-colors hover:text-orange-400"
          >
            Contact us
          </a>

          <a
            href="#"
            className="transition-colors hover:text-orange-400"
          >
            AWS Marketplace
          </a>

          <button className="flex items-center gap-1 transition-colors hover:text-orange-400">
            <span>Support</span>
            <ChevronDownIcon className="h-3.5 w-3.5" />
          </button>

          <button className="flex items-center gap-1 transition-colors hover:text-orange-400">
            <span>My account</span>
            <ChevronDownIcon className="h-3.5 w-3.5" />
          </button>

          {/* User Icon & Popup - using Portal for reliable rendering */}
          <div className="relative flex items-center">
            <button
              ref={userButtonRef}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={`transition-colors ${
                isProfileOpen
                  ? "text-orange-500"
                  : "hover:text-orange-400"
              }`}
              aria-label="Toggle user profile"
              type="button"
            >
              <UserIcon className="h-6 w-6" />
            </button>
          </div>

        </div>

      </div>

      {/* Main Navigation */}
      <div className="relative z-0 w-full border-b border-orange-500/20 bg-black/80 backdrop-blur-xl">

        <div className="mx-auto flex h-[64px] w-full items-center justify-between px-4 md:h-[72px] md:px-6">

          {/* Left Side */}
          <div className="flex items-center">

            {/* Logo */}
            <div className="flex shrink-0 items-center">

              <img
                src="/aurixx-logo.webp"
                alt="Amazon AURIXx Logo"
                className="h-10 w-auto object-contain md:h-12"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";

                  const parent =
                    (e.target as HTMLImageElement).parentElement;

                  if (
                    parent &&
                    !parent.querySelector(".fallback-text")
                  ) {
                    const fallback = document.createElement("span");

                    fallback.className =
                      "fallback-text text-xl md:text-2xl font-black uppercase tracking-tighter bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent";

                    fallback.innerText = "AURIXx";

                    parent.appendChild(fallback);
                  }
                }}
              />

            </div>

            {/* Divider */}
            <div className="mx-5 hidden h-6 w-px bg-orange-500/30 md:block" />

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-6 lg:flex">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-white transition-colors hover:text-orange-400"
                >
                  {link.name}
                </a>
              ))}

            </nav>

          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 lg:gap-6">

            {/* Search */}
            <button className="hidden items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-orange-400 md:flex">
              <SearchIcon className="h-[18px] w-[18px]" />
              <span>Search</span>
            </button>

            {/* Sign In */}
            <a
              href="#"
              className="hidden text-sm font-medium text-white transition-colors hover:text-orange-400 md:block"
            >
              Sign in to console
            </a>

            {/* CTA */}
            <div className="hidden md:block">

              <button className="group relative overflow-hidden rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-bold tracking-wide text-orange-400 transition-all hover:text-white hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]">

                <span className="relative z-10">
                  Access Terminal
                </span>

                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-orange-600 to-amber-500 transition-transform duration-300 group-hover:translate-x-0" />

              </button>

            </div>

            {/* Mobile Toggle */}
            <button
              className="text-white hover:text-orange-500 lg:hidden"
              onClick={() =>
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }
              type="button"
            >

              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />

              </svg>

            </button>

          </div>

        </div>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>

        {isMobileMenuOpen && (

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-orange-500/20 bg-black/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >

            <div className="flex flex-col gap-6">

              {/* Main Links */}
              <div className="flex flex-col gap-4">

                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-[15px] font-medium text-white hover:text-orange-400"
                  >
                    {link.name}
                  </a>
                ))}

              </div>

              {/* Divider */}
              <div className="h-px w-full bg-orange-500/20" />

              {/* Utility Links */}
              <div className="flex flex-col gap-4">

                <div className="flex items-center gap-2 text-sm text-white">
                  <GlobeIcon className="h-4 w-4" />
                  <span>English</span>
                </div>

                <a
                  href="#"
                  className="text-sm font-medium text-white hover:text-orange-400"
                >
                  Contact us
                </a>

                <a
                  href="#"
                  className="text-sm font-medium text-white hover:text-orange-400"
                >
                  AWS Marketplace
                </a>

                <a
                  href="#"
                  className="text-sm font-medium text-white hover:text-orange-400"
                >
                  Support
                </a>

                <a
                  href="#"
                  className="text-sm font-medium text-white hover:text-orange-400"
                >
                  My account
                </a>

              </div>

              {/* Divider */}
              <div className="h-px w-full bg-orange-500/20" />

              {/* Buttons */}
              <div className="flex flex-col gap-4 pb-2">

                <a
                  href="#"
                  className="text-center text-sm font-medium text-white hover:text-orange-400"
                >
                  Sign in to console
                </a>

                <button className="w-full rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 text-sm font-bold tracking-wider text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                  Access Terminal
                </button>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

      {/* Render profile popup using Portal to avoid any clipping/overflow issues */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence mode="wait">
            {profilePopupContent}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}