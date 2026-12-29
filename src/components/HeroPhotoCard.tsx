import React from "react";
import Image from "next/image";
import { Check, Droplets, Truck } from "lucide-react";

export function HeroPhotoCard() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <div className="absolute -inset-4 bg-gradient-to-tr from-sky-200/60 via-cyan-100/50 to-blue-100/40 rounded-[2.5rem] blur-2xl" />

      <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-sky-900/15 border border-sky-100">
        <div className="relative overflow-hidden rounded-[1.5rem] h-[360px] sm:h-[420px]">
          <Image
            src="/images/slake-sky-900.jpg"
            alt="Two Slake Water 5-gallon bottles held up against a blue sky"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 512px"
            className="object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-transparent" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#0B1F3A] shadow-sm">
              <Droplets className="w-3.5 h-3.5 text-[#0284C7]" />
              18.9 L • 5-Gallon Bottles
            </span>
            <span className="inline-flex items-center rounded-full bg-[#0B1F3A]/75 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white">
              Mon – Fri
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-[#F8FBFF] border border-sky-100 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#0284C7]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1F3A]">
                Delivered right to your door
              </p>
              <p className="text-xs text-slate-500">
                Minimum 7 bottles • Starting at $14 each
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <Check className="w-3.5 h-3.5" />
            Included
          </div>
        </div>
      </div>
    </div>
  );
}
