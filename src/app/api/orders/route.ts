import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { OrderConfirmation, validateOrderPayload } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateOrderPayload(body as Record<string, unknown>);

  if (!validation.ok) {
    return NextResponse.json(
      {
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const orderNumber = `SLK-${crypto.randomInt(100000, 1000000)}`;
  const submittedAt = new Date().toISOString();

  const order: OrderConfirmation = {
    orderNumber,
    submittedAt,
    customerType: validation.data.customerType,
    fullName: validation.data.fullName,
    email: validation.data.email,
    phone: validation.data.phone,
    formattedAddress: validation.data.formattedAddress,
    preferredDay: validation.data.preferredDay,
    notes: validation.data.notes,
    items: validation.data.items,
    totalBottles: validation.data.totalBottles,
    totalPrice: validation.data.totalPrice,
  };

  console.info(
    `[SlakeWater Order] ${order.orderNumber} | ${order.totalBottles} bottles ($${order.totalPrice.toFixed(
      2
    )}) | ${order.customerType} | ${order.preferredDay} | ${order.fullName}`
  );

  return NextResponse.json({ ok: true, order }, { status: 201 });
}
