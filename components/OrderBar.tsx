"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { deliveryFor } from "@/lib/catalog";

const WHATSAPP_NUMBER = "917604883551";

// Loads Razorpay's payment window script once
function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export default function OrderBar() {
  const { cart, clear } = useCart();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", pincode: "" });
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const items = Object.values(cart);
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const lines = items.map((i) => ({ label: i.name, qty: i.qty }));
  const delivery = deliveryFor(lines, form.pincode, totalPrice);
  const grandTotal = totalPrice + delivery;

  if (totalQty === 0 && !paid) return null;

  const message = [
    "Hi Vaandu Books! 👋",
    "I'd like to order:",
    ...items.map(
      (item, i) => `${i + 1}. ${item.name} × ${item.qty} = ₹${item.price * item.qty}`
    ),
    `Items total: ₹${totalPrice}`,
    `Delivery: ${delivery === 0 ? "Free" : "₹" + delivery}`,
    `Total: ₹${grandTotal}`,
  ].join("\n");
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const continueToPay = async () => {
    if (!form.name.trim()) return setError("Please enter your name");
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError("Enter a valid 10-digit mobile number");
    if (!form.address.trim()) return setError("Please enter your address");
    if (!/^\d{6}$/.test(form.pincode)) return setError("Enter a valid 6-digit pincode");
    setError("");
    setPaying(true);

    try {
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Could not load the payment window. Check your internet.");

      // 1. Ask our server to create the order
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: lines, customer: form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not start payment");

      // 2. Open the Razorpay payment window
      const rzp = new (window as any).Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: "INR",
        order_id: data.orderId,
        name: "Vaandu Books",
        description: "Book order",
        prefill: { name: form.name, contact: form.phone },
        handler: async (response: any) => {
          // 3. Check the payment is genuine
          const v = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          setPaying(false);
          if (v.ok) {
            setShowForm(false);
            setPaid(true);
            clear();
          } else {
            setError("Payment could not be verified. Please message us on WhatsApp.");
          }
        },
        modal: { ondismiss: () => setPaying(false) },
      });
      rzp.open();
    } catch (e: any) {
      setError(e.message || "Something went wrong");
      setPaying(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border-2 border-black px-3 py-2 text-sm outline-none focus:border-tomato";

  return (
    <>
      {/* Bottom bar */}
      {totalQty > 0 && (
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-xl bg-white text-dark-slatgray border-2 border-black rounded-2xl shadow-[4px_4px_0_0_#000] p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm md:text-base font-semibold">
              {totalQty} {totalQty === 1 ? "item" : "items"} · ₹{totalPrice}
              <span className="block text-xs font-normal">
                {delivery === 0 ? "Free delivery" : `+ ₹${delivery} delivery`} · Total ₹{grandTotal}
              </span>
            </p>
            <button onClick={clear} className="text-sm underline">
              Clear
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowForm(true)}
              className="bg-tomato text-white font-semibold py-2 rounded-full border-2 border-black hover:brightness-110 transition text-sm md:text-base"
            >
              Pay online
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-yellow text-black font-semibold py-2 rounded-full border-2 border-black text-center hover:brightness-110 transition text-sm md:text-base"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Address form */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border-2 border-black bg-white p-5 text-dark-slatgray shadow-[4px_4px_0_0_#000]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold">Delivery details</h2>
              <button onClick={() => setShowForm(false)} aria-label="Close" className="text-2xl leading-none">
                ×
              </button>
            </div>

            <div className="space-y-3">
              <input className={inputClass} placeholder="Full name" value={form.name} onChange={(e) => update("name", e.target.value)} />
              <input className={inputClass} placeholder="Mobile number" inputMode="numeric" maxLength={10} value={form.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} />
              <textarea className={inputClass} placeholder="Full address" rows={3} value={form.address} onChange={(e) => update("address", e.target.value)} />
              <input className={inputClass} placeholder="Pincode" inputMode="numeric" maxLength={6} value={form.pincode} onChange={(e) => update("pincode", e.target.value.replace(/\D/g, ""))} />
            </div>

            <div className="mt-3 text-sm space-y-1">
              <p className="flex justify-between">
                <span>Items</span>
                <span>₹{totalPrice}</span>
              </p>
              <p className="flex justify-between">
                <span>Delivery</span>
                <span>{delivery === 0 ? "Free" : `₹${delivery}`}</span>
              </p>
              <p className="flex justify-between font-bold border-t-2 border-black pt-1">
                <span>Total to pay</span>
                <span>₹{grandTotal}</span>
              </p>
            </div>

            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

            <button
              onClick={continueToPay}
              disabled={paying}
              className="mt-4 w-full rounded-full border-2 border-black bg-tomato py-2.5 font-semibold text-white hover:brightness-110 transition disabled:opacity-60"
            >
              {paying ? "Please wait..." : "Continue to pay"}
            </button>
          </div>
        </div>
      )}

      {/* Thank-you popup */}
      {paid && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border-2 border-black bg-white p-6 text-center text-dark-slatgray shadow-[4px_4px_0_0_#000]">
            <p className="text-4xl">🎉</p>
            <h2 className="mt-2 text-xl font-bold">Thank you!</h2>
            <p className="mt-2 text-sm">
              Your payment was received. We will pack your order and contact you on WhatsApp soon.
            </p>
            <button
              onClick={() => setPaid(false)}
              className="mt-4 w-full rounded-full border-2 border-black bg-green-yellow py-2.5 font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}