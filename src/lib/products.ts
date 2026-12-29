export type ProductId = "alkaline" | "ro" | "distilled";

export interface WaterProduct {
  id: ProductId;
  name: string;
  badge: string;
  price: number;
  description: string;
  equipmentNote?: string;
  cta: string;
  featured: boolean;
  accent: string;
  badgeBg: string;
}

export const MINIMUM_BOTTLES = 7;
export const MAX_BOTTLES_PER_PRODUCT = 99;
export const BOTTLE_VOLUME_LABEL = "5-gallon (18.9 L)";
export const CONTACT_PHONE = "647-999-3275";
export const CONTACT_PHONE_HREF = "tel:+16479993275";

export const DELIVERY_DAYS = [
  "Any weekday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
] as const;

export type DeliveryDay = (typeof DELIVERY_DAYS)[number];
export type CustomerType = "home" | "business";
export type QuantitiesMap = Record<ProductId, number>;

export const WATER_PRODUCTS: readonly WaterProduct[] = [
  {
    id: "alkaline",
    name: "Alkaline Water",
    badge: "Higher pH",
    price: 17.0,
    description:
      "An everyday drinking-water option for customers who prefer water with a higher pH. Enjoy it by the glass, fill your reusable bottle or keep it available at your workplace.",
    cta: "Order alkaline water",
    featured: false,
    accent: "from-sky-500 to-cyan-400",
    badgeBg: "bg-sky-100 text-sky-800",
  },
  {
    id: "ro",
    name: "Reverse Osmosis Water",
    badge: "Membrane filtered",
    price: 14.0,
    description:
      "Reverse osmosis uses a fine membrane to reduce many dissolved substances in water. It is a versatile choice for drinking, brewing tea and coffee, making juice, preparing ice cubes and cooking your favourite recipes.",
    cta: "Order reverse osmosis water",
    featured: true,
    accent: "from-[#0284C7] to-[#38BDF8]",
    badgeBg: "bg-white/20 text-white border border-white/30",
  },
  {
    id: "distilled",
    name: "Distilled Water",
    badge: "Steam distilled",
    price: 19.0,
    description:
      "Distillation heats water into steam and then condenses it back into liquid, removing many dissolved minerals and impurities. It is made for human consumption and also for dental equipment use.",
    equipmentNote:
      "For equipment use, always follow the manufacturer\u2019s water specifications.",
    cta: "Order distilled water",
    featured: false,
    accent: "from-indigo-500 to-sky-500",
    badgeBg: "bg-blue-50 text-blue-800",
  },
] as const;

export function isProductId(value: string | null | undefined): value is ProductId {
  return value === "alkaline" || value === "ro" || value === "distilled";
}

export function getInitialQuantities(preselected?: ProductId | null): QuantitiesMap {
  if (preselected && isProductId(preselected)) {
    return {
      alkaline: preselected === "alkaline" ? MINIMUM_BOTTLES : 0,
      ro: preselected === "ro" ? MINIMUM_BOTTLES : 0,
      distilled: preselected === "distilled" ? MINIMUM_BOTTLES : 0,
    };
  }
  return {
    alkaline: 0,
    ro: MINIMUM_BOTTLES,
    distilled: 0,
  };
}

export interface OrderLineItem {
  id: ProductId;
  name: string;
  badge: string;
  price: number;
  qty: number;
  subtotal: number;
}

export function calculateOrderTotals(quantities: QuantitiesMap) {
  const items: OrderLineItem[] = WATER_PRODUCTS.filter(
    (product) => (quantities[product.id] || 0) > 0
  ).map((product) => {
    const qty = quantities[product.id] || 0;
    return {
      id: product.id,
      name: product.name,
      badge: product.badge,
      price: product.price,
      qty,
      subtotal: Number((qty * product.price).toFixed(2)),
    };
  });

  const totalBottles = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = Number(
    items.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
  );
  const meetsMinimum = totalBottles >= MINIMUM_BOTTLES;
  const remainingToMinimum = Math.max(0, MINIMUM_BOTTLES - totalBottles);
  const progressPercent = Math.min(
    100,
    Math.round((totalBottles / MINIMUM_BOTTLES) * 100)
  );

  return {
    items,
    totalBottles,
    totalPrice,
    meetsMinimum,
    remainingToMinimum,
    progressPercent,
  };
}
