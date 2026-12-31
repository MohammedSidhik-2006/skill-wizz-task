import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand / About Us Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648] rounded-md"
            >
              <Image
                src="/images/logo.png"
                alt="SkillKwiz logo"
                width={32}
                height={32}
                loading="lazy"
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-bold tracking-tight">
                Skill<span className="text-[#f6c648]">Kwiz</span>
              </span>
            </Link>
            <p className="text-sm text-white/85 leading-relaxed mb-4 max-w-sm text-justify">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="inline-flex items-center gap-3 text-sm font-medium">
              <a
                href="mailto:info@skillkwiz.com"
                className="text-white/95 hover:text-[#f6c648] transition-colors"
              >
                Contact
              </a>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <a
                href="mailto:info@skillkwiz.com?subject=Sales%20Inquiry"
                className="text-white/95 hover:text-[#f6c648] transition-colors"
              >
                Sales
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c3dfff] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/about#leadership"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  Investors
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c3dfff] mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#f6c648] shrink-0" />
                <span>
                  5th Block, Jayanagar,
                  <br />
                  Bangalore 560041
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#f6c648] shrink-0" />
                <a
                  href="mailto:info@skillkwiz.com"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  info@skillkwiz.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#f6c648] shrink-0" />
                <a
                  href="tel:+919740377330"
                  className="hover:text-[#f6c648] transition-colors"
                >
                  +91-9740377330
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 bg-[#00327a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs sm:text-sm text-center text-white/75">
          Copyright © 2025 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
