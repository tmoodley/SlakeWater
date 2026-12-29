import { redirect } from "next/navigation";
import { isProductId } from "@/lib/products";

interface ContactUsRedirectProps {
  searchParams: Promise<{ water?: string | string[] }>;
}

export default async function ContactUsRedirectPage({
  searchParams,
}: ContactUsRedirectProps) {
  const params = await searchParams;
  const rawWater = Array.isArray(params.water) ? params.water[0] : params.water;
  const query = isProductId(rawWater) ? `?water=${rawWater}` : "";
  redirect(`/order${query}`);
}
