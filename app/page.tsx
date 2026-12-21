import BookList from "@/components/BookList";
import { CartProvider } from "@/components/CartContext";
import ScreenSlider from "@/components/ScreenSlider";
import ContactSection from "@/components/ContactSection";
import Image from "next/image";
import theaterScreen from "../public/assets/theater-screen.jpg";
import ProductCarousel from "@/components/ProductCarousel";
import OrderBar from "@/components/OrderBar";
import ShowcaseSlider from "@/components/ShowcaseSlider";
import TrustBadges from "@/components/TrustBadges";
import Link from "next/link";

export default function HomePage() {
  const books = [
    {
      title: "Kuttich Selvi", image: "kuttichselvi.jpg", price: 200, pages: 40, language: "Tamil & English", age: "6+",
      gallery: ["kuttichselvi-1.jpg", "kuttichselvi-2.jpg", "kuttichselvi-3.0.jpg", "kuttichselvi-5.jpg"],
    },
    {
      title: "Kuttich Selviyin Kanavu", image: "kuttichselvi-kanavu.jpg", price: 200, pages: 40, language: "Tamil & English", age: "6+",
      gallery: ["kuttichselvi-kanavu-1.jpg", "kuttichselvi-kanavu-2.jpg", "kuttichselvi-kanavu-3.0.jpg", "kuttichselvi-kanavu-6.jpg"],
    },
    {
      title: "Muthu mama katruthantha ragasiyam", image: "muthumama.jpg", price: 250, pages: 52, language: "Tamil & English", age: "6+",
      gallery: ["muthumama-1.jpg", "muthumama-2.jpg", "muthumama-3.0.jpg", "muthumama-5.jpg"],
    },
    { title: "Coming Soon...", image: "red-book.jpg", price: 0, pages: 0, language: "Tamil & English", age: "6+", comingSoon: true },
  ];

  // Products — add as many as you like
  // dimensions = size lines on the photo (replace 8 in / 6 in with the real calendar size)
  const products = [
    { name: "2027 Rose Calendar", image: "rose-calendar.png", price: 250, dimensions: { width: "8 in", height: "6 in" } },
    { name: "2027 Yellow Calendar", image: "yellow-calendar.png", price: 250, dimensions: { width: "8 in", height: "6 in" } },
    { name: "2027 Blue Calendar", image: "blue-calendar.png", price: 250, dimensions: { width: "8 in", height: "6 in" } },
    { name: "2027 Green Calendar", image: "green-calendar.png", price: 250, dimensions: { width: "8 in", height: "6 in" } },
    {
      name: "Selvi Badge 58mm",
      price: 99,
      customizable: true,
      defaultColor: "Rose",
      variants: [
        { color: "Rose", hex: "#E75A9C", image: "selvi-rose-1.jpg" },
        { color: "Yellow", hex: "#F7D417", image: "selvi-yellow-1.jpg" },
        { color: "Blue", hex: "#3FA9E8", image: "selvi-blue-1.jpg" },
        { color: "Green", hex: "#3FA34D", image: "selvi-green-1.jpg" },
      ],
    },
    {
      name: "Kumaran Badge 58mm",
      price: 99,
      customizable: true,
      defaultColor: "Blue",
      variants: [
        { color: "Rose", hex: "#E75A9C", image: "kumaran-rose-1.jpg" },
        { color: "Yellow", hex: "#F7D417", image: "kumaran-yellow-1.jpg" },
        { color: "Blue", hex: "#3FA9E8", image: "kumaran-blue-1.jpg" },
        { color: "Green", hex: "#3FA34D", image: "kumaran-green-1.jpg" },
      ],
    },
    {
      name: "Mani Badge 58mm",
      price: 99,
      customizable: true,
      namePlaceholder: "Pet's name (optional)",
      defaultColor: "Green",
      variants: [
        { color: "Rose", hex: "#E75A9C", image: "mani-rose-1.jpg" },
        { color: "Yellow", hex: "#F7D417", image: "mani-yellow-1.jpg" },
        { color: "Blue", hex: "#3FA9E8", image: "mani-blue-1.jpg" },
        { color: "Green", hex: "#3FA34D", image: "mani-green-1.jpg" },
      ],
    },
    {
      name: "Ishu Badge 58mm",
      price: 99,
      customizable: true,
      namePlaceholder: "Nickname (optional)",
      defaultColor: "Yellow",
      variants: [
        { color: "Rose", hex: "#E75A9C", image: "ishu-rose-1.jpg" },
        { color: "Yellow", hex: "#F7D417", image: "ishu-yellow-1.jpg" },
        { color: "Blue", hex: "#3FA9E8", image: "ishu-blue-1.jpg" },
        { color: "Green", hex: "#3FA34D", image: "ishu-green-1.jpg" },
      ],
    },
    { name: "Sketch note, off white, 120 GSM , A5, 40 pages", image: "single-notepad.png", price: 120 },
  ];

  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* Tree banner */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[1424/567]">
        <Image
          src="/assets/tree-1.jpg"
          fill
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
          alt="tree"
          priority
        />

        {/* Left text */}
        <p className="absolute top-[3%] sm:top-[8%] left-[10%] text-yellow-50 whitespace-nowrap sm:whitespace-normal sm:w-[28%] text-center font-bold text-xs sm:text-xl md:text-3xl lg:text-4xl leading-tight">
          Little stories
        </p>

        {/* Right text */}
        <p className="absolute top-[3%] sm:top-[8%] right-[8%] text-yellow-50 md:right-[10%] whitespace-nowrap sm:whitespace-normal sm:w-[28%] text-center font-bold text-xs sm:text-xl md:text-3xl lg:text-4xl leading-tight">
          Big imaginations!
        </p>
      </div>



      {/* Theater screen + slider */}
      <div className="relative w-full mx-auto sm:max-w-225 mt-30">
        {/* Brand heading */}
        <div className="absolute -top-28 sm:-top-20 sm:left-52 px-4 text-center text-dark-slatgray">
          <span className="inline-block -rotate-2 rounded-full bg-green-yellow px-3 py-0.5 text-xs sm:text-sm font-bold">
            📚 Tamil Children&apos;s Book Publisher
          </span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
            Vaandu Books
          </h1>
          <p className="mt-2 text-sm sm:text-lg font-medium">
            Picture books in Tamil &amp; English for little readers
          </p>
        </div>
        <Image
          src={theaterScreen}
          sizes="(max-width: 640px) 100vw, 900px"
          quality={90}
          className="w-full h-auto"
          alt="Vaandu Books picture book pages on a theater screen"
          priority
        />
        <div className="absolute top-[11%] left-[19%] w-[61%] h-[68%]">
          <ScreenSlider />
        </div>
      </div>

      <TrustBadges />

      {/* Books + Products share one cart */}
      <CartProvider>
        {/* Books */}
        <section id="books" className="w-full max-w-6xl mx-auto px-4 my-10 scroll-mt-20">
          <h1 className="mt-3 text-center mb-6 text-4xl sm:text-6xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
            Our Books
          </h1>
          <BookList books={books} />
        </section>
        <Image
          src="/assets/goats-1.jpg"
          quality={90}
          width={700}
          height={90}
          className="m-auto"
          alt="screen"
          priority
        />
        <div>
          <h1 className="mt-3 text-center mb-2 text-4xl sm:text-6xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
            Fun Goodies
          </h1>
          <p className="text-center text-sm md:text-base text-dark-slatgray mb-6">
            Badges, notebooks, T-shirts and more for little readers! 🎁
          </p>
        </div>

        {/* Showcase slider */}
        <section className="w-full max-w-6xl mx-auto px-4 my-6">
          <ShowcaseSlider />
        </section>

        {/* Products */}
        <section id="products" className="w-full max-w-6xl mx-auto px-4 my-10 scroll-mt-20">

          <ProductCarousel products={products} />
        </section>

        {/* One WhatsApp order bar for everything */}
        <OrderBar />
      </CartProvider>

      {/* About */}
      <section
        id="about"
        className="flex flex-col md:flex-row items-center gap-6 m-auto px-4 max-w-4xl my-8 scroll-mt-20"
      >
        <Image
          src="/assets/boyplaying.jpg"
          width={400}
          height={567}
          sizes="(max-width: 768px) 80vw, 420px"
          className="w-72 md:w-[420px] h-auto shrink-0"
          alt="Boy playing"
        />
        <p className="max-w-md text-lg md:text-xl text-dark-slatgray font-semibold leading-relaxed text-center md:text-left">
          Welcome to Vaandu Books, a little world of Tamil stories for children! 📚
          Our books spark curiosity, imagination and a love for reading.
          Fun stories and colourful pictures make learning a joy.
          Each book is a perfect little gift for young dreamers.
          Read, laugh and grow with every page! ✨
        </p>
      </section>

      {/* Contact */}
      <ContactSection />

      {/* Privacy */}
      <section id="privacy" className="w-full max-w-6xl mx-auto px-4 my-10 scroll-mt-20 text-dark-slatgray">
        <h1 className="text-center mb-4 text-4xl sm:text-5xl font-extrabold tracking-wide text-[#75bdb4] [text-shadow:3px_3px_0_#0D3A34]">
          Privacy Policy
        </h1>
        <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-3 max-w-4xl mx-auto">
          <ul className="max-w-md space-y-2 text-sm md:text-base list-disc pl-5">
            <li>You can order online or on WhatsApp. When you order, we collect your name, phone number, address and pincode only to deliver your order.</li>
            <li>Online payments are handled securely by Razorpay. We never see or store your card, UPI or bank details.</li>
            <li>We share your name, phone and address only with our delivery partner so they can deliver your order.</li>
            <li>We never sell your details to anyone.</li>
            <li>Questions? Message us on WhatsApp anytime.</li>
          </ul>
          <Image
            src="/assets/hen.jpg"
            width={400}
            height={567}
            sizes="(max-width: 768px) 80vw, 320px"
            className="w-50 md:w-72 h-auto shrink-0"
            alt="Vaandu Books illustration"
          />
        </div>
      </section>

      {/* Policy links */}
      <nav className="w-full max-w-6xl mx-auto px-4 pb-2 pt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-dark-slatgray">
        <a href="/terms" className="underline">Terms & Conditions</a>
        <a href="/refund-policy" className="underline">Refund Policy</a>
        <a href="/shipping-policy" className="underline">Shipping Policy</a>
      </nav>
    </div>
  );
}