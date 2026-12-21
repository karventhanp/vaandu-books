import Image from "next/image";

const items = [
  // Rose
  { src: "/assets/rose-calendar.png", name: "2027 Rose Calendar" },
  { src: "/assets/selvi-rose-1.jpg", name: "Selvi Badge" },
  { src: "/assets/kumaran-rose-1.jpg", name: "Kumaran Badge" },
  { src: "/assets/mani-rose-1.jpg", name: "Mani Badge" },
  { src: "/assets/ishu-rose-1.jpg", name: "Ishu Badge" },
  { src: "/assets/notepad.png", name: "Sketchnote" },

  // Yellow
  { src: "/assets/yellow-calendar.png", name: "2027 Yellow Calendar" },
  { src: "/assets/selvi-yellow-1.jpg", name: "Selvi Badge" },
  { src: "/assets/kumaran-yellow-1.jpg", name: "Kumaran Badge" },
  { src: "/assets/mani-yellow-1.jpg", name: "Mani Badge" },
  { src: "/assets/ishu-yellow-1.jpg", name: "Ishu Badge" },
  { src: "/assets/notepad-1.png", name: "Sketchnote" },


  // Green
  { src: "/assets/green-calendar.png", name: "2027 Green Calendar" },
  { src: "/assets/selvi-green-1.jpg", name: "Selvi Badge" },
  { src: "/assets/kumaran-green-1.jpg", name: "Kumaran Badge" },
  { src: "/assets/mani-green-1.jpg", name: "Mani Badge" },
  { src: "/assets/ishu-green-1.jpg", name: "Ishu Badge" },
  { src: "/assets/notepad.png", name: "Sketchnote" },


  // Blue
  { src: "/assets/blue-calendar.png", name: "2027 Blue Calendar" },
  { src: "/assets/selvi-blue-1.jpg", name: "Selvi Badge" },
  { src: "/assets/kumaran-blue-1.jpg", name: "Kumaran Badge" },
  { src: "/assets/mani-blue-1.jpg", name: "Mani Badge" },
  { src: "/assets/ishu-blue-1.jpg", name: "Ishu Badge" },
  { src: "/assets/notepad-1.png", name: "Sketchnote" },


];

// Marquee: the list is shown twice so the loop has no gap.
export default function ShowcaseSlider() {
  const loop = [...items, ...items];

  return (
    <div className="relative w-full rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000] overflow-hidden py-5 sm:py-6">
      {/* Soft fade on the left and right edges */}
      <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((item, i) => (
            <div
              key={i}
              aria-hidden={i >= items.length}
              className="shrink-0 w-36 sm:w-44 md:w-52 mx-2 sm:mx-3 flex flex-col items-center"
            >
              <div className="relative w-full aspect-square rounded-xl bg-white overflow-hidden hover:-translate-y-1 transition-transform">
                <Image
                  src={item.src}
                  alt={i < items.length ? item.name : ""}
                  fill
                  sizes="(max-width: 640px) 144px, 208px"
                  className="object-contain p-2"
                />
              </div>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-dark-slatgray text-center">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}