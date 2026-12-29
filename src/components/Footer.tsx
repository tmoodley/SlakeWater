import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  BOTTLE_VOLUME_LABEL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  MINIMUM_BOTTLES,
} from "@/lib/products";
import { SlakeWordmark } from "./SlakeLogo";

export function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <Link href="/" className="inline-block focus:outline-none">
              <SlakeWordmark variant="light" className="h-11 w-auto" />
            </Link>
            <p className="text-sm text-sky-200/80 leading-relaxed">
              Premium water, delivered to your door. Refresh your routine.
            </p>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Order your water
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-sky-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-sky-100/80">
              <li>
                <Link
                  href="/#our-water"
                  className="hover:text-white transition-colors"
                >
                  Our water
                </Link>
              </li>
              <li>
                <Link
                  href="/#everyday-uses"
                  className="hover:text-white transition-colors"
                >
                  Everyday uses
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How ordering works
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="hover:text-white transition-colors"
                >
                  Order page
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-sky-300 mb-4">
              Delivery
            </h4>
            <ul className="space-y-2.5 text-sm text-sky-100/80">
              <li>Monday to Friday</li>
              <li className="capitalize">{BOTTLE_VOLUME_LABEL} bottles</li>
              <li>Minimum order: {MINIMUM_BOTTLES} bottles</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-sky-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-sky-100/80">
              <li>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-2 font-semibold text-white hover:text-sky-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <Link
                  href="/order"
                  className="text-sky-300 hover:text-white underline underline-offset-4 transition-colors"
                >
                  Send us your order
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sky-200/60">
          <p>© 2026 Slake Water Inc. A Canadian company.</p>
          <p>Superior quality drinking water.</p>
        </div>
      </div>
    </footer>
  );
}
