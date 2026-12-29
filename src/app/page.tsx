import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Clock,
  Coffee,
  CupSoda,
  Droplets,
  Info,
  Leaf,
  Phone,
  ShieldCheck,
  Snowflake,
  Sun,
  Utensils,
} from "lucide-react";
import { HeroPhotoCard } from "@/components/HeroPhotoCard";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  WATER_PRODUCTS,
} from "@/lib/products";

const KITCHEN_USES = [
  { icon: Coffee, text: "Brew tea and coffee" },
  { icon: Utensils, text: "Prepare rice, soups and other meals" },
  { icon: CupSoda, text: "Mix juices and other beverages" },
  { icon: Snowflake, text: "Make ice cubes" },
  {
    icon: Briefcase,
    text: "Fill reusable bottles for work, school and outings",
    span: true,
  },
];

const ORDER_STEPS = [
  { num: "01", title: "Visit our Order Page." },
  { num: "02", title: "Select your water type and quantity." },
  { num: "03", title: "Enter your delivery address and contact details." },
  { num: "04", title: "Submit your order to arrange delivery." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F0F9FF]/60 to-[#F8FBFF] pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                Slake Water Inc. • A Canadian Company
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B1F3A] leading-[1.08]">
                Premium water.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F5FCC] via-[#0284C7] to-[#38BDF8]">
                  Delivered to your door.
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Keep your home or business stocked with Slake Water. Choose
                alkaline, reverse osmosis or distilled water in convenient
                5-gallon bottles, delivered to your location Monday through
                Friday.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/order"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-sky-600/25 hover:bg-[#0369A1] transition-all active:scale-[0.98]"
                >
                  Order your water
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#our-water"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-7 py-3.5 text-base font-semibold text-[#0B1F3A] hover:border-[#0284C7] hover:text-[#0284C7] transition-all"
                >
                  See our water
                </Link>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-sky-100">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1F3A]">
                  <Droplets className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span>5-gallon (18.9 L) bottles</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1F3A]">
                  <Calendar className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span>Monday to Friday delivery</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1F3A]">
                  <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span>From $14 a bottle, delivered</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroPhotoCard />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STATEMENT BAND (from slakewater.com) */}
      <section className="border-y border-sky-100 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#0B1F3A] leading-snug">
            From your morning coffee to family meals and everyday hydration,
            Slake Water fits naturally into your routine.
          </p>
          <Link
            href="/order"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#0284C7] hover:text-[#143F8C] transition-colors group"
          >
            Visit our Order Page to place your order today
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* 2. OUR WATER SELECTION */}
      <section id="our-water" className="scroll-mt-20 py-20 lg:py-24 bg-[#F8FBFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-bold uppercase tracking-wider text-[#0284C7] mb-2">
              Our Water Selection
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Three waters. One simple delivery.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              Every bottle holds 5 gallons (18.9 L), and every price includes
              delivery.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {WATER_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 ${
                  product.featured
                    ? "bg-gradient-to-b from-[#0B1F3A] to-[#0F3159] text-white shadow-2xl shadow-sky-900/20 md:-translate-y-2 border border-sky-400/30"
                    : "bg-white text-[#0B1F3A] border border-sky-100 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-900/5"
                }`}
              >
                {product.featured && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] px-3.5 py-1 text-xs font-bold text-white shadow-md">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${product.badgeBg}`}
                  >
                    {product.badge}
                  </span>
                  <div
                    className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${product.accent} flex items-center justify-center text-white shadow-sm`}
                  >
                    <Droplets className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight">
                  {product.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight">
                    ${product.price.toFixed(2)}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      product.featured ? "text-sky-200" : "text-slate-500"
                    }`}
                  >
                    / per 5-gallon bottle, delivered
                  </span>
                </div>

                <div className="mt-5 flex-1 space-y-4">
                  <p
                    className={`text-sm leading-relaxed ${
                      product.featured ? "text-sky-100/90" : "text-slate-600"
                    }`}
                  >
                    {product.description}
                  </p>

                  {product.equipmentNote && (
                    <div className="flex items-start gap-2.5 rounded-2xl bg-[#EEF5FF] border border-sky-100 px-3.5 py-3 text-xs text-slate-700 leading-relaxed">
                      <Info className="w-4 h-4 shrink-0 text-[#1F5FCC] mt-0.5" />
                      <span>{product.equipmentNote}</span>
                    </div>
                  )}
                </div>

                <Link
                  href={`/order?water=${product.id}`}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                    product.featured
                      ? "bg-[#38BDF8] text-[#0B1F3A] hover:bg-sky-300 shadow-lg"
                      : "bg-[#0284C7] text-white hover:bg-[#0369A1] shadow-md shadow-sky-600/15"
                  }`}
                >
                  {product.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EVERYDAY USES SECTION */}
      <section id="everyday-uses" className="scroll-mt-20 py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#0284C7] mb-2">
                  Water for more than your drinking glass
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                  Make Slake Water part of your kitchen routine.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {KITCHEN_USES.map((item) => (
                  <div
                    key={item.text}
                    className={`flex items-center gap-3.5 rounded-2xl bg-[#F8FBFF] p-4 border border-sky-100 shadow-sm ${
                      item.span ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100/80 text-[#0284C7]">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-[#0B1F3A]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-[2rem] border border-sky-100 bg-white p-2.5 shadow-xl shadow-sky-900/10">
                <div className="relative h-64 sm:h-72 overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/slake-bottle-table.jpg"
                    alt="A Slake Water 5-gallon bottle on a table outdoors"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="rounded-[2rem] bg-gradient-to-br from-[#0284C7] to-[#0B1F3A] p-8 text-white shadow-2xl shadow-sky-900/15">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-sky-100 mb-5">
                  <Clock className="w-3.5 h-3.5" />
                  Household Estimate
                </div>
                <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  About 3 days
                </p>
                <p className="mt-4 text-sm sm:text-base text-sky-100/90 leading-relaxed">
                  A family of four using Slake Water for drinking and food
                  preparation may finish a 5-gallon bottle in about three days.
                  Your household&apos;s usage will depend on how much water you
                  drink and how often you cook.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW ORDERING WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-20 py-20 lg:py-24 bg-[#F8FBFF]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-bold uppercase tracking-wider text-[#0284C7] mb-2">
              Simple Ordering. Convenient Delivery.
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Order in four simple steps.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Our minimum order is seven 5-gallon bottles per delivery.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl bg-white border border-sky-100 p-7 flex flex-col justify-between shadow-sm hover:border-sky-300 transition-colors"
              >
                <span className="text-4xl font-extrabold text-[#38BDF8]/85 mb-5 block">
                  {step.num}
                </span>
                <p className="text-lg font-bold text-[#0B1F3A] leading-snug">
                  {step.title}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-sky-200 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm">
              <Droplets className="w-4 h-4 text-[#0284C7]" />
              <span>
                <strong>7 bottles</strong> — Minimum order per delivery
              </span>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-sky-200 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-sm">
              <Calendar className="w-4 h-4 text-[#0284C7]" />
              <span>
                <strong>Monday to Friday</strong> — Deliveries are available on
                weekdays only
              </span>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-sky-600/20 hover:bg-[#0369A1] transition-all active:scale-[0.98]"
            >
              Start your order
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HYDRATION & SUSTAINABILITY SPLIT CARDS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="overflow-hidden rounded-3xl bg-[#F8FBFF] border border-sky-100 shadow-sm flex flex-col">
              <div className="relative h-60 sm:h-64 w-full">
                <Image
                  src="/images/slake-sky-tilt-900.jpg"
                  alt="Two Slake Water bottles raised against the sky"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-[#0284C7] mb-5">
                  <Sun className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-1.5">
                  Stay hydrated through every season
                </p>
                <h3 className="text-2xl font-extrabold text-[#0B1F3A] mb-3">
                  Hydration matters throughout the year, including colder
                  months.
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Keep water close at hand and make drinking regularly part of
                  your daily routine.
                </p>
                <p className="mt-4 pt-4 border-t border-sky-100 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Fluid needs vary with age, activity, weather and health.
                  Water, other beverages and moisture in food all contribute to
                  your daily intake.
                </p>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl bg-[#F8FBFF] border border-emerald-100 shadow-sm flex flex-col">
              <div className="relative h-60 sm:h-64 w-full">
                <Image
                  src="/images/slake-carry-900.jpg"
                  alt="A Slake Water bottle carried by the neck"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-5">
                  <Leaf className="w-6 h-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                  Refill your bottle. Reduce single-use plastic.
                </p>
                <h3 className="text-2xl font-extrabold text-[#0B1F3A] mb-3">
                  Bring Slake Water with you in a reusable bottle.
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Refilling at home or at work can help reduce your reliance on
                  small, single-use water bottles.
                </p>
                <p className="mt-4 pt-4 border-t border-emerald-100 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  It is a simple habit that keeps water within reach wherever
                  your day takes you.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. READY TO GET STARTED CTA BANNER */}
      <section className="py-16 lg:py-24 bg-[#F8FBFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#0B1F3A] via-[#0F3159] to-[#0284C7] px-8 py-14 sm:px-14 sm:py-16 text-center text-white shadow-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-3">
              Ready to get started?
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Choose your water. Place your order.
            </h2>
            <p className="mt-4 text-lg text-sky-100 max-w-xl mx-auto">
              Enjoy convenient weekday delivery to your home or business.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/order"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-[#0B1F3A] hover:bg-sky-50 transition-all shadow-lg active:scale-[0.98]"
              >
                Order your water
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-7 py-3.5 text-base font-semibold text-white hover:bg-white/20 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call {CONTACT_PHONE}
              </a>
            </div>
            <p className="mt-7 text-xs font-semibold tracking-wider uppercase text-sky-200/80">
              Slake Water Inc. — Refresh Your Routine.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
