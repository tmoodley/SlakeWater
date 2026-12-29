import React from "react";
import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";
import { isProductId } from "@/lib/products";

export const metadata: Metadata = {
  title: "Order your water",
  description:
    "Order alkaline, reverse osmosis or distilled water in 5-gallon bottles from Slake Water. Minimum order seven bottles; delivery Monday through Friday.",
};

interface OrderPageProps {
  searchParams: Promise<{ water?: string | string[] }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const rawWater = Array.isArray(params.water) ? params.water[0] : params.water;
  const initialWater = isProductId(rawWater) ? rawWater : null;

  return (
    <section className="py-12 lg:py-16 min-h-[75vh]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <OrderForm initialWater={initialWater} />
      </div>
    </section>
  );
}
