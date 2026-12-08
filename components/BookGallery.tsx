"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type BookGalleryProps = {
  title: string;
  images: string[]; // file names in public/assets/
  onClose: () => void;
};

// Popup that shows a book's pages with left/right arrows
export default function BookGallery({ title, images, onClose }: BookGalleryProps) {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const count = images.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => setMounted(true), []);

  // Keyboard: Esc closes, ← → change image. Also stop the page scrolling behind.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    document.addEventListener("keydown", onKey);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
    };
  }, [count]);

  // Swipe on mobile
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) (diff < 0 ? next : prev)();
    touchStartX.current = null;
  };

  if (!mounted || count === 0) return null;

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-black bg-white text-2xl font-bold shadow-[2px_2px_0_0_#000] hover:bg-green-yellow transition-colors";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} – look inside`}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border-2 border-black bg-white p-4 sm:p-6 text-dark-slatgray shadow-[6px_6px_0_0_#000]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h3 className="text-lg sm:text-2xl font-bold truncate">{title}</h3>
            <p className="text-xs sm:text-sm text-gray-500">
              Page {index + 1} of {count}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-tomato text-white text-xl font-bold shadow-[2px_2px_0_0_#000] hover:brightness-110"
          >
            ✕
          </button>
        </div>

        {/* Main image */}
        <div
          className="relative w-full aspect-[4/3] sm:aspect-[3/2] rounded-xl bg-gray-50 overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {images.map((image, i) => (
            <div
              key={image}
              className={`absolute inset-0 transition-opacity duration-300 ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={`/assets/${image}`}
                alt={`${title} page ${i + 1}`}
                fill
                sizes="(max-width: 768px) 95vw, 720px"
                quality={90}
                className="object-contain"
                priority={i === 0}
              />
            </div>
          ))}

          {count > 1 && (
            <>
              <button onClick={prev} aria-label="Previous page" className={`${arrowClass} left-2`}>
                ‹
              </button>
              <button onClick={next} aria-label="Next page" className={`${arrowClass} right-2`}>
                ›
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {count > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 justify-start sm:justify-center">
            {images.map((image, i) => (
              <button
                key={image}
                onClick={() => setIndex(i)}
                aria-label={`Show page ${i + 1}`}
                className={`relative shrink-0 h-14 w-14 sm:h-16 sm:w-16 rounded-lg overflow-hidden border-2 transition ${
                  i === index ? "border-tomato scale-105" : "border-gray-200 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={`/assets/${image}`} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}