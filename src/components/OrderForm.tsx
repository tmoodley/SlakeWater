"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Home,
  Info,
  Loader2,
  Minus,
  Phone,
  Plus,
} from "lucide-react";
import {
  calculateOrderTotals,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  CustomerType,
  DELIVERY_DAYS,
  DeliveryDay,
  getInitialQuantities,
  MAX_BOTTLES_PER_PRODUCT,
  MINIMUM_BOTTLES,
  ProductId,
  QuantitiesMap,
  WATER_PRODUCTS,
} from "@/lib/products";
import { OrderConfirmation, validateOrderPayload } from "@/lib/validation";

interface OrderFormProps {
  initialWater?: ProductId | null;
}

interface FormState {
  customerType: CustomerType;
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  unit: string;
  city: string;
  postalCode: string;
  preferredDay: DeliveryDay;
  notes: string;
}

const EMPTY_FORM: FormState = {
  customerType: "home",
  fullName: "",
  email: "",
  phone: "",
  streetAddress: "",
  unit: "",
  city: "",
  postalCode: "",
  preferredDay: "Any weekday",
  notes: "",
};

export function OrderForm({ initialWater = null }: OrderFormProps) {
  const [quantities, setQuantities] = useState<QuantitiesMap>(() =>
    getInitialQuantities(initialWater)
  );
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] =
    useState<OrderConfirmation | null>(null);

  const {
    items,
    totalBottles,
    totalPrice,
    meetsMinimum,
    remainingToMinimum,
    progressPercent,
  } = calculateOrderTotals(quantities);

  const updateQty = (productId: ProductId, delta: number) => {
    setFormError("");
    setFieldErrors((prev) => ({ ...prev, quantities: "" }));
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.min(
        MAX_BOTTLES_PER_PRODUCT,
        Math.max(0, (prev[productId] || 0) + delta)
      ),
    }));
  };

  const setExactQty = (productId: ProductId, rawValue: string) => {
    setFormError("");
    setFieldErrors((prev) => ({ ...prev, quantities: "" }));
    const parsed = rawValue === "" ? 0 : parseInt(rawValue, 10);
    const clamped = Number.isNaN(parsed)
      ? 0
      : Math.min(MAX_BOTTLES_PER_PRODUCT, Math.max(0, parsed));
    setQuantities((prev) => ({
      ...prev,
      [productId]: clamped,
    }));
  };

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setFormError("");
    setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleOrderSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const payload = {
      quantities,
      ...formData,
    };

    const validation = validateOrderPayload(payload);
    if (!validation.ok) {
      setFormError(validation.error);
      setFieldErrors(
        Object.fromEntries(
          Object.entries(validation.fieldErrors).filter(([, v]) => Boolean(v))
        ) as Record<string, string>
      );
      return;
    }

    setIsSubmitting(true);
    setFormError("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setFormError(
          data?.error ||
            "We could not submit your order right now. Please try again or call us."
        );
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setSubmittedOrder(data.order as OrderConfirmation);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormError(
        `Unable to reach the server. Please try again or call ${CONTACT_PHONE}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartNewOrder = () => {
    setSubmittedOrder(null);
    setQuantities(getInitialQuantities(initialWater));
    setFormData(EMPTY_FORM);
    setFormError("");
    setFieldErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submittedOrder) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-sky-100 p-8 sm:p-12 shadow-xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
          Order Request Received • {submittedOrder.orderNumber}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0B1F3A]">
          Thank you, {submittedOrder.fullName}!
        </h1>
        <p className="mt-3 text-slate-600">
          We have received your Slake Water delivery request and will reach out
          shortly to confirm your{" "}
          <strong>
            {submittedOrder.preferredDay === "Any weekday"
              ? "weekday"
              : submittedOrder.preferredDay}
          </strong>{" "}
          delivery window.
        </p>

        <div className="mt-8 rounded-2xl bg-[#F8FBFF] border border-sky-100 p-6 text-left space-y-4">
          <div className="flex justify-between text-sm border-b border-sky-100 pb-3">
            <span className="text-slate-500 font-medium">Delivery Type</span>
            <span className="font-bold capitalize text-[#0B1F3A]">
              {submittedOrder.customerType}
            </span>
          </div>
          <div className="flex justify-between gap-4 text-sm border-b border-sky-100 pb-3">
            <span className="text-slate-500 font-medium shrink-0">
              Delivery Address
            </span>
            <span className="font-semibold text-[#0B1F3A] text-right">
              {submittedOrder.formattedAddress}
            </span>
          </div>
          <div className="flex justify-between gap-4 text-sm border-b border-sky-100 pb-3">
            <span className="text-slate-500 font-medium shrink-0">Contact</span>
            <span className="font-semibold text-[#0B1F3A] text-right">
              {submittedOrder.phone} • {submittedOrder.email}
            </span>
          </div>
          {submittedOrder.notes && (
            <div className="flex justify-between gap-4 text-sm border-b border-sky-100 pb-3">
              <span className="text-slate-500 font-medium shrink-0">Notes</span>
              <span className="text-[#0B1F3A] text-right">
                {submittedOrder.notes}
              </span>
            </div>
          )}
          <div className="space-y-2 border-b border-sky-100 pb-3">
            <span className="text-sm text-slate-500 font-medium block">
              Bottles Ordered
            </span>
            {submittedOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-[#0B1F3A] font-medium">
                  {item.qty} × {item.name} (18.9 L)
                </span>
                <span className="font-bold text-[#0B1F3A]">
                  ${item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-base font-bold text-[#0B1F3A]">
              Total, delivery included ({submittedOrder.totalBottles} bottles)
            </span>
            <span className="text-2xl font-extrabold text-[#0284C7]">
              ${submittedOrder.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#0284C7] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0369A1] transition-colors"
          >
            Return to Home
          </Link>
          <button
            type="button"
            onClick={handleStartNewOrder}
            className="rounded-full border border-sky-200 bg-white px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#0284C7] transition-colors"
          >
            Place another order
          </button>
          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#0284C7] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#0284C7]" />
            Call {CONTACT_PHONE}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Slake Water Home
      </Link>

      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#0284C7] mb-2">
            Online Order Page
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
            Build your Slake Water delivery.
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl">
            Choose your 5-gallon (18.9 L) bottles, add your delivery details, and
            submit your order online—or call us directly to place your order by
            phone.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold text-[#0B1F3A]">
            <span className="rounded-full bg-white border border-sky-200 px-3.5 py-1.5">
              Minimum {MINIMUM_BOTTLES} bottles per delivery
            </span>
            <span className="rounded-full bg-white border border-sky-200 px-3.5 py-1.5">
              Prices include delivery
            </span>
            <span className="rounded-full bg-white border border-sky-200 px-3.5 py-1.5">
              Monday to Friday
            </span>
          </div>
        </div>

        <a
          href={CONTACT_PHONE_HREF}
          className="group inline-flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#0B1F3A] to-[#0F3159] px-5 py-4 text-white shadow-lg shadow-sky-900/15 border border-sky-400/20 hover:from-[#0F3159] hover:to-[#0284C7] transition-all shrink-0"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/20 text-[#38BDF8] group-hover:bg-white/20 group-hover:text-white transition-colors">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-sky-300">
              Order by Phone
            </span>
            <span className="block text-xl font-extrabold tracking-tight text-white">
              {CONTACT_PHONE}
            </span>
            <span className="block text-xs text-sky-200/80">
              Call Mon–Fri to arrange delivery
            </span>
          </div>
        </a>
      </div>

      <form
        onSubmit={handleOrderSubmit}
        noValidate
        className="grid gap-8 lg:grid-cols-12 items-start"
      >
        {/* LEFT COLUMN: 3-STEP FORM */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Choose Water */}
          <div className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-[#0B1F3A]">
                1. Choose your water
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Mix and match. Our minimum order is seven 5-gallon bottles per
                delivery.
              </p>
            </div>

            <div className="space-y-4">
              {WATER_PRODUCTS.map((product) => {
                const qty = quantities[product.id] || 0;
                return (
                  <div
                    key={product.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-4 transition-all ${
                      qty > 0
                        ? "border-[#0284C7] bg-sky-50/40"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0B1F3A]">
                          {product.name}
                        </span>
                        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-[#0284C7]">
                          {product.badge}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        ${product.price.toFixed(2)} per 5-gallon bottle,
                        delivered
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        disabled={qty === 0}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-sky-200 bg-white text-[#0B1F3A] hover:border-[#0284C7] hover:text-[#0284C7] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        aria-label={`Decrease ${product.name}`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={MAX_BOTTLES_PER_PRODUCT}
                        step={1}
                        inputMode="numeric"
                        value={qty}
                        onChange={(e) =>
                          setExactQty(product.id, e.target.value)
                        }
                        aria-label={`Bottles of ${product.name}`}
                        className="w-12 rounded-xl border border-sky-200 bg-white py-1.5 text-center text-base font-extrabold text-[#0B1F3A] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        disabled={qty >= MAX_BOTTLES_PER_PRODUCT}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0284C7] text-white hover:bg-[#0369A1] disabled:opacity-40 transition-colors"
                        aria-label={`Increase ${product.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {fieldErrors.quantities && (
              <p className="mt-3 text-sm font-medium text-rose-700">
                {fieldErrors.quantities}
              </p>
            )}
          </div>

          {/* Step 2: Delivery Details */}
          <div className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F3A]">
                2. Delivery details
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Deliveries are available Monday through Friday only.
              </p>
            </div>

            <div className="inline-flex rounded-full bg-[#F8FBFF] border border-sky-100 p-1">
              <button
                type="button"
                onClick={() => updateField("customerType", "home")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  formData.customerType === "home"
                    ? "bg-[#0284C7] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                <Home className="w-4 h-4" />
                Home
              </button>
              <button
                type="button"
                onClick={() => updateField("customerType", "business")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  formData.customerType === "business"
                    ? "bg-[#0284C7] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0B1F3A]"
                }`}
              >
                <Building2 className="w-4 h-4" />
                Business
              </button>
            </div>

            <div>
              <label
                htmlFor="street-address"
                className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
              >
                Street address
              </label>
              <input
                id="street-address"
                type="text"
                autoComplete="street-address"
                required
                value={formData.streetAddress}
                onChange={(e) => updateField("streetAddress", e.target.value)}
                placeholder="123 Main St"
                className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                  fieldErrors.streetAddress
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                }`}
              />
              {fieldErrors.streetAddress && (
                <p className="mt-1 text-xs font-medium text-rose-700">
                  {fieldErrors.streetAddress}
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="unit-suite"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Unit, suite or buzzer{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="unit-suite"
                  type="text"
                  autoComplete="address-line2"
                  value={formData.unit}
                  onChange={(e) => updateField("unit", e.target.value)}
                  placeholder="Unit 4B / Buzzer #12"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={formData.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="Toronto"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.city
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                      : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                  }`}
                />
                {fieldErrors.city && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {fieldErrors.city}
                  </p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="postal-code"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Postal code
                </label>
                <input
                  id="postal-code"
                  type="text"
                  autoComplete="postal-code"
                  required
                  value={formData.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  placeholder="M5V 2T6"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.postalCode
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                      : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                  }`}
                />
                {fieldErrors.postalCode && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {fieldErrors.postalCode}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="preferred-day"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Preferred delivery day
                </label>
                <select
                  id="preferred-day"
                  value={formData.preferredDay}
                  onChange={(e) =>
                    updateField("preferredDay", e.target.value as DeliveryDay)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                >
                  {DELIVERY_DAYS.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="delivery-notes"
                className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
              >
                Delivery notes{" "}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="delivery-notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="For example: side door, call on arrival, empty bottles to pick up, business hours"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>

          {/* Step 3: Your Details */}
          <div className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F3A]">
                3. Your details
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                So we can confirm your order and arrange your delivery.
              </p>
            </div>

            <div>
              <label
                htmlFor="full-name"
                className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
              >
                Full name
              </label>
              <input
                id="full-name"
                type="text"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Alex Taylor"
                className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                  fieldErrors.fullName
                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                    : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                }`}
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs font-medium text-rose-700">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="647-555-0199"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.phone
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                      : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 ${
                    fieldErrors.email
                      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-200"
                      : "border-slate-200 focus:border-[#0284C7] focus:ring-sky-200"
                  }`}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-700">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY SUMMARY */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <div className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-xl shadow-sky-900/5 space-y-6">
            <h2 className="text-xl font-extrabold text-[#0B1F3A]">
              Your order
            </h2>

            {/* Minimum-order progress indicator */}
            <div
              className={`rounded-2xl p-4 text-sm border space-y-3 ${
                meetsMinimum
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : "bg-amber-50 text-amber-900 border-amber-200"
              }`}
            >
              <div className="flex items-start gap-3">
                {meetsMinimum ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                ) : (
                  <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                )}
                <div>
                  <p className="font-bold">
                    {meetsMinimum
                      ? `Minimum order reached (${totalBottles} bottles)`
                      : `Add ${remainingToMinimum} more bottle${
                          remainingToMinimum === 1 ? "" : "s"
                        } to reach our minimum of ${MINIMUM_BOTTLES}`}
                  </p>
                  <p className="text-xs opacity-85 mt-0.5">
                    {meetsMinimum
                      ? "Add your details and submit to arrange delivery."
                      : "Minimum order is seven 5-gallon bottles per delivery."}
                  </p>
                </div>
              </div>

              <div
                className="h-2 w-full overflow-hidden rounded-full bg-white/80"
                role="progressbar"
                aria-valuenow={Math.min(totalBottles, MINIMUM_BOTTLES)}
                aria-valuemin={0}
                aria-valuemax={MINIMUM_BOTTLES}
                aria-label="Minimum bottle requirement progress"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    meetsMinimum
                      ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                      : "bg-gradient-to-r from-[#1F5FCC] to-[#38BDF8]"
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-3 border-b border-slate-100 pb-4">
              {items.length === 0 ? (
                <p className="text-sm text-slate-400 italic">
                  No water chosen yet.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-slate-700 font-medium">
                      {item.qty} × {item.name}
                    </span>
                    <span className="font-bold text-[#0B1F3A]">
                      ${item.subtotal.toFixed(2)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Bottles</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {totalBottles}
                </span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Weekday Delivery (Mon–Fri)</span>
                <span className="font-semibold text-emerald-600">Included</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-100">
                <span className="text-base font-bold text-[#0B1F3A]">
                  Total, delivery included
                </span>
                <span className="text-3xl font-extrabold text-[#0284C7]">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-sm font-medium text-rose-700"
              >
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-6 py-4 text-base font-bold text-white shadow-lg shadow-sky-600/20 hover:bg-[#0369A1] disabled:opacity-70 transition-all active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting Order...
                </>
              ) : (
                <>
                  Submit Order Request
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
              {[
                "Deliveries Monday through Friday only",
                "Minimum order: seven 5-gallon bottles",
                "Every price includes delivery",
              ].map((note) => (
                <li key={note} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#F0F9FF] border border-sky-200 p-5 text-center shadow-sm space-y-3">
            <p className="text-sm font-semibold text-[#0B1F3A]">
              Prefer to order by phone?
            </p>
            <a
              href={CONTACT_PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white border border-sky-200 px-5 py-3 text-base font-extrabold text-[#0284C7] shadow-sm hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white transition-all"
            >
              <Phone className="w-4 h-4" />
              Call {CONTACT_PHONE}
            </a>
            <p className="text-xs text-slate-500">
              Speak directly with Slake Water Inc. to place your weekday order.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
