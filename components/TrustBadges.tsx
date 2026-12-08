const badges = [
  { icon: "🏛️", title: "Udyam Registered", text: "MSME registered with the Govt. of India", color: "bg-skyblue/25" },
  { icon: "📚", title: "ISBN Registered", text: "Every book carries its own ISBN", color: "bg-green-yellow/35" },
  { icon: "🇮🇳", title: "Made in India", text: "Written & illustrated in Tamil Nadu", color: "bg-tomato/15" },
  { icon: "🚚", title: "Delivery across India", text: "Order easily on WhatsApp", color: "bg-[#08d4bf]/20" },
];

export default function TrustBadges() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 mt-8 sm:mt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 rounded-2xl border-2 border-black bg-white p-2 sm:p-4 shadow-[4px_4px_0_0_#000] text-dark-slatgray">
        {badges.map((b) => (
          <div
            key={b.title}
            className={`flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-xl ${b.color} p-3 text-center sm:text-left`}
          >
            <span
              className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border-2 border-black bg-white text-xl sm:text-2xl leading-none"
              aria-hidden
            >
              {b.icon}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] sm:text-base font-bold leading-tight">{b.title}</p>
              <p className="mt-0.5 text-[11px] sm:text-xs leading-snug">{b.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}