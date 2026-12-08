"use client";

import ProductCard, { type Product } from "./ProductCard";

// Grouped products box: "Gift Offers" header bar on top + products in a grid.
// New products automatically go to a new row; the blue bar stays the same size.
export default function ProductCarousel({ products }: { products: Product[] }) {
  return (
    <div className="flex flex-col rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000] overflow-hidden">
      {/* Gift Offers header bar */}
      <div
        className="bg-skyblue text-dark-slatgray flex items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b-2 border-black"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 2px, transparent 2px)",
          backgroundSize: "18px 18px",
        }}
      >
        {/* Left: icon + big title */}
        <div className="flex items-center gap-3">
          <span className="text-3xl sm:text-5xl leading-none" aria-hidden>
            🎁
          </span>
          <h3 className="text-2xl sm:text-4xl font-bold leading-tight">Gift Offers</h3>
        </div>

        {/* Right: description + count */}
        <div className="flex items-center gap-3">
          <p className="hidden sm:block text-sm md:text-base font-medium">Calendars, badges &amp; more</p>
          <span className="shrink-0 rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-xs sm:text-sm font-bold shadow-[2px_2px_0_0_#000]">
            {products.length} items
          </span>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-2 p-3">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </div>
  );
}