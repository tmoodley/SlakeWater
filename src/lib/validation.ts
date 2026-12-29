import {
  calculateOrderTotals,
  CustomerType,
  DELIVERY_DAYS,
  DeliveryDay,
  MAX_BOTTLES_PER_PRODUCT,
  MINIMUM_BOTTLES,
  OrderLineItem,
  QuantitiesMap,
} from "./products";

export interface OrderRequestPayload {
  quantities: QuantitiesMap;
  customerType: CustomerType;
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  unit?: string;
  city: string;
  postalCode: string;
  preferredDay: DeliveryDay;
  notes?: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  submittedAt: string;
  customerType: CustomerType;
  fullName: string;
  email: string;
  phone: string;
  formattedAddress: string;
  preferredDay: DeliveryDay;
  notes: string;
  items: OrderLineItem[];
  totalBottles: number;
  totalPrice: number;
}

export interface ValidationFailure {
  ok: false;
  error: string;
  fieldErrors: Partial<Record<keyof OrderRequestPayload | "quantities", string>>;
}

export interface ValidationSuccess {
  ok: true;
  data: {
    quantities: QuantitiesMap;
    customerType: CustomerType;
    fullName: string;
    email: string;
    phone: string;
    streetAddress: string;
    unit: string;
    city: string;
    postalCode: string;
    formattedAddress: string;
    preferredDay: DeliveryDay;
    notes: string;
    items: OrderLineItem[];
    totalBottles: number;
    totalPrice: number;
  };
}

export type ValidationResult = ValidationFailure | ValidationSuccess;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeQuantity(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(MAX_BOTTLES_PER_PRODUCT, Math.floor(num));
}

export function validateOrderPayload(
  raw: Partial<OrderRequestPayload> | null | undefined
): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "Invalid order request.",
      fieldErrors: {},
    };
  }

  const fieldErrors: ValidationFailure["fieldErrors"] = {};

  const quantities: QuantitiesMap = {
    alkaline: sanitizeQuantity(raw.quantities?.alkaline),
    ro: sanitizeQuantity(raw.quantities?.ro),
    distilled: sanitizeQuantity(raw.quantities?.distilled),
  };

  const totals = calculateOrderTotals(quantities);
  if (!totals.meetsMinimum) {
    fieldErrors.quantities = `Our minimum order is ${MINIMUM_BOTTLES} bottles per delivery. Please add ${totals.remainingToMinimum} more bottle${
      totals.remainingToMinimum === 1 ? "" : "s"
    } to continue.`;
  }

  const customerType: CustomerType =
    raw.customerType === "business" ? "business" : "home";

  const fullName = String(raw.fullName ?? "").trim();
  const email = String(raw.email ?? "").trim();
  const phone = String(raw.phone ?? "").trim();
  const streetAddress = String(raw.streetAddress ?? "").trim();
  const unit = String(raw.unit ?? "").trim();
  const city = String(raw.city ?? "").trim();
  const postalCode = String(raw.postalCode ?? "")
    .trim()
    .toUpperCase();
  const notes = String(raw.notes ?? "").trim();

  const preferredDay: DeliveryDay = (
    DELIVERY_DAYS as readonly string[]
  ).includes(String(raw.preferredDay ?? ""))
    ? (raw.preferredDay as DeliveryDay)
    : "Any weekday";

  if (!streetAddress) {
    fieldErrors.streetAddress = "Please enter the street address for delivery.";
  }
  if (!city) {
    fieldErrors.city = "Please enter the city.";
  }
  if (!postalCode) {
    fieldErrors.postalCode = "Please enter the postal code.";
  }
  if (!fullName) {
    fieldErrors.fullName = "Please enter your full name.";
  }
  if (!phone || phone.replace(/\D/g, "").length < 7) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError =
      fieldErrors.quantities ??
      fieldErrors.streetAddress ??
      fieldErrors.city ??
      fieldErrors.postalCode ??
      fieldErrors.fullName ??
      fieldErrors.phone ??
      fieldErrors.email ??
      "Please check your order details and try again.";

    return {
      ok: false,
      error: firstError,
      fieldErrors,
    };
  }

  const formattedAddress = [
    unit ? `${streetAddress}, ${unit}` : streetAddress,
    city,
    postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  return {
    ok: true,
    data: {
      quantities,
      customerType,
      fullName,
      email,
      phone,
      streetAddress,
      unit,
      city,
      postalCode,
      formattedAddress,
      preferredDay,
      notes,
      items: totals.items,
      totalBottles: totals.totalBottles,
      totalPrice: totals.totalPrice,
    },
  };
}
