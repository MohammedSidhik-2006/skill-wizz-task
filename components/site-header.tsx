"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getSessionUser,
  setSessionUser,
  type SkillKwizUser,
} from "@/lib/auth-store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [sessionUser, setLocalUser] = useState<SkillKwizUser | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Eagerly prefetch all 4 routes on mount so navigation is instant
  useEffect(() => {
    for (const link of navLinks) {
      router.prefetch(link.href);
    }
    router.prefetch("/services?mode=signup");
  }, [router]);

  // Keep header in sync with localStorage auth session
  useEffect(() => {
    const syncAuth = () => setLocalUser(getSessionUser());
    syncAuth();
    window.addEventListener("skillkwiz-auth-changed", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("skillkwiz-auth-changed", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  useEffect(() => {
    setIsNavigating(false);
    setIsMenuOpen(false);
    setLocalUser(getSessionUser());
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const handleNavClick = (targetHref: string) => {
    setIsMenuOpen(false);
    const targetPath = targetHref.split("?")[0].split("#")[0] || "/";
    if (targetPath !== pathname) {
      setIsNavigating(true);
      window.setTimeout(() => setIsNavigating(false), 4000);
    }
  };

  const handleSignOut = () => {
    setSessionUser(null);
    setIsMenuOpen(false);
    if (pathname === "/services") {
      router.replace("/services");
    }
  };

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-2 sm:px-4 pointer-events-none transform-gpu">
      {/* Instant visual navigation progress bar */}
      {isNavigating && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-0.5 bg-[#f6c648] z-[60] animate-pulse"
        />
      )}

      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto relative w-full max-w-4xl mx-auto text-white rounded-b-2xl md:rounded-b-3xl transition-[background-color,box-shadow,border-color] duration-200 border-x border-b ${
          isScrolled
            ? "bg-[#2a5282] shadow-[0_12px_32px_-8px_rgba(4,26,74,0.45)] border-white/15"
            : "bg-[#335f92] shadow-[0_8px_24px_-10px_rgba(4,26,74,0.35)] border-white/10"
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 sm:px-6 gap-3 transition-[height] duration-200 ${
            isScrolled ? "h-14 sm:h-[60px]" : "h-16"
          }`}
        >
          {/* Logo + SkillKwiz Brand Name + Tagline */}
          <Link
            href="/"
            prefetch
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap active:scale-[0.98] transition-transform duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] rounded-md"
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz logo"
              width={36}
              height={36}
              priority
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white leading-none">
                Skill<span className="text-[#f6c648]">Kwiz</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-[#c3dfff] tracking-tight mt-0.5">
                How much do you know?
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative group py-2 px-3 lg:px-4 text-sm lg:text-[15px] whitespace-nowrap rounded-md active:scale-[0.97] transition-[color,transform] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] ${
                    isActive
                      ? "text-[#f6c648] font-semibold"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#c3dfff] to-[#f6c648] origin-left transition-transform duration-200 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            {sessionUser ? (
              <div className="ml-2 flex items-center gap-1.5">
                <Link
                  href="/services"
                  prefetch
                  onClick={() => handleNavClick("/services")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs lg:text-sm font-medium px-3.5 py-1.5 whitespace-nowrap transition-colors"
                  title={`Signed in as ${sessionUser.email}`}
                >
                  <User className="w-3.5 h-3.5 text-[#f6c648]" />
                  <span>{sessionUser.firstName}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="inline-flex items-center justify-center rounded-full bg-[#f73e5d]/90 hover:bg-[#f73e5d] text-white p-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/services?mode=signup"
                prefetch
                onClick={() => handleNavClick("/services?mode=signup")}
                className="ml-2 inline-flex items-center justify-center rounded-full bg-[#f73e5d] hover:bg-[#e13250] active:scale-[0.97] text-white text-sm font-semibold px-5 py-1.5 whitespace-nowrap shadow-sm transition-[background-color,transform,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
              >
                Sign Up
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 active:scale-95 transition-[background-color,transform] duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] shrink-0"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden flex flex-col items-stretch px-4 pb-5 pt-2 border-t border-white/15 bg-[#2a5282] rounded-b-2xl shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleNavClick(link.href)}
                  className={`py-3 px-3 text-base rounded-lg text-center transition-colors duration-100 ${
                    isActive
                      ? "text-[#f6c648] font-semibold bg-white/10"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {sessionUser ? (
              <div className="mt-2 flex items-center justify-between gap-2 bg-white/10 rounded-xl px-4 py-2.5">
                <span className="text-sm text-white truncate">
                  Signed in as <strong>{sessionUser.firstName}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f73e5d] hover:bg-[#e13250] text-white text-xs font-semibold px-3.5 py-1.5 shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/services?mode=signup"
                prefetch
                onClick={() => handleNavClick("/services?mode=signup")}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#f73e5d] hover:bg-[#e13250] active:scale-[0.98] text-white text-base font-semibold py-2.5 px-6 shadow-sm transition-[background-color,transform] duration-150"
              >
                Sign Up
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
