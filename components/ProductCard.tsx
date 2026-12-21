"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartContext";

export type ProductVariant = {
  color: string; // shown to the customer, e.g. "Rose"
  hex: string; // swatch colour, e.g. "#E75A9C"
  image: string; // file in public/assets/
};

export type Product = {
  name: string;
  price: number;
  image?: string; // for products without colour options
  variants?: ProductVariant[]; // colour options (Amazon-style swatches)
  defaultColor?: string; // colour shown first, e.g. "Blue"
  customizable?: boolean; // shows "Name customisable" + a name box
  dimensions?: { width?: string; height?: string }; // size lines on the photo
  namePlaceholder?: string; // text inside the name box, e.g. "Pet's name (optional)"
};

export default function ProductCard({ product }: { product: Product }) {
  const { name, price, image, variants, defaultColor, customizable, namePlaceholder, dimensions } = product;
  const { cart, setQty } = useCart();
  const [active, setActive] = useState(() => {
    const i = variants?.findIndex((v) => v.color === defaultColor) ?? -1;
    return i >= 0 ? i : 0;
  });
  const [customName, setCustomName] = useState("");

  const variant = variants?.[active];
  const photo = variant?.image ?? image ?? "";

  // Each colour is its own line in the order
  const idFor = (v?: ProductVariant) => `product:${name}${v ? `:${v.color}` : ""}`;
  const labelFor = (v: ProductVariant | undefined, typedName: string) =>
    `${name}${v ? ` (${v.color})` : ""}${customizable && typedName.trim() ? ` – Name: ${typedName.trim()}` : ""}`;

  const id = idFor(variant);
  const quantity = cart[id]?.qty ?? 0;
  const selected = quantity > 0;

  const changeQty = (qty: number) => setQty(id, labelFor(variant, customName), price, qty);

  const changeName = (value: string) => {
    setCustomName(value);
    // Keep the name in the order up to date if this colour is already selected
    if (quantity > 0) setQty(id, labelFor(variant, value), price, quantity);
  };

  const hasWidth = !!dimensions?.width;
  const hasHeight = !!dimensions?.height;

  return (
    <div
      className={`h-full flex flex-col items-center bg-white rounded-2xl text-dark-slatgray p-4 hover:-translate-y-1 transition-transform ${selected ? "border-green-600 shadow-[4px_4px_0_0_#16a34a]" : ""
        }`}
    >
      {/* Photo (+ optional measurement lines) */}
      <div className="w-full aspect-square relative mb-3">
        {hasWidth && (
          <div
            aria-hidden
            className={`absolute top-0 right-0 h-4 flex items-center ${hasHeight ? "left-6" : "left-0"}`}
          >
            <span className="absolute left-0 top-1/2 h-2.5 w-px -translate-y-1/2 bg-gray-600" />
            <span className="w-full h-px bg-gray-600" />
            <span className="absolute right-0 top-1/2 h-2.5 w-px -translate-y-1/2 bg-gray-600" />
            <span className="absolute left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] md:text-xs leading-none text-gray-600">
              {dimensions!.width}
            </span>
          </div>
        )}

        {hasHeight && (
          <div
            aria-hidden
            className={`absolute left-0 bottom-0 w-4 flex justify-center ${hasWidth ? "top-6" : "top-0"}`}
          >
            <span className="absolute top-0 left-1/2 w-2.5 h-px -translate-x-1/2 bg-gray-600" />
            <span className="h-full w-px bg-gray-600" />
            <span className="absolute bottom-0 left-1/2 w-2.5 h-px -translate-x-1/2 bg-gray-600" />
            <span className="absolute top-1/2 -translate-y-1/2 bg-white py-1 text-[10px] md:text-xs leading-none text-gray-600 [writing-mode:vertical-rl] rotate-180">
              {dimensions!.height}
            </span>
          </div>
        )}

        <div
          className="absolute right-0 bottom-0"
          style={{ top: hasWidth ? "1.5rem" : 0, left: hasHeight ? "1.5rem" : 0 }}
        >
          <Image
            key={photo}
            src={`/assets/${photo}`}
            alt={variant ? `${name} – ${variant.color}` : name}
            fill
            sizes="(max-width: 640px) 65vw, (max-width: 1024px) 35vw, 260px"
            className="object-contain"
          />
        </div>
      </div>

      {/* Name */}
      <h3 className="text-base md:text-lg font-semibold text-center leading-snug line-clamp-2">
        {name}
      </h3>

      {/* Price */}
      <p className="text-base md:text-lg font-bold mt-1">₹{price}</p>

      {/* Colour swatches */}
      {variants && variants.length > 0 && (
        <div className="mt-2 flex flex-col items-center gap-1.5">
          <p className="text-xs md:text-sm">
            Colour: <span className="font-semibold">{variant?.color}</span>
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {variants.map((v, i) => {
              const inCart = (cart[idFor(v)]?.qty ?? 0) > 0;
              return (
                <button
                  key={v.color}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${v.color}${inCart ? " (selected in order)" : ""}`}
                  aria-pressed={i === active}
                  title={v.color}
                  className={`relative h-7 w-7 rounded-full border-2 border-black transition-transform hover:scale-110 ${i === active ? "ring-2 ring-offset-2 ring-dark-slatgray scale-110" : ""
                    }`}
                  style={{ backgroundColor: v.hex }}
                >
                  {inCart && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-black bg-green-yellow text-[9px] font-bold">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Customisable name */}
      {customizable && (
        <div className="mt-3 w-full flex flex-col items-center gap-1.5">
          <span className="rounded-full bg-gold/40 px-2.5 py-0.5 text-[11px] md:text-xs font-semibold">
            ✏️ Name customisable
          </span>
          <input
            type="text"
            value={customName}
            onChange={(e) => changeName(e.target.value)}
            maxLength={15}
            placeholder={namePlaceholder ?? "Child's name (optional)"}
            aria-label="Name to print on the badge"
            className="w-full rounded-full border-2 border-black px-3 py-1.5 text-sm text-center outline-none focus:border-tomato"
          />
        </div>
      )}

      {/* Button: always at the bottom, so all buttons line up */}
      <div className="mt-auto pt-3 w-full flex flex-col items-center">
        {selected ? (
          <div className="w-full flex items-center justify-between rounded-full border-2 border-black bg-green-yellow">
            <button
              onClick={() => changeQty(quantity - 1)}
              className="px-4 py-2 text-lg font-bold"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="font-semibold">{quantity}</span>
            <button
              onClick={() => changeQty(quantity + 1)}
              className="px-4 py-2 text-lg font-bold"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={() => changeQty(1)}
            className="w-full py-2 rounded-full border-2 border-black bg-tomato text-white font-semibold hover:brightness-110 transition"
          >
            Select
          </button>
        )}
      </div>
    </div>
  );
}