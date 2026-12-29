"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/products";
import { SlakeLogo } from "./SlakeLogo";

const NAV_LINKS = [
  { href: "/#our-water", label: "Our water" },
  { href: "/#everyday-uses", label: "Everyday uses" },
  { href: "/#how-it-works", label: "How ordering works" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isOrderPage = pathname === "/order" || pathname === "/contactus";

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-xl"
        >
          <SlakeLogo variant="dark" showTagline />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[#0284C7] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A] hover:text-[#0284C7] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#0284C7]" />
            {CONTACT_PHONE}
          </a>
          <Link
            href="/order"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all active:scale-[0.98] ${
              isOrderPage
                ? "bg-[#0B1F3A] shadow-sky-900/20 hover:bg-[#0F3159]"
                : "bg-[#0284C7] shadow-sky-600/20 hover:bg-[#0369A1]"
            }`}
          >
            Order water
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#0B1F3A] hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-sky-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-base font-semibold text-[#0B1F3A] hover:text-[#0284C7]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            <a
              href={CONTACT_PHONE_HREF}
              className="inline-flex items-center gap-2 text-base font-bold text-[#0B1F3A]"
            >
              <Phone className="w-4 h-4 text-[#0284C7]" />
              {CONTACT_PHONE}
            </a>
            <Link
              href="/order"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0369A1]"
            >
              Order water
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
