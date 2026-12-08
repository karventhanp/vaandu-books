"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// One entry per book: label + colour, the book card it links to, then its images
// target = the book's title in page.tsx (used to find its card in "Our Books")
const books = [
  {
    label: "Kuttich Selvi - 1",
    color: "bg-[#08d4bf]/80",
    target: "Kuttich Selvi",
    images: [
      "kuttichselvi-1.jpg",
      "kuttichselvi-2.jpg",
      "kuttichselvi-3.0.jpg",
      "kuttichselvi-5.jpg",
    ],
  },
  {
    label: "Kuttich Selvi - 2",
    color: "bg-skyblue",
    target: "Kuttich Selviyin Kanavu",
    images: [
      "kuttichselvi-kanavu-1.jpg",
      "kuttichselvi-kanavu-2.jpg",
      "kuttichselvi-kanavu-3.0.jpg",
      "kuttichselvi-kanavu-6.jpg",
    ],
  },
  {
    label: "Kuttich Selvi - 3",
    color: "bg-[#ea74fc]/80",
    target: "Muthu mama katruthantha ragasiyam",
    images: [
      "muthumama-1.jpg",
      "muthumama-2.jpg",
      "muthumama-3.0.jpg",
      "muthumama-5.jpg",
    ],
  },
];

// Same rule BookCard uses to build each card's id
export const bookId = (title: string) =>
  "book-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Turns the books into one flat list of slides (done automatically)
const slides = books.flatMap((book, bookIndex) =>
  book.images.map((image, i) => ({
    src: `/assets/${image}`,
    alt: `${book.label} page ${i + 1}`,
    bookIndex,
  }))
);

// Scroll to the book's card in "Our Books" and flash a highlight on it
function goToBook(title: string) {
  const card = document.getElementById(bookId(title)) ?? document.getElementById("books");
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.style.outline = "4px solid #FF5D5D";
  card.style.outlineOffset = "4px";
  setTimeout(() => {
    card.style.outline = "";
    card.style.outlineOffset = "";
  }, 1800);
}

export default function ScreenSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const currentBook = slides[current].bookIndex;

  return (
    <div className="absolute inset-0">
      {/* One label per book — only changes when the book changes */}
      <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 z-20 w-[90%] flex justify-center">
        {books.map((book, i) => (
          <span
            key={book.label}
            className={`absolute whitespace-nowrap rounded-full ${book.color} text-white font-semibold px-3 py-0 sm:py-0.5 text-[10px] sm:text-sm md:text-base transition-opacity duration-500 ${
              i === currentBook ? "opacity-100" : "opacity-0"
            }`}
          >
            {book.label}
          </span>
        ))}
      </div>

      {/* Clipped area: slides only show inside here — click a picture to go to that book */}
      <div className="absolute inset-[8%] sm:inset-[6%] overflow-hidden">
        {slides.map((slide, i) => {
          // Shortest distance from the current slide, so it loops forward
          let offset = i - current;
          if (offset > slides.length / 2) offset -= slides.length;
          if (offset < -slides.length / 2) offset += slides.length;

          // Only the slides next to the screen animate; far ones jump unseen
          const animate = Math.abs(offset) <= 1;
          const book = books[slide.bookIndex];

          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => goToBook(book.target)}
              tabIndex={offset === 0 ? 0 : -1}
              aria-label={`See ${book.target} in Our Books`}
              className={`absolute inset-0 cursor-pointer ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
              style={{ transform: `translateX(${offset * 100}%)` }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 60vw, 500px"
                quality={90}
                className="object-contain"
                priority={i === 0}
              />
            </button>
          );
        })}
      </div>

      {/* Dots */}
      <div className="absolute bottom-5 sm:bottom-11 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 w-1 sm:h-2 sm:w-2 rounded-full transition-colors ${
              i === current ? "bg-gray-800" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}