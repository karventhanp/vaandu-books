import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import { PRICES, findKey, deliveryFor } from "@/lib/catalog";

// The cart sends each line's label (e.g. "Selvi Badge (Rose) – Name: Riya") and qty
type Item = { label: string; qty: number };

const clip = (v: unknown, n = 250) => String(v ?? "").slice(0, n);

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const items: Item[] = body.items;
  const c = body.customer ?? {};

  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }
  if (!c.name || !/^[6-9]\d{9}$/.test(String(c.phone)) || !c.address || !/^\d{6}$/.test(String(c.pincode))) {
    return NextResponse.json({ error: "Please fill name, phone, address and pincode" }, { status: 400 });
  }

  // Work out the total on the server
  let total = 0;
  for (const it of items) {
    const key = typeof it.label === "string" ? findKey(it.label) : undefined;
    if (!key || !Number.isInteger(it.qty) || it.qty < 1 || it.qty > 20) {
      return NextResponse.json({ error: `Invalid item: ${clip(it.label, 60)}` }, { status: 400 });
    }
    total += PRICES[key] * it.qty;
  }

  // Delivery charge from weight + pincode
  const delivery = deliveryFor(items, String(c.pincode), total);
  if (delivery === null) {
    return NextResponse.json({ error: "Invalid pincode" }, { status: 400 });
  }
  total += delivery;

  const summary = items.map((i) => `${clip(i.label, 80)} x${i.qty}`).join("; ");

  const rzp = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  });

  try {
    // Notes show up in the Razorpay dashboard, so you can see who ordered what
    const order = await rzp.orders.create({
      amount: total * 100, // paise
      currency: "INR",
      receipt: `vb_${Date.now()}`,
      notes: {
        name: clip(c.name),
        phone: clip(c.phone),
        address: clip(c.address),
        pincode: clip(c.pincode),
        delivery: String(delivery),
        items: clip(summary),
        items_more: clip(summary.slice(250)),
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch {
    return NextResponse.json({ error: "Could not start payment" }, { status: 500 });
  }
}